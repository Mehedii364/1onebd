import React, { useState, useMemo } from 'react';
import {
  MessageSquarePlus,
  AlertCircle,
  FolderPlus,
  Send,
  CheckCircle2,
  Clock,
  ThumbsUp,
  Filter,
  Search,
  Sparkles,
  ShieldCheck,
  FileText,
  MapPin,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  Info,
  HelpCircle,
  Tag,
  Building2,
  ArrowRight,
  Users,
} from 'lucide-react';
import { DIVISIONS, DISTRICTS } from '../data/bangladeshData';
import { CitizenFeedbackItem, CitizenFeedbackType, Language } from '../types';

interface CitizenFeedbackProps {
  language: Language;
  onNavigateToTab?: (tab: string) => void;
}

// Initial pre-seeded community suggestions showing active participation across Bangladesh
export const PRESEEDED_COMMUNITY_FEEDBACKS: CitizenFeedbackItem[] = [
  {
    id: 'FB-1001',
    type: 'suggest_category',
    title: 'প্রবাসী কর্মী ও বৈদেশিক কর্মসংস্থান ডেস্ক (BMET ও প্রবাসী কল্যাণ ব্যাংক)',
    category: 'expatriate',
    division: 'ঢাকা',
    district: 'ঢাকা',
    description: 'বিদেশে গমনেচ্ছু ভাইবোনদের জন্য বিএমইটি স্মার্ট কার্ড নিবন্ধন, ফিঙ্গারপ্রিন্ট শিডিউল, প্রবাসী কল্যাণ ব্যাংকের ঋণ সুবিধা এবং বৈধ্য রিক্রুটিং এজেন্সির লাইসেন্স যাচাইয়ের একটি পূর্ণাঙ্গ উইং যুক্ত করার প্রস্তাব করছি।',
    suggestedSolutionOrSource: 'http://bmet.gov.bd এবং pkb.gov.bd',
    contactName: 'তানভীর আহমেদ',
    priority: 'high',
    status: 'approved',
    submittedAt: '১২ অক্টোবর ২০২৬',
    adminNote: 'অ্যাডমিন Mehedi364 দ্বারা অনুমোদিত: পরবর্তী আপডেটে মেগা হাবে যুক্ত করা হচ্ছে।',
  },
  {
    id: 'FB-1002',
    type: 'missing_info',
    title: 'দিনাজপুর সদর হাসপাতালের ইমার্জেন্সি ও ব্লাড ব্যাংক ডিরেক্টরি নম্বর সংযোজন',
    category: 'health',
    division: 'রংপুর',
    district: 'দিনাজপুর',
    description: 'দিনাজপুর ২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতালের জরুরি বিভাগ এবং ব্লাড ব্যাংকের জরুরি টেলিফোন নম্বর তালিকায় অন্তর্ভুক্ত নেই। রাতে রোগীদের অ্যাম্বুলেন্স পেতে অসুবিধা হয়।',
    suggestedSolutionOrSource: 'দিনাজপুর সদর হাসপাতাল হেল্পডেস্ক: 0531-65432',
    contactName: 'ডা. সজীব ইসলাম',
    priority: 'high',
    status: 'implemented',
    submittedAt: '৮ অক্টোবর ২০২৬',
    adminNote: 'তথ্য যাচাই সম্পন্ন ও হাসপাতালের জরুরি ডিরেক্টরিতে নম্বর সফলভাবে যোগ করা হয়েছে।',
  },
  {
    id: 'FB-1003',
    type: 'suggest_category',
    title: 'জেলা ও উপজেলা প্রাণিসম্পদ এবং মৎস্য খামারি সেবা উইং',
    category: 'agriculture',
    division: 'রাজশাহী',
    district: 'বগুড়া',
    description: 'গ্রামের ডেইরি ও পোল্ট্রি খামারিদের জন্য উপজেলা ভেটেরিনারি সার্জনদের সাথে যোগাযোগের ব্যবস্থা এবং জরুরি ভ্যাকসিনের শিডিউল দেখার সেবা ক্যাটাগরি তৈরি করার অনুরোধ।',
    suggestedSolutionOrSource: 'প্রাণিসম্পদ অধিদপ্তর dls.gov.bd',
    contactName: 'মোঃ শফিকুল ইসলাম',
    priority: 'medium',
    status: 'in_review',
    submittedAt: '১৪ অক্টোবর ২০২৬',
    adminNote: 'কৃষি উইংয়ের সাথে একীভূত করে যাচাই চলছে।',
  },
  {
    id: 'FB-1004',
    type: 'missing_info',
    title: 'কুষ্টিয়া কুমারখালী থানার নতুন সাব-ইন্সপেক্টর ডিউটি অফিসার নম্বর',
    category: 'police',
    division: 'খুলনা',
    district: 'কুষ্টিয়া',
    description: 'কুমারখালী থানার ওসির নম্বর ঠিক থাকলেও ডিউটি অফিসারের জরুরি মোবাইল নম্বরটি হালনাগাদ করা প্রয়োজন।',
    suggestedSolutionOrSource: 'কুষ্টিয়া জেলা পুলিশ নোটিশ বোর্ড',
    contactName: 'আরিফুল হক',
    priority: 'medium',
    status: 'approved',
    submittedAt: '১৩ অক্টোবর ২০২৬',
    adminNote: 'যাচাইকৃত। পরবর্তী পুলিশ ডিরেক্টরি রিভিশনে যুক্ত করা হবে।',
  },
  {
    id: 'FB-1005',
    type: 'suggest_category',
    title: 'জাতীয় ও আন্তর্জাতিক স্কলারশিপ এবং উচ্চশিক্ষা সহায়তা ডেস্ক',
    category: 'education',
    division: 'চট্টগ্রাম',
    district: 'চট্টগ্রাম',
    description: 'মাধ্যমিক, উচ্চমাধ্যমিক ও বিশ্ববিদ্যালয়ের অস্বচ্ছল ও মেধাবী শিক্ষার্থীদের সরকারি উপবৃত্তি এবং ইসলামিক ডেভেলপমেন্ট ব্যাংক ও প্রাইম মিনিস্টার ট্রাস্ট ফান্ডের আবেদনের নির্দেশিকা চাই।',
    suggestedSolutionOrSource: 'shed.gov.bd এবং pmtf.gov.bd',
    contactName: 'সুমাইয়া আক্তার',
    priority: 'medium',
    status: 'in_review',
    submittedAt: '১৫ অক্টোবর ২০২৬',
    adminNote: 'শিক্ষা মডিউলে স্কলারশিপ ডিরেক্টরি তৈরির পরিকল্পনা গৃহীত হয়েছে।',
  },
  {
    id: 'FB-1006',
    type: 'missing_info',
    title: 'রংপুর মেডিকেল কলেজ হাসপাতালের নতুন আইসিইউ হটলাইন ও বার্ন ইউনিট নম্বর',
    category: 'health',
    division: 'রংপুর',
    district: 'রংপুর',
    description: 'রংপুর মেডিকেল কলেজ হাসপাতালের নতুন বার্ন অ্যান্ড প্লাস্টিক সার্জারি ইউনিট এবং ২০ শয্যা আইসিইউ হটলাইন নম্বর সংযুক্ত করার অনুরোধ। উত্তরবঙ্গের রোগীদের রেফারেলের সময় এটি খুব প্রয়োজন।',
    suggestedSolutionOrSource: 'রংপুর মেডিকেল কলেজ টেলিফোন ডিরেক্টরি: 0521-62234',
    contactName: 'নাজমুল হাসান',
    priority: 'high',
    status: 'implemented',
    submittedAt: '১৮ সেপ্টেম্বর ২০২৬',
    adminNote: 'তথ্য যাচাই সাপেক্ষে প্ল্যাটফর্মের আইসিইউ ও স্বাস্থ্য ডিরেক্টরিতে সংযুক্ত করা হয়েছে।',
  },
  {
    id: 'FB-1007',
    type: 'missing_info',
    title: 'কালিয়াকৈর উপজেলা সহকারী কমিশনার (ভূমি) কার্যালয়ের মিউটেশন হেল্পলাইন',
    category: 'land',
    division: 'ঢাকা',
    district: 'গাজীপুর',
    description: 'গাজীপুরের কালিয়াকৈর উপজেলা ভূমি অফিসের ই-নামজারি ও খাজনা সংক্রান্ত নাগরিকদের জন্য সরাসরি হেল্পলাইন নম্বর এবং তহশিল অফিসের তালিকা যোগ করলে দালালদের দৌরাত্ম্য কমবে।',
    suggestedSolutionOrSource: 'ভূমি মন্ত্রণালয় mutation.land.gov.bd',
    contactName: 'রাশেদ খান',
    priority: 'high',
    status: 'implemented',
    submittedAt: '২২ সেপ্টেম্বর ২০২৬',
    adminNote: '১,১৭০ টাকা বিধিবদ্ধ ফি নির্দেশিকা ও এসি ল্যান্ড হেল্পডেস্ক তথ্য যুক্ত হয়েছে।',
  },
  {
    id: 'FB-1008',
    type: 'suggest_category',
    title: 'তিস্তা ও ব্রহ্মপুত্র অববাহিকার কৃষি প্রণোদনা ও সার সরবরাহ মনিটরিং ডেস্ক',
    category: 'agriculture',
    division: 'রংপুর',
    district: 'কুড়িগ্রাম',
    description: 'কুড়িগ্রাম ও গাইবান্ধার চরাঞ্চলের কৃষকদের জন্য সরকারি কৃষি ভর্তুকি কার্ড, বীজ বণ্টন ও ওএমএস ন্যায্য মূল্যের বিক্রয় কেন্দ্রের সাপ্তাহিক শিডিউল দেখার ব্যবস্থা করার প্রস্তাব করছি।',
    suggestedSolutionOrSource: 'কৃষি তথ্য সার্ভিস ais.gov.bd',
    contactName: 'আব্দুল কাদের',
    priority: 'high',
    status: 'approved',
    submittedAt: '২৫ সেপ্টেম্বর ২০২৬',
    adminNote: 'রংপুর বিভাগীয় বিশেষ কৃষি সার্কুলারের সাথে একীভূত করে যুক্ত করা হয়েছে।',
  },
  {
    id: 'FB-1009',
    type: 'missing_info',
    title: 'কুড়িগ্রাম এক্সপ্রেস ও রংপুর এক্সপ্রেস কাউনিয়া জংশন যাত্রাবিরতি ও সিট কোটা',
    category: 'transport',
    division: 'রংপুর',
    district: 'রংপুর',
    description: 'কাউনিয়া জংশন রেলওয়ে স্টেশনে কুড়িগ্রাম এক্সপ্রেস (৭৯৭/৭৯৮) এর যাত্রাবিরতি সময় এবং লালমনিরহাট/কুড়িগ্রামের সংযোগ ট্রেনের সময়সূচি সংযুক্ত করার অনুরোধ।',
    suggestedSolutionOrSource: 'বাংলাদেশ রেলওয়ে পশ্চিমাঞ্চল শিডিউল',
    contactName: 'মো. মমিনুল ইসলাম',
    priority: 'medium',
    status: 'implemented',
    submittedAt: '২৮ সেপ্টেম্বর ২০২৬',
    adminNote: 'রেলওয়ে সময়সূচি ও কাউনিয়া স্টপ ওভার তথ্য রেলওয়ে হাবে অন্তর্ভুক্ত হয়েছে।',
  },
  {
    id: 'FB-1010',
    type: 'suggest_category',
    title: 'বয়স্ক, বিধবা ও প্রতিবন্ধী ভাতা (G2P) অনলাইন ট্র্যাকিং ও এমআইএস সমাধান',
    category: 'social_welfare',
    division: 'ময়মনসিংহ',
    district: 'ময়মনসিংহ',
    description: 'সমাজসেবা অধিদপ্তরের ভাতাভোগীদের মোবাইল ব্যাংক হিসাবে টাকা না আসলে কীভাবে ইউএনও ও সমাজসেবা অফিসে অভিযোগ করতে হয় সেটির গাইডলাইন যোগ করার অনুরোধ।',
    suggestedSolutionOrSource: 'সমাজসেবা অধিদপ্তর dss.gov.bd',
    contactName: 'ফাতিমা বেগম',
    priority: 'high',
    status: 'approved',
    submittedAt: '২ অক্টোবর ২০২৬',
    adminNote: 'সিটিজেন সাপোর্ট উইজেটে সমাজসেবা ও জি২পি হেল্পলাইন সংযোজিত।',
  },
  {
    id: 'FB-1011',
    type: 'general_feedback',
    title: 'উপকূলীয় বেড়িবাঁধ ও ঘূর্ণিঝড় আশ্রয়কেন্দ্রের অবস্থান জিআইএস ম্যাপে প্রদর্শন',
    category: 'disaster',
    division: 'বরিশাল',
    district: 'ভোলা',
    description: 'ঘূর্ণিঝড়ের সময় চরাঞ্চলের মানুষের জন্য সবচেয়ে কাছের সাইক্লোন শেল্টারের জিপিএস কোঅর্ডিনেট এবং রেড ক্রিসেন্ট স্বেচ্ছাসেবকদের জরুরি নম্বর অন্তর্ভুক্ত করার দারুণ প্রস্তাব।',
    suggestedSolutionOrSource: 'ঘূর্ণিঝড় প্রস্তুতি কর্মসূচি (CPP) cpp.gov.bd',
    contactName: 'কামরুল হাসান',
    priority: 'high',
    status: 'in_review',
    submittedAt: '৫ অক্টোবর ২০২৬',
    adminNote: 'জরুরি এসওএস মডিউলে কোস্টাল জোন অন্তর্ভুক্তির কাজ চলছে।',
  },
  {
    id: 'FB-1012',
    type: 'missing_info',
    title: 'সিলেট এমএজি ওসমানী মেডিকেলের ব্লাড ব্যাংক ও নেগেটিভ গ্রুপ ডোনার হটলাইন',
    category: 'health',
    division: 'সিলেট',
    district: 'সিলেট',
    description: 'ওসমানী মেডিকেল কলেজ হাসপাতালের ব্লাড ট্রান্সফিউশন ইউনিটের ডাইরেক্ট টেলিফোন ও সন্ধানী ইউনিটের জরুরি নম্বর যোগ করার অনুরোধ।',
    suggestedSolutionOrSource: 'সন্ধানী ওসমানী মেডিকেল ইউনিট 0821-713005',
    contactName: 'ডা. জাহেদ ইকবাল',
    priority: 'medium',
    status: 'implemented',
    submittedAt: '১০ অক্টোবর ২০২৬',
    adminNote: 'জরুরি রক্তদাতা ও সন্ধানী ডিরেক্টরিতে ওসমানী মেডিকেল নম্বর ভেরিফাইড হয়েছে।',
  },
  {
    id: 'FB-1013',
    type: 'suggest_category',
    title: 'রংপুর সিটি কর্পোরেশন ও গাইবান্ধা পৌরসভার ডিজিটাল হোল্ডিং ট্যাক্স সেবা',
    category: 'local_gov',
    division: 'রংপুর',
    district: 'গাইবান্ধা',
    description: 'পৌরসভার বাসিন্দাদের জন্য অনলাইনে গৃহকর পরিশোধ এবং ওয়ার্ড কাউন্সিলরের নাগরিক সনদ প্রাপ্তির পদ্ধতি সংযুক্ত করার প্রস্তাব।',
    suggestedSolutionOrSource: 'স্থানীয় সরকার বিভাগ lgd.gov.bd',
    contactName: 'সুলতান মাহমুদ',
    priority: 'medium',
    status: 'in_review',
    submittedAt: '১১ অক্টোবর ২০২৬',
    adminNote: 'সিটি কর্পোরেশন ও পৌর সেবা মডিউল পর্যালোচনাধীন।',
  },
  {
    id: 'FB-1014',
    type: 'general_feedback',
    title: 'ই-কমার্স ও ক্ষুদ্র নারী উদ্যোক্তাদের জন্য ট্রেড লাইসেন্স ও টিন সনদ সহায়তা',
    category: 'business',
    division: 'ঢাকা',
    district: 'ঢাকা',
    description: 'ঘরে বসে ফেসবুক ও ই-কমার্স ব্যবসা পরিচালনাকারী তরুণ ও নারী উদ্যোক্তাদের জন্য আরজেএসসি এবং কমার্শিয়াল ট্রেড লাইসেন্সের ধাপে ধাপে নির্দেশিকা যোগ করার অনুরোধ।',
    suggestedSolutionOrSource: 'roc.gov.bd ও ঢাকা উত্তর সিটি কর্পোরেশন',
    contactName: 'সাদিয়া আফরিন',
    priority: 'low',
    status: 'approved',
    submittedAt: '১৬ অক্টোবর ২০২৬',
    adminNote: 'আরজেএসসি ও কোম্পানি ইনকর্পোরেশন গাইডলাইন যোগ করা হয়েছে।',
  },
];

export const CitizenFeedback: React.FC<CitizenFeedbackProps> = ({
  language,
  onNavigateToTab,
}) => {
  // Main view tab: 'form' (Submit Feedback) or 'community' (Browse & Track Feedback)
  const [activeView, setActiveView] = useState<'form' | 'community'>('form');

  // Form State
  const [feedbackType, setFeedbackType] = useState<CitizenFeedbackType>('missing_info');
  const [category, setCategory] = useState<string>('police');
  const [selectedDivision, setSelectedDivision] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [suggestedSolutionOrSource, setSuggestedSolutionOrSource] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  // Submission Status State
  const [submittedItem, setSubmittedItem] = useState<CitizenFeedbackItem | null>(null);
  const [copiedToken, setCopiedToken] = useState<boolean>(false);

  // Stored Feedbacks (User + Community)
  const [userFeedbacks, setUserFeedbacks] = useState<CitizenFeedbackItem[]>(() => {
    try {
      const stored = localStorage.getItem('onebd_citizen_feedbacks');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Upvotes state
  const [upvotes, setUpvotes] = useState<Record<string, number>>(() => {
    try {
      const stored = localStorage.getItem('onebd_feedback_upvotes');
      return stored ? JSON.parse(stored) : { 'FB-1001': 24, 'FB-1002': 18, 'FB-1003': 12, 'FB-1004': 9, 'FB-1005': 31 };
    } catch {
      return { 'FB-1001': 24, 'FB-1002': 18, 'FB-1003': 12, 'FB-1004': 9, 'FB-1005': 31 };
    }
  });
  const [userVoted, setUserVoted] = useState<Record<string, boolean>>({});

  // Community view filters
  const [communityFilterType, setCommunityFilterType] = useState<'all' | CitizenFeedbackType | 'my_submissions'>('all');
  const [communitySearch, setCommunitySearch] = useState<string>('');

  // Available districts filtered by division
  const availableDistricts = useMemo(() => {
    if (!selectedDivision) return DISTRICTS;
    const div = DIVISIONS.find((d) => d.nameBn === selectedDivision || d.nameEn.toLowerCase() === selectedDivision.toLowerCase());
    if (!div) return DISTRICTS;
    return DISTRICTS.filter((dst) => dst.divisionId === div.id);
  }, [selectedDivision]);

  // Combined feedback list (User submissions first, followed by pre-seeded)
  const allFeedbacks = useMemo(() => {
    return [...userFeedbacks, ...PRESEEDED_COMMUNITY_FEEDBACKS];
  }, [userFeedbacks]);

  // Filtered community list
  const filteredFeedbacks = useMemo(() => {
    return allFeedbacks.filter((item) => {
      // Filter by type or 'my_submissions'
      if (communityFilterType === 'my_submissions') {
        const isUserItem = userFeedbacks.some((u) => u.id === item.id);
        if (!isUserItem) return false;
      } else if (communityFilterType !== 'all') {
        if (item.type !== communityFilterType) return false;
      }

      // Search query
      if (communitySearch.trim()) {
        const q = communitySearch.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchCategory = item.category.toLowerCase().includes(q);
        const matchDistrict = item.district ? item.district.toLowerCase().includes(q) : false;
        const matchId = item.id.toLowerCase().includes(q);
        return matchTitle || matchDesc || matchCategory || matchDistrict || matchId;
      }

      return true;
    });
  }, [allFeedbacks, communityFilterType, communitySearch, userFeedbacks]);

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const feedbackId = `FB-${(allFeedbacks.length + 1).toString().padStart(4, '0')}`;
    const newItem: CitizenFeedbackItem = {
      id: feedbackId,
      type: feedbackType,
      title: title.trim(),
      category: category,
      division: selectedDivision || undefined,
      district: selectedDistrict || undefined,
      description: description.trim(),
      suggestedSolutionOrSource: suggestedSolutionOrSource.trim() || undefined,
      contactName: contactName.trim() || undefined,
      contactInfo: contactInfo.trim() || undefined,
      priority: priority,
      status: 'pending',
      submittedAt: new Date().toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      adminNote: language === 'bn' ? 'অডিট কিউতে জমা হয়েছে। পরবর্তী সাপ্তাহিক অডিটে যাচাই করা হবে।' : 'Queued for weekly audit review.',
    };

    const updated = [newItem, ...userFeedbacks];
    setUserFeedbacks(updated);
    try {
      localStorage.setItem('onebd_citizen_feedbacks', JSON.stringify(updated));
    } catch {}

    setSubmittedItem(newItem);
    // Reset form fields
    setTitle('');
    setDescription('');
    setSuggestedSolutionOrSource('');
    setContactName('');
    setContactInfo('');
  };

  const handleUpvote = (id: string) => {
    if (userVoted[id]) return;
    const current = upvotes[id] || 0;
    const newUpvotes = { ...upvotes, [id]: current + 1 };
    setUpvotes(newUpvotes);
    setUserVoted({ ...userVoted, [id]: true });
    try {
      localStorage.setItem('onebd_feedback_upvotes', JSON.stringify(newUpvotes));
    } catch {}
  };

  const handleCopyTracking = (tokenId: string) => {
    navigator.clipboard.writeText(tokenId);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  const categoriesList = [
    { id: 'police', labelBn: 'আইন ও পুলিশ সেবা', labelEn: 'Law & Police Services' },
    { id: 'health', labelBn: 'স্বাস্থ্য, হাসপাতাল ও অ্যাম্বুলেন্স', labelEn: 'Healthcare & Hospitals' },
    { id: 'land', labelBn: 'ভূমি, নামজারি ও খতিয়ান', labelEn: 'Land & Mutation Records' },
    { id: 'education', labelBn: 'শিক্ষা, বিশ্ববিদ্যালয় ও স্কলারশিপ', labelEn: 'Education & Scholarships' },
    { id: 'local_gov', labelBn: 'স্থানীয় সরকার (পৌরসভা, ইউনিয়ন, সিটি কর্পোরেশন)', labelEn: 'Local Government & Councils' },
    { id: 'labour', labelBn: 'শ্রমিক ও কর্মসংস্থান অধিকার', labelEn: 'Labour & Employment Rights' },
    { id: 'business', labelBn: 'ব্যবসা, ট্রেড লাইসেন্স ও ই-কমার্স', labelEn: 'Trade & Business Services' },
    { id: 'agriculture', labelBn: 'কৃষি, মৎস্য ও প্রাণিসম্পদ', labelEn: 'Agriculture & Livestock' },
    { id: 'expatriate', labelBn: 'প্রবাসী কল্যাণ, পাসপোর্ট ও ভিসা', labelEn: 'Expatriate & Passports' },
    { id: 'transport', labelBn: 'পরিবহন, বাস-ট্রেন ও কুরিয়ার', labelEn: 'Transport & Postal Logistics' },
    { id: 'disaster', labelBn: 'দুর্যোগ, আবহাওয়া ও সাইক্লোন শেল্টার', labelEn: 'Disaster Warning & Shelter' },
    { id: 'representative', labelBn: 'সংসদ সদস্য ও স্থানীয় জনপ্রতিনিধি', labelEn: 'Elected Representatives' },
    { id: 'social_welfare', labelBn: 'প্রবীণ, বিধবা ও প্রতিবন্ধী ভাতা', labelEn: 'Social Welfare & Allowances' },
    { id: 'other', labelBn: 'অন্যান্য নতুন প্রস্তাবিত সেবা উইং', labelEn: 'Other New Proposed Category' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl overflow-hidden border border-emerald-700/40">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-bold">
            <MessageSquarePlus className="w-3.5 h-3.5 text-emerald-300" />
            <span>{language === 'bn' ? 'নাগরিক মতামত ও সংযোজন প্ল্যাটফর্ম' : 'Citizen Feedback & Contribution Hub'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'অনুপস্থিত তথ্য রিপোর্ট করুন অথবা নতুন সেবা ক্যাটাগরি প্রস্তাব করুন'
              : 'Report Missing Information or Suggest New Service Categories'}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            {language === 'bn'
              ? 'ONEBD একটি সম্পূর্ণ জনবান্ধব উন্মুক্ত ডিরেক্টরি। আপনার এলাকায় কোনো থানার ওসির নম্বর পরিবর্তন হয়ে থাকলে, নতুন হাসপাতাল/অফিসের যোগাযোগ বাদ পড়ে থাকলে বা নতুন কোনো নাগরিক সেবা বিভাগ যোগ করার প্রয়োজন হলে আমাদের অবহিত করুন।'
              : 'ONEBD is an open citizen-powered portal. Report any outdated contact numbers, missing regional institutions, or suggest new service sections to be incorporated into the national directory.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-emerald-200/90">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{language === 'bn' ? '১০০% অডিটর কর্তৃক নিরীক্ষিত' : '100% Auditor Audited'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{language === 'bn' ? 'সাপ্তাহিক অডিট সাইকেলে সংযোজন' : 'Weekly Review & Update'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>{language === 'bn' ? 'নাগরিক সহমত ও আপভোট সুবিধা' : 'Community Voting Enabled'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => {
            setActiveView('form');
            setSubmittedItem(null);
          }}
          className={`flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition ${
            activeView === 'form'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{language === 'bn' ? '১. নতুন তথ্য রিপোর্ট বা ক্যাটাগরি প্রস্তাব' : '1. Submit Feedback / Suggestion'}</span>
        </button>

        <button
          onClick={() => setActiveView('community')}
          className={`flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition ${
            activeView === 'community'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>
            {language === 'bn'
              ? `২. নাগরিক প্রস্তাবনা ও অগ্রগতি (${allFeedbacks.length})`
              : `2. Community Proposals & Status (${allFeedbacks.length})`}
          </span>
          {userFeedbacks.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-mono">
              {userFeedbacks.length}টি আমার
            </span>
          )}
        </button>
      </div>

      {/* VIEW 1: SUBMISSION FORM */}
      {activeView === 'form' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form Box */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            {submittedItem ? (
              /* Success Confirmation Card */
              <div className="space-y-6 text-center py-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {language === 'bn' ? 'আপনার মতামত সফলভাবে গৃহীত হয়েছে!' : 'Feedback Successfully Received!'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    {language === 'bn'
                      ? 'নাগরিক ডিরেক্টরিকে সমৃদ্ধ করতে আপনার অবদানের জন্য ধন্যবাদ। অ্যাডমিন ও এডিটর প্যানেল তথ্যটি যাচাই করে দ্রুত ডিরেক্টরিতে অন্তর্ভুক্ত করবে।'
                      : 'Thank you for helping keep ONEBD accurate and comprehensive. Our verification team will review and publish the update.'}
                  </p>
                </div>

                {/* Token Box */}
                <div className="inline-flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <span>{language === 'bn' ? 'ট্র্যাকিং টোকেন:' : 'Tracking Token:'}</span>
                  <span className="text-base text-slate-900 dark:text-white">{submittedItem.id}</span>
                  <button
                    onClick={() => handleCopyTracking(submittedItem.id)}
                    className="p-1 rounded-lg bg-emerald-200 dark:bg-emerald-800 hover:bg-emerald-300 text-emerald-900 dark:text-white transition"
                    title="Copy Token"
                  >
                    {copiedToken ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setSubmittedItem(null)}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition"
                  >
                    {language === 'bn' ? 'আরেকটি প্রস্তাব বা রিপোর্ট জমা দিন' : 'Submit Another Feedback'}
                  </button>

                  <button
                    onClick={() => setActiveView('community')}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition"
                  >
                    {language === 'bn' ? 'নাগরিক প্রস্তাবনা তালিকায় দেখুন' : 'View in Community Board'}
                  </button>
                </div>
              </div>
            ) : (
              /* Actual Submission Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    {language === 'bn' ? 'নাগরিক ইনপুট ফরম' : 'Citizen Input Submission'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {language === 'bn'
                      ? 'সঠিক তথ্য প্রদানে সহায়তা করুন যাতে অন্য নাগরিকগণ উপকৃত হতে পারেন।'
                      : 'Provide accurate information so fellow citizens across the country benefit.'}
                  </p>
                </div>

                {/* 1. Submission Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'bn' ? '১. মতামতের ধরন নির্বাচন করুন *' : '1. Select Feedback Type *'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setFeedbackType('missing_info')}
                      className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                        feedbackType === 'missing_info'
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-xs font-extrabold">
                          {language === 'bn' ? 'অনুপস্থিত তথ্য রিপোর্ট' : 'Report Missing Info'}
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {language === 'bn' ? 'নম্বর বা অফিসের ভুল বা অনুপস্থিত তথ্য' : 'Missing contact, office, or stale data'}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFeedbackType('suggest_category')}
                      className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                        feedbackType === 'suggest_category'
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <FolderPlus className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-xs font-extrabold">
                          {language === 'bn' ? 'নতুন ক্যাটাগরি প্রস্তাব' : 'Suggest Category'}
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {language === 'bn' ? 'নতুন সেবা উইং বা বিভাগ যোগের প্রস্তাব' : 'New citizen domain or service module'}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFeedbackType('general_feedback')}
                      className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                        feedbackType === 'general_feedback'
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <MessageSquarePlus className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-xs font-extrabold">
                          {language === 'bn' ? 'সার্বিক পরামর্শ ও মূল্যায়ন' : 'General Feedback'}
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {language === 'bn' ? 'পোর্টালকে আরও সহজ ও উন্নত করতে মন্তব্য' : 'Usability, UI or general enhancement'}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. Target Category & Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? '২. সেবা বিভাগ / সেক্টর *' : '2. Service Category / Sector *'}
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {categoriesList.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {language === 'bn' ? cat.labelBn : cat.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? '৩. গুরুত্ব মাত্রা (Priority) *' : '3. Importance / Priority *'}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPriority('low')}
                        className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition ${
                          priority === 'low'
                            ? 'bg-slate-200 dark:bg-slate-700 border-slate-400 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {language === 'bn' ? 'সাধারণ' : 'Normal'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPriority('medium')}
                        className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition ${
                          priority === 'medium'
                            ? 'bg-amber-100 dark:bg-amber-950/80 border-amber-400 text-amber-900 dark:text-amber-200'
                            : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {language === 'bn' ? 'মাঝারি' : 'Medium'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPriority('high')}
                        className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition ${
                          priority === 'high'
                            ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-400 text-rose-900 dark:text-rose-200'
                            : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {language === 'bn' ? '🚨 অতি জরুরি' : '🚨 Urgent'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3. Division & District (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? '৪. বিভাগ (প্রযোজ্য ক্ষেত্রে)' : '4. Division (If Applicable)'}
                    </label>
                    <select
                      value={selectedDivision}
                      onChange={(e) => {
                        setSelectedDivision(e.target.value);
                        setSelectedDistrict('');
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="">{language === 'bn' ? '— সমগ্র বাংলাদেশ / সাধারণ —' : '— All Bangladesh / General —'}</option>
                      {DIVISIONS.map((d) => (
                        <option key={d.id} value={d.nameBn}>
                          {language === 'bn' ? d.nameBn : d.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? '৫. জেলা (প্রযোজ্য ক্ষেত্রে)' : '5. District (If Applicable)'}
                    </label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      disabled={!selectedDivision}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                    >
                      <option value="">{language === 'bn' ? '— জেলা নির্বাচন করুন —' : '— Select District —'}</option>
                      {availableDistricts.map((dst) => (
                        <option key={dst.id} value={dst.nameBn}>
                          {language === 'bn' ? dst.nameBn : dst.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 4. Title / Summary */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'bn' ? '৬. শিরোনাম / সারসংক্ষেপ *' : '6. Report Title / Summary *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={
                      feedbackType === 'missing_info'
                        ? language === 'bn'
                          ? 'উদা: সাভার মডেল থানার ডিউটি অফিসারের অনুপস্থিত নম্বর'
                          : 'e.g. Missing duty officer number for Savar Model Thana'
                        : language === 'bn'
                        ? 'উদা: জেলাভিত্তিক ক্ষুদ্র উদ্যোক্তা ও কুটির শিল্প প্রদর্শনী ডিরেক্টরি'
                        : 'e.g. District Cottage Industry & Artisan Directory'
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* 5. Detailed Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'bn' ? '৭. বিস্তারিত তথ্য / কী যোগ করা প্রয়োজন *' : '7. Detailed Description / What Should Be Added *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      feedbackType === 'missing_info'
                        ? language === 'bn'
                          ? 'কোন দপ্তর বা সেবার কোন তথ্যটি বাদ পড়েছে বা পরিবর্তন হয়েছে, নতুন নম্বর বা ঠিকানা কী...'
                          : 'Describe which office, contact, or service is missing or has outdated information...'
                        : language === 'bn'
                        ? 'এই নতুন ক্যাটাগরিতে কী কী তথ্য বা ফিচার থাকা উচিত এবং এটি নাগরিকদের কীভাবে সাহায্য করবে...'
                        : 'Detail what services, guidelines, or tools should be included in this proposed category...'
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* 6. Official Source or Link (Optional) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'bn' ? '৮. প্রাতিষ্ঠানিক উৎস বা সরকারি লিংক (যদি থাকে)' : '8. Official Source / Website / Gazette (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={suggestedSolutionOrSource}
                    onChange={(e) => setSuggestedSolutionOrSource(e.target.value)}
                    placeholder="e.g. https://dghs.gov.bd অথবা গেজেট রেফারেন্স নম্বর"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* 7. Submitter Info (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? 'আপনার নাম (ঐচ্ছিক)' : 'Your Name (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={language === 'bn' ? 'নাম লিখুন' : 'Full Name'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? 'মোবাইল / ইমেইল (যাচাইয়ের জন্য ঐচ্ছিক)' : 'Contact Phone / Email (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="017XXXXXXXX / email@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {language === 'bn' ? '* চিহ্নিত ঘরগুলো পূরণ করা বাধ্যতামূলক।' : '* Required fields.'}
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === 'bn' ? 'মতামত বা রিপোর্ট দাখিল করুন' : 'Submit Citizen Feedback'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Information & Community Guide Sidebar */}
          <div className="space-y-4">
            {/* Submission Guidelines Card */}
            <div className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'অডিট ও যাচাই নীতিমালা' : 'Verification Policy'}</span>
              </div>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {language === 'bn' ? 'কীভাবে তথ্য যাচাই ও যোগ করা হয়?' : 'How reports are audited?'}
              </h3>

              <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    ১
                  </span>
                  <span>
                    {language === 'bn'
                      ? 'নাগরিকের পাঠানো তথ্য সরাসরি অডিট কিউতে অন্তর্ভুক্ত হয়।'
                      : 'Submissions are instantly queued in the integrity audit pipeline.'}
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    ২
                  </span>
                  <span>
                    {language === 'bn'
                      ? 'অফিসিয়াল গেজেট ও জাতীয় ওয়েব পোর্টালের সাথে মিলিয়ে যাচাই করা হয়।'
                      : 'Cross-verified against official gazettes and national portals.'}
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    ৩
                  </span>
                  <span>
                    {language === 'bn'
                      ? 'যাচাই শেষে প্রতি সপ্তাহে লাইভ ডেটাবেজে সংযোজন প্রকাশ পায়।'
                      : 'Approved entries are merged weekly into the live directory.'}
                  </span>
                </li>
              </ul>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveView('community')}
                  className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs hover:border-emerald-500 transition flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{language === 'bn' ? 'চলমান প্রস্তাবনাগুলো দেখুন' : 'Explore Community Board'}</span>
                </button>
              </div>
            </div>

            {/* Admin Console Shortcut */}
            {onNavigateToTab && (
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-5 border border-slate-800 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                  {language === 'bn' ? 'অডিট ও ম্যানেজমেন্ট এক্সেস' : 'Audit & Management'}
                </span>
                <h4 className="font-extrabold text-sm">
                  {language === 'bn' ? 'অ্যাডমিন ও এডিটর কনসোল' : 'Admin & Verification Console'}
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {language === 'bn'
                    ? 'কর্তৃপক্ষ বা অডিটর হিসেবে নাগরিক সংশোধন ও প্রস্তাবনা অনুমোদন করতে কনসোলে প্রবেশ করুন।'
                    : 'Access the verification console with admin/editor credentials to review submissions.'}
                </p>
                <button
                  onClick={() => onNavigateToTab('verifier')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition"
                >
                  <span>{language === 'bn' ? 'অডিট কনসোল খুলুন' : 'Open Console'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: COMMUNITY BOARD & TRACK STATUS */}
      {activeView === 'community' && (
        <div className="space-y-5">
          {/* Controls: Search & Category Filter */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCommunityFilterType('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  communityFilterType === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {language === 'bn' ? 'সকল প্রস্তাবনা' : 'All Proposals'}
              </button>

              <button
                onClick={() => setCommunityFilterType('missing_info')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                  communityFilterType === 'missing_info'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <AlertCircle className="w-3 h-3" />
                <span>{language === 'bn' ? 'অনুপস্থিত তথ্য রিপোর্ট' : 'Missing Info'}</span>
              </button>

              <button
                onClick={() => setCommunityFilterType('suggest_category')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                  communityFilterType === 'suggest_category'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <FolderPlus className="w-3 h-3" />
                <span>{language === 'bn' ? 'নতুন ক্যাটাগরি প্রস্তাব' : 'New Categories'}</span>
              </button>

              {userFeedbacks.length > 0 && (
                <button
                  onClick={() => setCommunityFilterType('my_submissions')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                    communityFilterType === 'my_submissions'
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200'
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  <span>{language === 'bn' ? `আমার পাঠানো (${userFeedbacks.length})` : `My Submissions (${userFeedbacks.length})`}</span>
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={communitySearch}
                onChange={(e) => setCommunitySearch(e.target.value)}
                placeholder={language === 'bn' ? 'প্রস্তাবনা অনুসন্ধান...' : 'Search proposals...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Results Count & Quick Action */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              {language === 'bn'
                ? `মোট ${filteredFeedbacks.length}টি নাগরিক রিপোর্ট ও প্রস্তাবনা প্রদর্শিত হচ্ছে`
                : `Showing ${filteredFeedbacks.length} community proposals`}
            </span>

            <button
              onClick={() => setActiveView('form')}
              className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? '+ নতুন রিপোর্ট জমা দিন' : '+ Submit New Report'}</span>
            </button>
          </div>

          {/* Feedback Cards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFeedbacks.map((item) => {
              const voteCount = upvotes[item.id] || 0;
              const hasVoted = userVoted[item.id];

              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3.5"
                >
                  <div className="space-y-3">
                    {/* Header Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                            item.type === 'missing_info'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : item.type === 'suggest_category'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          }`}
                        >
                          {item.type === 'missing_info' && <AlertCircle className="w-3 h-3" />}
                          {item.type === 'suggest_category' && <FolderPlus className="w-3 h-3" />}
                          {item.type === 'general_feedback' && <MessageSquarePlus className="w-3 h-3" />}
                          <span>
                            {item.type === 'missing_info'
                              ? language === 'bn'
                                ? 'অনুপস্থিত তথ্য'
                                : 'Missing Info'
                              : item.type === 'suggest_category'
                              ? language === 'bn'
                                ? 'নতুন ক্যাটাগরি'
                                : 'New Category'
                              : language === 'bn'
                              ? 'মতামত'
                              : 'General'}
                          </span>
                        </span>

                        <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                          {item.id}
                        </span>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          item.status === 'implemented'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                            : item.status === 'approved'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-300 dark:border-blue-700'
                            : item.status === 'in_review'
                            ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/80 dark:text-purple-300 border border-purple-300 dark:border-purple-700'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                        }`}
                      >
                        {item.status === 'implemented' && (language === 'bn' ? '✓ ডিরেক্টরিতে যুক্ত' : '✓ Implemented')}
                        {item.status === 'approved' && (language === 'bn' ? 'অনুমোদিত' : 'Approved')}
                        {item.status === 'in_review' && (language === 'bn' ? 'পর্যালোচনাধীন' : 'In Review')}
                        {item.status === 'pending' && (language === 'bn' ? 'অডিট কিউতে' : 'Pending')}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-1">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {item.category}
                        </span>
                        {item.district && (
                          <span className="flex items-center gap-0.5">
                            · <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{item.district}{item.division ? `, ${item.division}` : ''}</span>
                          </span>
                        )}
                        <span>· {item.submittedAt}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-850 p-3 rounded-2xl">
                      {item.description}
                    </p>

                    {/* Official Solution or Source Link */}
                    {item.suggestedSolutionOrSource && (
                      <div className="text-[11px] text-slate-500 flex items-start gap-1">
                        <span className="font-bold text-slate-700 dark:text-slate-300 shrink-0">
                          {language === 'bn' ? 'উৎস / সমাধান:' : 'Source:'}
                        </span>
                        <span className="truncate font-mono">{item.suggestedSolutionOrSource}</span>
                      </div>
                    )}

                    {/* Admin Verification Note */}
                    {item.adminNote && (
                      <div className="text-[11px] p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300">
                        <strong className="block text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 mb-0.5">
                          {language === 'bn' ? 'অডিটর নোট:' : 'Auditor Note:'}
                        </strong>
                        <span>{item.adminNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom: Submitter & Upvote Action */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400">
                      {language === 'bn' ? 'প্রেরক:' : 'By:'}{' '}
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {item.contactName || (language === 'bn' ? 'সচেতন নাগরিক' : 'Citizen')}
                      </span>
                    </span>

                    {/* Upvote Button */}
                    <button
                      onClick={() => handleUpvote(item.id)}
                      disabled={hasVoted}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        hasVoted
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 cursor-default'
                          : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                      title={language === 'bn' ? 'এই প্রস্তাবনায় সহমত জানান' : 'Upvote this proposal'}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'text-emerald-600 fill-emerald-600' : ''}`} />
                      <span>{voteCount}</span>
                      <span className="hidden sm:inline">
                        {hasVoted
                          ? language === 'bn'
                            ? 'সহমত দেওয়া হয়েছে'
                            : 'Upvoted'
                          : language === 'bn'
                          ? 'সহমত'
                          : 'Upvote'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
