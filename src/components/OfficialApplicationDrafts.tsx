import React, { useState, useMemo } from 'react';
import {
  FileText,
  Printer,
  Copy,
  Check,
  Download,
  ShieldAlert,
  Building,
  UserCheck,
  MapPin,
  Sparkles,
  Phone,
  Calendar,
  AlertCircle,
  FileCheck2,
  FileDown,
} from 'lucide-react';
import { Language } from '../types';
import { generateOfficialApplicationPdf } from '../utils/applicationPdfGenerator';

interface OfficialApplicationDraftsProps {
  language: Language;
  onNavigateToPolice?: () => void;
}

export const OfficialApplicationDrafts: React.FC<OfficialApplicationDraftsProps> = ({
  language,
  onNavigateToPolice,
}) => {
  const [activeCategory, setActiveCategory] = useState<'gd' | 'certificate' | 'warishan' | 'mutation'>('gd');

  // GD Specific Form State
  const [gdItemType, setGdItemType] = useState<'mobile' | 'nid' | 'passport' | 'certificate' | 'cheque'>('mobile');
  const [thanaName, setThanaName] = useState('রমনা মডেল');
  const [districtName, setDistrictName] = useState('ঢাকা');
  const [applicantName, setApplicantName] = useState('মোঃ রফিকুল ইসলাম');
  const [fatherName, setFatherName] = useState('মোঃ আব্দুর রহমান');
  const [motherName, setMotherName] = useState('মোসাঃ ফাতেমা বেগম');
  const [presentAddress, setPresentAddress] = useState('বাড়ি- ১২, রোড- ৪, ধানমন্ডি, ঢাকা');
  const [permanentAddress, setPermanentAddress] = useState('গ্রাম- রূপপুর, ডাকঘর- বাউফল, পটুয়াখালী');
  const [contactPhone, setContactPhone] = useState('০১৭১২-৩৪৫৬৭৮');
  const [incidentDate, setIncidentDate] = useState('১৪ অক্টোবর ২০২৬');
  const [incidentTime, setIncidentTime] = useState('বিকাল ৪:৩০ ঘটিকা');
  const [incidentPlace, setIncidentPlace] = useState('ফার্মগেট মোড় সংলগ্ন ওভারব্রিজের নিচে');

  // Specific Item Details
  const [mobileBrand, setMobileBrand] = useState('Samsung Galaxy A54 5G (কালো রঙ)');
  const [imeiNumber, setImeiNumber] = useState('864209041234567 / 864209041234568');
  const [simNumber, setSimNumber] = useState('০১৭xxxxxxxx (গ্রামীণফোন)');
  const [nidNumber, setNidNumber] = useState('১৯৯৮২৬৯১xxxxxxxx');
  const [passportNumber, setPassportNumber] = useState('A01234567');
  const [eduExam, setEduExam] = useState('এইচএসসি (HSC)');
  const [eduBoard, setEduBoard] = useState('ঢাকা শিক্ষা বোর্ড');
  const [eduRoll, setEduRoll] = useState('১২৩৪৫৬');
  const [eduReg, setEduReg] = useState('১০৯৮৭৬৫৪৩২');
  const [chequeBank, setChequeBank] = useState('সোনালী ব্যাংক লিমিটেড');
  const [chequeAccount, setChequeAccount] = useState('০১২৩৪৫৬৭৮৯');
  const [chequeLeafNumbers, setChequeLeafNumbers] = useState('পাতা নং: ০০১২৩৪১ থেকে ০০১২৩৫০ পর্যন্ত');

  // Certificate Specific State
  const [certType, setCertType] = useState<'citizen' | 'character' | 'unmarried'>('citizen');
  const [councilType, setCouncilType] = useState<'mayor' | 'chairman'>('chairman');
  const [councilName, setCouncilName] = useState('কালিয়াকৈর ইউনিয়ন পরিষদ');
  const [wardNo, setWardNo] = useState('০৩ নং ওয়ার্ড');

  // Warishan State
  const [deceasedName, setDeceasedName] = useState('মরহুম আব্দুল খালেক');
  const [deathDate, setDeathDate] = useState('১০ মে ২০২৬');
  const [heirList, setHeirList] = useState('১. মোসাঃ রাবেয়া খাতুন (স্ত্রী, বয়স ৪৮ বছর)\n২. মোঃ তানভীর ইসলাম (পুত্র, বয়স ২৫ বছর)\n৩. সানজিদা সুলতানা (কন্যা, বয়স ২১ বছর)');

  // Mutation State
  const [acLandOffice, setAcLandOffice] = useState('কালিয়াকৈর');
  const [mouzaName, setMouzaName] = useState('চন্দ্রা');
  const [jlNumber, setJlNumber] = useState('৪৫');
  const [khatianNumber, setKhatianNumber] = useState('১২০ (এসএ) ও ৩৪৫ (বিএস)');
  const [dagNumber, setDagNumber] = useState('৭৮৯');
  const [landAreaAmount, setLandAreaAmount] = useState('০৫ (পাঁচ) শতাংশ');

  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  // Generate Draft Text
  const compiledDraft = useMemo(() => {
    if (activeCategory === 'gd') {
      let itemDescription = '';
      let subjectDetail = '';

      if (gdItemType === 'mobile') {
        subjectDetail = 'মোবাইল ফোন ও সিম কার্ড হারানোর সাধারণ ডায়েরি (GD) করার আবেদন।';
        itemDescription = `হারানো মোবাইলের বিবরণ:
• মোবাইল সেট: ${mobileBrand || 'ব্র্যান্ড ও মডেল'}
• আইএমইআই (IMEI) নম্বর: ${imeiNumber || '১৫ ডিজিটের নম্বর'}
• ব্যবহৃত সিম নম্বর: ${simNumber || 'সিমের নম্বর'}
• আনুমানিক মূল্য: ২৫,০০০/- টাকা`;
      } else if (gdItemType === 'nid') {
        subjectDetail = 'মূল জাতীয় পরিচয়পত্র (NID Card) হারানোর সাধারণ ডায়েরি (GD) করার আবেদন।';
        itemDescription = `হারানো এনআইডি কার্ডের বিবরণ:
• জাতীয় পরিচয়পত্র নম্বর: ${nidNumber || 'এনআইডি নম্বর'}
• কার্ডধারীর নাম: ${applicantName}
• জন্ম তারিখ: ১৫ জুলাই ১৯৯৮`;
      } else if (gdItemType === 'passport') {
        subjectDetail = 'বাংলাদেশ ই-পাসপোর্ট হারানোর সাধারণ ডায়েরি (GD) করার আবেদন।';
        itemDescription = `হারানো পাসপোর্টের বিবরণ:
• পাসপোর্ট নম্বর: ${passportNumber || 'পাসপোর্ট নম্বর'}
• পাসপোর্টধারীর নাম: ${applicantName}
• ইস্যুকারী কর্তৃপক্ষ: ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর`;
      } else if (gdItemType === 'certificate') {
        subjectDetail = 'শিক্ষাগত মূল সার্টিফিকেট ও মার্কশিট হারানোর সাধারণ ডায়েরি (GD) করার আবেদন।';
        itemDescription = `হারানো সনদের বিবরণ:
• পরীক্ষার নাম: ${eduExam}
• শিক্ষা বোর্ড: ${eduBoard}
• রোল নম্বর: ${eduRoll}
• রেজিস্ট্রেশন নম্বর: ${eduReg}
• পাশের সন: ২০২৩`;
      } else {
        subjectDetail = 'ব্যাংক চেক বই / আর্থিক দলিল হারানোর সাধারণ ডায়েরি (GD) করার আবেদন।';
        itemDescription = `হারানো চেক বইয়ের বিবরণ:
• ব্যাংকের নাম ও শাখা: ${chequeBank}
• হিসাব নম্বর (A/C No): ${chequeAccount}
• চেক পাতার নম্বর: ${chequeLeafNumbers}`;
      }

      return `তারিখ: ${incidentDate}

বরাবর,
অফিসার ইনচার্জ (OC)
${thanaName} থানা, ${districtName}।

বিষয়: ${subjectDetail}

মহোদয়,
বিনীত নিবেদন এই যে, আমি নিম্ন স্বাক্ষরকারী ${applicantName}, পিতা: ${fatherName}, মাতা: ${motherName}, বর্তমান ঠিকানা: ${presentAddress}, স্থায়ী ঠিকানা: ${permanentAddress}, মোবাইল নম্বর: ${contactPhone}— আপনার থানায় উপস্থিত হয়ে এই মর্মে জানাচ্ছি যে,

অদ্য ${incidentDate} খ্রিষ্টাব্দ আনুমানিক ${incidentTime} সময়ে আমি ${incidentPlace} অবস্থানকালীন সময়ে অসাবধানতাবশত আমার উল্লেখিত গুরুত্বপূর্ণ সামগ্রীটি হারিয়ে ফেলি। 

${itemDescription}

পরবর্তীতে আমি আশপাশের সম্ভাব্য সকল স্থানে বহু খোঁজাখুঁজি করিয়াও উক্ত সামগ্রীটির কোনো সন্ধান পাই নাই। এমতাবস্থায় উক্ত হারানো সামগ্রীটি ভবিষ্যতে যেকোনো অসৎ ব্যক্তি কর্তৃক অপব্যবহারের আশঙ্কা রহিয়াছে বিধায় আমার সার্বিক নিরাপত্তার স্বার্থে বিষয়টি আপনার থানার সাধারণ ডায়েরি (জিডি) ভুক্ত করা একান্ত আবশ্যক।

অতএব, মহোদয়ের নিকট বিনীত প্রার্থনা এই যে, উপরোক্ত বিবরণ যথাযথ বিবেচনাপূর্বক আমার এই হারানো বিজ্ঞপ্তিটি আপনার থানার সাধারণ ডায়েরি (GD) ভুক্ত করিয়া এবং আমাকে একটি জিডি নম্বর ও অনুলিপি প্রদান করিয়া বাধিত করিবেন।


বিনীত নিবেদক,

..............................................
(স্বাক্ষর)
নাম: ${applicantName}
মোবাইল: ${contactPhone}
এনআইডি নং: ${nidNumber}`;
    }

    if (activeCategory === 'certificate') {
      const salutation = councilType === 'mayor' ? 'মেয়র মহোদয়' : 'চেয়ারম্যান মহোদয়';
      const authorityTitle = councilType === 'mayor' ? 'পৌরসভা কার্যালয়' : councilName;
      const certName =
        certType === 'citizen'
          ? 'নাগরিকত্ব ও স্থায়ী বাসিন্দা সনদ'
          : certType === 'character'
          ? 'চারিত্রিক সনদ'
          : 'অবিবাহিত সনদ';

      return `তারিখ: ${incidentDate}

বরাবর,
${salutation}
${authorityTitle}, ${districtName}।

বিষয়: ${certName} পাওয়ার জন্য আবেদন।

মহোদয়,
বিনীত নিবেদন এই যে, আমি ${applicantName}, পিতা: ${fatherName}, মাতা: ${motherName}, আপনার আওতাধীন ${wardNo}, স্থায়ী ঠিকানা: ${permanentAddress}-এর একজন স্থায়ী বাসিন্দা ও জন্মসূত্রে বাংলাদেশের নাগরিক। 

আমার প্রাতিষ্ঠানিক ও সরকারি সেবা গ্রহণের উদ্দেশ্যে একটি অফিসিয়াল "${certName}" গ্রহণ করা একান্ত আবশ্যক। আমার বিরুদ্ধে রাষ্ট্রবিরোধী বা সমাজবিরোধী কোনো কার্যকলাপের অভিযোগ নাই।

অতএব, মহোদয়ের নিকট বিনীত প্রার্থনা, সার্বিক তথ্যাদি যাচাইপূর্বক আমার অনুকূলে একটি "${certName}" প্রদান করিয়া আমাকে বাধিত করিবেন।


বিনীত নিবেদক,

..............................................
(স্বাক্ষর)
নাম: ${applicantName}
পিতা: ${fatherName}
মোবাইল: ${contactPhone}`;
    }

    if (activeCategory === 'warishan') {
      return `তারিখ: ${incidentDate}

বরাবর,
চেয়ারম্যান / মেয়র মহোদয়
${councilName}, ${districtName}।

বিষয়: ওয়ারিশান / উত্তরাধিকার সনদ (Warishan Certificate) পাওয়ার জন্য আবেদন।

মহোদয়,
বিনীত নিবেদন এই যে, আমাদের শ্রদ্ধেয় পিতা/স্বামী ${deceasedName}, স্থায়ী ঠিকানা: ${permanentAddress}, গত ${deathDate} খ্রিষ্টাব্দে ইন্তেকাল করিয়াছেন। (ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন)।

মৃত্যুকালে তিনি নিম্নোক্ত ওয়ারিশগণকে রাখিয়া গিয়াছেন এবং উল্লেখিত ওয়ারিশগণ ব্যতীত তাঁহার আর কোনো বৈধ ওয়ারিশ নাই:

ওয়ারিশগণের তালিকা:
${heirList}

অতএব, মহোদয়ের নিকট আকুল প্রার্থনা, সরেজমিনে স্থানীয় তদন্ত সাপেক্ষে মরহুমের উল্লিখিত ওয়ারিশগণের নামে একটি অফিসিয়াল ওয়ারিশান সনদপত্র প্রদান করিয়া বাধিত করিবেন।


বিনীত নিবেদকগণের পক্ষে,

..............................................
(আবেদনকারীর স্বাক্ষর)
নাম: ${applicantName}
সম্পর্ক: পুত্র / উত্তরাধিকারী
মোবাইল: ${contactPhone}`;
    }

    // Mutation
    return `তারিখ: ${incidentDate}

বরাবর,
সহকারী কমিশনার (ভূমি)
উপজেলা ভূমি অফিস, ${acLandOffice}, ${districtName}।

বিষয়: ই-নামজারি ও জমাখারিজ (Mutation) মঞ্জুরির জন্য আবেদন।

মহোদয়,
বিনীত নিবেদন এই যে, আমি নিম্নস্বাক্ষরকারী ${applicantName}, পিতা: ${fatherName}, মৌজা: ${mouzaName}, জে.এল নং: ${jlNumber}, এস.এ/বি.এস খতিয়ান নং: ${khatianNumber}, দাগ নং: ${dagNumber}-এর মোট ${landAreaAmount} জমি সাফ-কবলা দলিলমূলে / পৈত্রিক উত্তরাধিকারসূত্রে ক্রয় ও অর্জন করিয়া বর্তমানে শান্তিপূর্ণভাবে ভোগদখলে নিয়োজিত আছি।

উক্ত জমির সরকারি ভূমি উন্নয়ন কর (খাজনা) আমার নিজ নামে প্রদানের উদ্দেশ্যে আমার অনুকূলে একটি পৃথক নামজারি ও জমাখারিজ খতিয়ান সৃজন করা একান্ত প্রয়োজন।

অতএব, মহোদয়ের নিকট বিনীত প্রার্থনা, সংশ্লিষ্ট সহকারী ভূমি কর্মকর্তা (ইউনিয়ন ভূমি অফিস)-এর মাধ্যমে সরেজমিনে তদন্তপূর্বক আমার অনুকূলে নামজারি ও জমাখারিজের আদেশ প্রদানে মর্জি হয়।


বিনীত নিবেদক,

..............................................
(স্বাক্ষর)
নাম: ${applicantName}
মোবাইল: ${contactPhone}
ঠিকানা: ${presentAddress}`;
  }, [
    activeCategory,
    gdItemType,
    incidentDate,
    thanaName,
    districtName,
    applicantName,
    fatherName,
    motherName,
    presentAddress,
    permanentAddress,
    contactPhone,
    incidentTime,
    incidentPlace,
    mobileBrand,
    imeiNumber,
    simNumber,
    nidNumber,
    passportNumber,
    eduExam,
    eduBoard,
    eduRoll,
    eduReg,
    chequeBank,
    chequeAccount,
    chequeLeafNumbers,
    certType,
    councilType,
    councilName,
    wardNo,
    deceasedName,
    deathDate,
    heirList,
    acLandOffice,
    mouzaName,
    jlNumber,
    khatianNumber,
    dagNumber,
    landAreaAmount,
  ]);

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(compiledDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([compiledDraft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Application_Draft_${activeCategory}_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfNotice(null);
    try {
      const filename = await generateOfficialApplicationPdf({
        draftText: compiledDraft,
        category: activeCategory,
        applicantName,
        districtName,
        language,
      });
      setPdfNotice(
        language === 'bn'
          ? `অফিশিয়াল PDF ডাউনলোড হয়েছে: ${filename}`
          : `Official PDF downloaded: ${filename}`
      );
      setTimeout(() => setPdfNotice(null), 5000);
    } catch (err) {
      setPdfNotice(
        language === 'bn'
          ? 'PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে প্রিন্ট অপশন ব্যবহার করুন।'
          : 'Could not generate PDF. Please use the Print button as fallback.'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      window.print();
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>আবেদনপত্র ড্রাফট — ওয়ানবিডি</title>
          <style>
            @page { size: A4; margin: 25mm 20mm 20mm 25mm; }
            body { font-family: 'Hind Siliguri', 'SolaimanLipi', sans-serif; font-size: 14pt; line-height: 1.8; color: #111; white-space: pre-wrap; margin: 0; }
          </style>
        </head>
        <body>${compiledDraft}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-blue-100 mb-3 border border-white/20">
            <FileText className="w-3.5 h-3.5 text-blue-300" />
            <span>{language === 'bn' ? 'আইনি ও প্রশাসনিক আবেদনপত্র ড্রাফটিং সহকারী' : 'Statutory Complaint & Application Drafter'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'থানায় জিডি, প্রত্যয়ন পত্র ও আইনি দরখাস্ত ড্রাফটার'
              : 'Police GD & Official Application Generator'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl">
            {language === 'bn'
              ? 'মোবাইল, এনআইডি ও সার্টিফিকেট হারানোর নির্ভুল আইনি ভাষার পুলিশ জিডি, নাগরিক প্রত্যয়ন পত্র এবং ওয়ারিশান সনদের আবেদন তৈরি করুন মাত্র ১ মিনিটে।'
              : 'Auto-format official GD petitions for lost NID, phones, passport, or character and succession certificates with 1-click printing and clipboard export.'}
          </p>
        </div>
      </div>

      {/* Categories Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'gd', labelBn: '📝 থানায় সাধারণ ডায়েরি (GD) ড্রাফট', labelEn: '📝 Police GD Complaint' },
          { id: 'certificate', labelBn: '🏛️ নাগরিকত্ব ও চারিত্রিক প্রত্যয়ন', labelEn: '🏛️ Citizen & Character Certificate' },
          { id: 'warishan', labelBn: '📜 ওয়ারিশান / উত্তরাধিকার সনদের আবেদন', labelEn: '📜 Succession (Warishan) Draft' },
          { id: 'mutation', labelBn: '🌱 ভূমি নামজারি ও জমাখারিজের দরখাস্ত', labelEn: '🌱 Land Mutation Application' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeCategory === tab.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {language === 'bn' ? tab.labelBn : tab.labelEn}
          </button>
        ))}
      </div>

      {/* Main Grid: Form (7 cols) + Live Preview (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Fields */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>{language === 'bn' ? 'দরখাস্তের প্রয়োজনীয় তথ্য পূরণ করুন' : 'Fill Application Parameters'}</span>
              <span className="text-[11px] text-blue-600 font-semibold">লাইভ আপডেট হচ্ছে</span>
            </h3>

            {/* 1. If GD: Sub-type selector */}
            {activeCategory === 'gd' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {language === 'bn' ? 'কোন সামগ্রীটি হারিয়ে গেছে? *' : 'Which item is lost? *'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'mobile', label: 'মোবাইল / সিম' },
                    { id: 'nid', label: 'জাতীয় পরিচয়পত্র NID' },
                    { id: 'passport', label: 'পাসপোর্ট' },
                    { id: 'certificate', label: 'সার্টিফিকেট / মার্কশিট' },
                    { id: 'cheque', label: 'চেক বই / দলিল' },
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setGdItemType(sub.id as any)}
                      className={`p-2 rounded-xl border text-center text-xs font-semibold transition ${
                        gdItemType === sub.id
                          ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 ring-2 ring-blue-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Common Recipient Station / Office */}
            {activeCategory === 'gd' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'থানার নাম *' : 'Police Station Name *'}
                  </label>
                  <input
                    type="text"
                    value={thanaName}
                    onChange={(e) => setThanaName(e.target.value)}
                    placeholder="যেমন: ধানমন্ডি / রমনা"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'জেলা *' : 'District *'}
                  </label>
                  <input
                    type="text"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    placeholder="যেমন: ঢাকা"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Applicant Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'আবেদনকারীর নাম *' : 'Applicant Name *'}
                </label>
                <input
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'পিতার নাম *' : "Father's Name *"}
                </label>
                <input
                  type="text"
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'আবেদনের তারিখ' : 'Application Date'}
                </label>
                <input
                  type="text"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'বর্তমান ঠিকানা *' : 'Present Address *'}
                </label>
                <input
                  type="text"
                  value={presentAddress}
                  onChange={(e) => setPresentAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* GD Item Specific Dynamic Fields */}
            {activeCategory === 'gd' && gdItemType === 'mobile' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    মোবাইল ব্র্যান্ড ও মডেল (রঙ সহ)
                  </label>
                  <input
                    type="text"
                    value={mobileBrand}
                    onChange={(e) => setMobileBrand(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    IMEI নম্বর (*#06# ডায়ালে পাওয়া যায়)
                  </label>
                  <input
                    type="text"
                    value={imeiNumber}
                    onChange={(e) => setImeiNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ব্যবহৃত সিম নম্বর ও অপারেটর
                  </label>
                  <input
                    type="text"
                    value={simNumber}
                    onChange={(e) => setSimNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
                  />
                </div>
              </div>
            )}

            {activeCategory === 'gd' && gdItemType === 'nid' && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  হারিয়ে যাওয়া জাতীয় পরিচয়পত্র (NID) নম্বর
                </label>
                <input
                  type="text"
                  value={nidNumber}
                  onChange={(e) => setNidNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold"
                />
              </div>
            )}

            {activeCategory === 'gd' && gdItemType === 'passport' && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  হারিয়ে যাওয়া পাসপোর্ট নম্বর
                </label>
                <input
                  type="text"
                  value={passportNumber}
                  onChange={(e) => setPassportNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold"
                />
              </div>
            )}

            {activeCategory === 'gd' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    হারানোর সম্ভাব্য স্থান
                  </label>
                  <input
                    type="text"
                    value={incidentPlace}
                    onChange={(e) => setIncidentPlace(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    হারানোর আনুমানিক সময়
                  </label>
                  <input
                    type="text"
                    value={incidentTime}
                    onChange={(e) => setIncidentTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>
            )}

            {/* Warishan list */}
            {activeCategory === 'warishan' && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      মরহুম ব্যক্তির নাম
                    </label>
                    <input
                      type="text"
                      value={deceasedName}
                      onChange={(e) => setDeceasedName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      ইন্তেকালের তারিখ
                    </label>
                    <input
                      type="text"
                      value={deathDate}
                      onChange={(e) => setDeathDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ওয়ারিশগণের তালিকা (নাম, সম্পর্ক, বয়স)
                  </label>
                  <textarea
                    rows={4}
                    value={heirList}
                    onChange={(e) => setHeirList(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
                  />
                </div>
              </div>
            )}

            {/* Mutation fields */}
            {activeCategory === 'mutation' && (
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <label className="block font-semibold mb-1">উপজেলা ভূমি অফিস</label>
                  <input
                    type="text"
                    value={acLandOffice}
                    onChange={(e) => setAcLandOffice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">মৌজা নাম</label>
                  <input
                    type="text"
                    value={mouzaName}
                    onChange={(e) => setMouzaName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">খতিয়ান নং</label>
                  <input
                    type="text"
                    value={khatianNumber}
                    onChange={(e) => setKhatianNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">দাগ নং</label>
                  <input
                    type="text"
                    value={dagNumber}
                    onChange={(e) => setDagNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Application Preview (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    {language === 'bn' ? 'অফিসিয়াল দরখাস্ত প্রিভিউ' : 'Official Draft Document'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{language === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'কপি করুন' : 'Copy'}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white font-bold text-xs shadow transition disabled:opacity-60"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>
                      {isGeneratingPdf
                        ? language === 'bn'
                          ? 'PDF তৈরি হচ্ছে...'
                          : 'Generating PDF...'
                        : language === 'bn'
                        ? 'অফিশিয়াল PDF'
                        : 'Download PDF'}
                    </span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
                  </button>
                </div>
              </div>

              {pdfNotice && (
                <div className="mb-3 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">{pdfNotice}</span>
                </div>
              )}

              {/* Document Paper Container */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans whitespace-pre-wrap shadow-inner select-all max-h-[520px] overflow-y-auto">
                {compiledDraft}
              </div>
            </div>

            {/* Bottom Actions & Download Buttons */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500">
                {language === 'bn'
                  ? 'A4 সাইজে অফিশিয়াল মার্জিন ও রেফারেন্স নংসহ PDF ও প্রিন্টযোগ্য'
                  : 'Standard A4 layout with official margins and reference code'}
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 hover:underline font-bold disabled:opacity-60"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'PDF ডাউনলোড (.pdf)' : 'Official PDF (.pdf)'}</span>
                </button>

                <button
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? '.txt ফাইল ডাউনলোড' : 'Download .txt'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
