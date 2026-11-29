import { jsPDF } from 'jspdf';
import { Language } from '../types';

export interface GenerateApplicationPdfOptions {
  draftText: string;
  category: 'gd' | 'certificate' | 'warishan' | 'mutation';
  applicantName: string;
  districtName: string;
  language: Language;
}

const CATEGORY_TITLES: Record<
  GenerateApplicationPdfOptions['category'],
  { bn: string; en: string; filePrefix: string }
> = {
  gd: {
    bn: 'সাধারণ ডায়েরি (GD) আবেদনপত্র',
    en: 'General Diary (GD) Petition',
    filePrefix: 'ONEBD_Police_GD',
  },
  certificate: {
    bn: 'নাগরিকত্ব / চারিত্রিক সনদের আবেদনপত্র',
    en: 'Citizen & Character Certificate Petition',
    filePrefix: 'ONEBD_Certificate_Application',
  },
  warishan: {
    bn: 'ওয়ারিশান / উত্তরাধিকার সনদের আবেদনপত্র',
    en: 'Succession (Warishan) Certificate Petition',
    filePrefix: 'ONEBD_Warishan_Application',
  },
  mutation: {
    bn: 'ভূমি ই-নামজারি ও জমাখারিজের আবেদনপত্র',
    en: 'Land e-Mutation Application',
    filePrefix: 'ONEBD_Land_Mutation',
  },
};

const BOLD_LINE_PREFIXES = [
  'তারিখ:',
  'বরাবর,',
  'বিষয়:',
  'মহোদয়,',
  'মহোদয়,',
  'বিনীত নিবেদক',
  'বিনীত নিবেদকগণের পক্ষে',
  'ওয়ারিশগণের তালিকা:',
  'হারানো মোবাইলের বিবরণ:',
  'হারানো এনআইডি কার্ডের বিবরণ:',
  'হারানো পাসপোর্টের বিবরণ:',
  'হারানো সনদের বিবরণ:',
  'হারানো চেক বইয়ের বিবরণ:',
];

function wrapTextLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  if (!text.trim()) return [''];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      // Handle single ultra-long token (e.g. URL or long serial)
      if (ctx.measureText(word).width > maxWidth) {
        let slice = '';
        for (const ch of word) {
          if (ctx.measureText(slice + ch).width <= maxWidth) {
            slice += ch;
          } else {
            if (slice) lines.push(slice);
            slice = ch;
          }
        }
        current = slice;
      } else {
        current = word;
      }
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines.length > 0 ? lines : [''];
}

export async function generateOfficialApplicationPdf(
  options: GenerateApplicationPdfOptions
): Promise<string> {
  const { draftText, category, applicantName, districtName, language } = options;

  // Ensure web fonts (Bangla/Latin) are settled before drawing on Canvas
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  // A4 at ~200 DPI: 210mm x 297mm => 1654 x 2339 px
  const PAGE_W = 1654;
  const PAGE_H = 2339;
  const MARGIN_X = 165; // ~21mm margin
  const MARGIN_TOP = 150;
  const MARGIN_BOTTOM = 165;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  const fontStack =
    '"Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi", "Kalpurush", "Segoe UI", system-ui, sans-serif';
  const BODY_FONT = `400 30px ${fontStack}`;
  const BODY_BOLD_FONT = `700 30px ${fontStack}`;
  const LINE_HEIGHT = 48;

  // Measure & lay out all lines first so we know total page count
  const measureCanvas = document.createElement('canvas');
  measureCanvas.width = PAGE_W;
  measureCanvas.height = 100;
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) {
    throw new Error('Unable to initialize 2D canvas context for PDF rendering.');
  }

  interface RenderedLine {
    text: string;
    isBold: boolean;
    isBullet: boolean;
    isSubject: boolean;
    isSignatureDivider: boolean;
  }

  const rawParagraphs = draftText.split('\n');
  const wrappedLines: RenderedLine[] = [];

  for (const para of rawParagraphs) {
    const trimmed = para.trim();
    const isBold = BOLD_LINE_PREFIXES.some((prefix) => trimmed.startsWith(prefix));
    const isSubject = trimmed.startsWith('বিষয়:');
    const isBullet = trimmed.startsWith('•') || trimmed.startsWith('১.') || trimmed.startsWith('২.') || trimmed.startsWith('৩.');
    const isSignatureDivider = trimmed.startsWith('........');

    mCtx.font = isBold ? BODY_BOLD_FONT : BODY_FONT;
    const indent = isBullet ? 32 : 0;
    const parts = wrapTextLine(mCtx, para, CONTENT_W - indent);
    for (let i = 0; i < parts.length; i++) {
      wrappedLines.push({
        text: parts[i],
        isBold: isBold || (isSubject && i > 0),
        isBullet,
        isSubject,
        isSignatureDivider,
      });
    }
  }

  // First page header consumes 220px below MARGIN_TOP; continuation pages consume 95px
  const FIRST_PAGE_BODY_START = MARGIN_TOP + 215;
  const NEXT_PAGE_BODY_START = MARGIN_TOP + 90;
  const BODY_MAX_Y = PAGE_H - MARGIN_BOTTOM - 70;

  const pages: RenderedLine[][] = [];
  let currentLines: RenderedLine[] = [];
  let cursorY = FIRST_PAGE_BODY_START;

  for (const line of wrappedLines) {
    if (cursorY + LINE_HEIGHT > BODY_MAX_Y && currentLines.length > 0) {
      pages.push(currentLines);
      currentLines = [];
      cursorY = NEXT_PAGE_BODY_START;
    }
    currentLines.push(line);
    cursorY += line.text === '' ? LINE_HEIGHT * 0.6 : LINE_HEIGHT;
  }
  if (currentLines.length > 0 || pages.length === 0) {
    pages.push(currentLines);
  }

  const totalPages = pages.length;
  const meta = CATEGORY_TITLES[category];
  const refCode = `ONEBD-${category.toUpperCase()}-${new Date().getFullYear()}-${String(
    Math.floor((Date.now() / 1000) % 100000)
  ).padStart(5, '0')}`;
  const generatedStamp = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pages.forEach((pageLines, pageIndex) => {
    if (pageIndex > 0) {
      pdf.addPage();
    }

    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext('2d')!;

    // Crisp off-white/white A4 paper fill
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);

    // Formal outer document frame
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, PAGE_W - 144, PAGE_H - 144);

    // Top green accent bar on Page 1
    if (pageIndex === 0) {
      ctx.fillStyle = '#006A4E';
      ctx.fillRect(72, 72, PAGE_W - 144, 12);

      // Header title & metadata
      ctx.fillStyle = '#006A4E';
      ctx.font = `700 22px ${fontStack}`;
      ctx.fillText(
        language === 'bn'
          ? 'আনুষ্ঠানিক নাগরিক আবেদনপত্র খসড়া · ONEBD'
          : 'OFFICIAL CITIZEN APPLICATION DRAFT · ONEBD',
        MARGIN_X,
        MARGIN_TOP + 8
      );

      ctx.fillStyle = '#0f172a';
      ctx.font = `700 36px ${fontStack}`;
      ctx.fillText(language === 'bn' ? meta.bn : meta.en, MARGIN_X, MARGIN_TOP + 60);

      ctx.fillStyle = '#475569';
      ctx.font = `400 22px ${fontStack}`;
      ctx.fillText(
        `Ref: ${refCode}  |  District: ${districtName || 'Bangladesh'}  |  Prepared: ${generatedStamp}`,
        MARGIN_X,
        MARGIN_TOP + 104
      );

      // Official emblem badge box on top right
      const sealX = PAGE_W - MARGIN_X - 210;
      const sealY = MARGIN_TOP - 14;
      ctx.strokeStyle = '#006A4E';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(sealX, sealY, 210, 96);
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(sealX + 2, sealY + 2, 206, 92);

      ctx.fillStyle = '#006A4E';
      ctx.font = `700 20px ${fontStack}`;
      ctx.fillText('A4 STANDARD FORM', sealX + 16, sealY + 38);
      ctx.fillStyle = '#334155';
      ctx.font = `400 18px ${fontStack}`;
      ctx.fillText('Print & Submit Ready', sealX + 16, sealY + 68);

      // Header divider line
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, MARGIN_TOP + 135);
      ctx.lineTo(PAGE_W - MARGIN_X, MARGIN_TOP + 135);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = `600 22px ${fontStack}`;
      ctx.fillText(`${meta.bn} — ${applicantName}`, MARGIN_X, MARGIN_TOP + 20);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, MARGIN_TOP + 42);
      ctx.lineTo(PAGE_W - MARGIN_X, MARGIN_TOP + 42);
      ctx.stroke();
    }

    // Body lines
    let y = pageIndex === 0 ? FIRST_PAGE_BODY_START : NEXT_PAGE_BODY_START;
    for (const line of pageLines) {
      if (line.text === '') {
        y += LINE_HEIGHT * 0.6;
        continue;
      }

      if (line.isSubject) {
        // Subtle light highlight behind subject line
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(MARGIN_X - 10, y - 33, CONTENT_W + 20, LINE_HEIGHT);
      }

      ctx.fillStyle = '#0f172a';
      ctx.font = line.isBold ? BODY_BOLD_FONT : BODY_FONT;
      const xOffset = line.isBullet ? MARGIN_X + 28 : MARGIN_X;
      ctx.fillText(line.text, xOffset, y);
      y += LINE_HEIGHT;
    }

    // Footer divider & attribution
    const footerY = PAGE_H - 120;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, footerY - 34);
    ctx.lineTo(PAGE_W - MARGIN_X, footerY - 34);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = `400 20px ${fontStack}`;
    ctx.fillText(
      `ONEBD Citizen Application Drafter  |  Document Ref: ${refCode}`,
      MARGIN_X,
      footerY
    );

    const pageText = `Page ${pageIndex + 1} of ${totalPages}`;
    const pageTextWidth = ctx.measureText(pageText).width;
    ctx.fillText(pageText, PAGE_W - MARGIN_X - pageTextWidth, footerY);

    const imgData = canvas.toDataURL('image/png', 0.95);
    pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const safeApplicant = (applicantName || 'Citizen')
    .replace(/[^a-zA-Z0-9\u0980-\u09FF_-]+/g, '_')
    .slice(0, 28);
  const filename = `${meta.filePrefix}_${safeApplicant}_${new Date().toISOString().slice(0, 10)}.pdf`;
  pdf.save(filename);
  return filename;
}
