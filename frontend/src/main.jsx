import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, BookOpenText, Bot,
  ChevronDown, FileCheck2, Globe2, IdCard, Landmark, MapPin, Menu, MessageCircle,
  Mic, MicOff, Search, ShieldCheck, Sparkles, X,
} from 'lucide-react';
import './styles.css';

const rtps = 'https://serviceonline.bihar.gov.in/';
const checked = '2026-12-13';
const guide = (slug, category, icon, title, hi, summary, summaryHi, detail, detailHi, steps, stepsHi, url = rtps) => ({
  slug, category, icon, title, hi, summary, summaryHi, detail, detailHi, steps, stepsHi, url, verified: checked,
});

const fallbackServices = [
  guide('residence-certificate', 'CERTIFICATES', 'home', 'Residence certificate', 'आवासीय प्रमाण पत्र', 'Find the official Bihar RTPS route for a residence certificate.', 'बिहार में आवासीय प्रमाण पत्र के लिए आधिकारिक RTPS आवेदन मार्ग देखें।', 'Bihar ServicePlus lists residence certificates at block, sub-division and district levels. Choose the level for your service and jurisdiction on the official portal.', 'बिहार सर्विसप्लस पर आवासीय प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। अपने क्षेत्र और ज़रूरत के अनुसार सही स्तर आधिकारिक पोर्टल पर चुनें।', ['Open Bihar ServicePlus and choose the residence certificate service.', 'Check the applicant manual and current document list.', 'Submit on the official portal or ask an RTPS counter / CSC for help.', 'Keep your acknowledgement to check progress.'], ['बिहार सर्विसप्लस खोलें और आवासीय प्रमाण पत्र सेवा चुनें।', 'आवेदन से पहले नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची देखें।', 'आधिकारिक पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।', 'आवेदन की स्थिति देखने के लिए पावती सुरक्षित रखें.']),
  guide('caste-certificate', 'CERTIFICATES', 'badge', 'Caste certificate', 'जाति प्रमाण पत्र', 'Get started with Bihar’s official RTPS application route.', 'बिहार RTPS पोर्टल पर जाति प्रमाण पत्र के आवेदन की शुरुआत करें।', 'Bihar ServicePlus lists caste certificates at block, sub-division and district levels. The right level and documents can depend on service and jurisdiction.', 'बिहार सर्विसप्लस पर जाति प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। सही स्तर और दस्तावेज़ सेवा तथा क्षेत्र पर निर्भर हो सकते हैं।', ['Choose the caste certificate service on Bihar ServicePlus.', 'Review the applicant manual and current document list.', 'Apply on the portal or ask an RTPS counter / CSC for help.', 'Keep your acknowledgement for tracking.'], ['बिहार सर्विसप्लस पर जाति प्रमाण पत्र सेवा चुनें।', 'नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची पढ़ें।', 'पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।', 'आवेदन ट्रैक करने के लिए पावती सुरक्षित रखें।']),
  guide('income-certificate', 'CERTIFICATES', 'file', 'Income certificate', 'आय प्रमाण पत्र', 'Find the current application route on Bihar’s RTPS portal.', 'आय प्रमाण पत्र के आवेदन के मौजूदा चरण बिहार के आधिकारिक RTPS पोर्टल पर देखें।', 'Bihar ServicePlus lists income certificates at block, sub-division and district levels. Check the service page for the applicable level and documents.', 'बिहार सर्विसप्लस पर आय प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। लागू स्तर और दस्तावेज़ों के लिए सेवा का मौजूदा पेज देखें।', ['Choose the income certificate service on Bihar ServicePlus.', 'Review the applicant manual and current document list.', 'Apply on the portal or ask an RTPS counter / CSC for help.', 'Keep your acknowledgement for tracking.'], ['बिहार सर्विसप्लस पर आय प्रमाण पत्र सेवा चुनें।', 'नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची पढ़ें।', 'पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।', 'आवेदन ट्रैक करने के लिए पावती सुरक्षित रखें।']),
  guide('character-certificate', 'POLICE SERVICES', 'shield', 'Character certificate', 'चरित्र प्रमाण पत्र', 'Find the Bihar Police citizen-services page and RTPS route.', 'बिहार पुलिस नागरिक सेवा पेज पर आधिकारिक RTPS आवेदन मार्ग देखें।', 'Bihar Police lists the character certificate as an RTPS service. Check its current instructions on the official site.', 'बिहार पुलिस चरित्र प्रमाण पत्र को RTPS सेवा के रूप में सूचीबद्ध करती है। आधिकारिक आवेदन मार्ग खोलें और मौजूदा निर्देश देखें।', ['Open Bihar Police Citizen Services.', 'Choose Character Certificate (RTPS).', 'Review the latest instructions.', 'Continue on the official portal.'], ['बिहार पुलिस की नागरिक सेवाएँ खोलें।', 'चरित्र प्रमाण पत्र (RTPS) चुनें।', 'नवीनतम निर्देश पढ़ें।', 'आधिकारिक पोर्टल पर आगे बढ़ें।'], 'https://police.bihar.gov.in/services'),
  guide('ration-card', 'FOOD & PUBLIC DISTRIBUTION', 'landmark', 'Ration card', 'राशन कार्ड', 'Find official Bihar service links for ration cards.', 'राशन कार्ड सेवाओं के लिए बिहार की आधिकारिक लिंक देखें।', 'Bihar ServicePlus lists ration card applications and details verification under Food & Consumer Protection services.', 'बिहार सर्विसप्लस पर खाद्य एवं उपभोक्ता संरक्षण विभाग के अंतर्गत राशन कार्ड आवेदन और विवरण सत्यापन की सेवाएँ सूचीबद्ध हैं।', ['Open Bihar ServicePlus.', 'Find Food & Consumer Protection services.', 'Choose the application or verification option.', 'Check the official department page for current requirements.'], ['बिहार सर्विसप्लस खोलें।', 'खाद्य एवं उपभोक्ता संरक्षण विभाग की सेवाएँ खोजें।', 'आवेदन या सत्यापन का सही विकल्प चुनें।', 'मौजूदा शर्तों के लिए विभाग का आधिकारिक पेज देखें।']),
  guide('land-records', 'LAND & REVENUE', 'map', 'Land records & mutation', 'भूमि अभिलेख और दाखिल-खारिज', 'Locate Bihar’s land-record, mutation and status services.', 'बिहार की आधिकारिक भूमि अभिलेख, दाखिल-खारिज और स्थिति सेवाएँ खोजें।', 'Bihar ServicePlus links to Jamabandi, mutation and mutation-status services. Check the linked service for current requirements.', 'बिहार सर्विसप्लस पर ऑनलाइन जमाबंदी, दाखिल-खारिज और आवेदन स्थिति जैसी भूमि सेवाओं के लिंक हैं। मौजूदा शर्तों के लिए संबंधित सरकारी सेवा देखें।', ['Find Revenue and Land Reforms on Bihar ServicePlus.', 'Choose the land-record or mutation service you need.', 'Check current government instructions before submitting.', 'Keep your acknowledgement or reference number secure.'], ['बिहार सर्विसप्लस पर राजस्व एवं भूमि सुधार विभाग खोजें।', 'ज़रूरत के अनुसार भूमि अभिलेख या दाखिल-खारिज सेवा चुनें।', 'आवेदन से पहले मौजूदा सरकारी निर्देश देखें।', 'पावती या आवेदन संख्या सुरक्षित रखें।']),
  guide('aadhaar-services', 'IDENTITY SERVICES', 'id', 'Aadhaar card services', 'आधार कार्ड सेवाएँ', 'Find official UIDAI help for Aadhaar enrolment, updates, downloads, and appointments.', 'आधार नामांकन, अपडेट, डाउनलोड और अपॉइंटमेंट के लिए UIDAI की आधिकारिक जानकारी पाएँ।', 'UIDAI provides official links for Aadhaar enrolment and updates. Some requests can be completed online when eligible; others require a visit to an Aadhaar enrolment or update centre. Check the current instructions and accepted documents with UIDAI.', 'UIDAI आधार नामांकन और अपडेट के लिए आधिकारिक लिंक देता है। कुछ सेवाएँ पात्र होने पर ऑनलाइन की जा सकती हैं; अन्य के लिए आधार नामांकन या अपडेट केंद्र जाना पड़ सकता है। मौजूदा निर्देश और मान्य दस्तावेज़ UIDAI से जाँचें।', ['Choose enrolment, an update, download, or appointment on UIDAI’s official site.', 'Check the current service instructions and accepted document list.', 'Use UIDAI’s appointment or centre-locator option if an in-person visit is needed.', 'Enter an Aadhaar number or OTP only on an official UIDAI page. Never share it in this guide.'], ['UIDAI की आधिकारिक साइट पर नामांकन, अपडेट, डाउनलोड या अपॉइंटमेंट चुनें।', 'सेवा के मौजूदा निर्देश और मान्य दस्तावेज़ों की सूची देखें।', 'केंद्र जाना हो तो UIDAI का अपॉइंटमेंट या केंद्र खोजने का विकल्प इस्तेमाल करें।', 'आधार नंबर या OTP केवल UIDAI की आधिकारिक साइट पर दर्ज करें। इस मार्गदर्शिका में साझा न करें।'], 'https://uidai.gov.in/en/my-aadhaar'),
];

const icons = { home: Landmark, badge: BadgeCheck, file: FileCheck2, shield: ShieldCheck, landmark: Landmark, map: MapPin, id: IdCard };
const categories = {
  en: { CERTIFICATES: 'Certificates', 'POLICE SERVICES': 'Police services', 'FOOD & PUBLIC DISTRIBUTION': 'Food & public distribution', 'LAND & REVENUE': 'Land & revenue', 'IDENTITY SERVICES': 'Identity services' },
  hi: { CERTIFICATES: 'प्रमाण पत्र', 'POLICE SERVICES': 'पुलिस सेवाएँ', 'FOOD & PUBLIC DISTRIBUTION': 'खाद्य एवं सार्वजनिक वितरण', 'LAND & REVENUE': 'भूमि एवं राजस्व', 'IDENTITY SERVICES': 'पहचान सेवाएँ' },
};

const copy = {
  en: {
    tag: 'A calmer way to get things done', hero: 'Government services,', line: 'made clearer.',
    desc: 'Find the right Bihar service, understand what to do next, and continue on the official government portal.',
    search: 'What do you need help with?', popular: 'Popular right now', all: 'Browse all services',
    why: 'Know what to expect', whyText: 'Plain-language steps, links you can trust, and clear reminders to check official instructions.',
    source: 'Official source', verified: 'Source checked', need: 'Need a hand?', ask: 'Ask Sahayak',
    voiceSearch: 'Search by voice', voiceStop: 'Stop voice search', voiceHint: 'Voice search uses your browser’s speech recognition. Say only the service name; avoid personal details.', voiceUnsupported: 'Voice search is not supported by this browser. You can type instead.', voicePermission: 'Microphone access was blocked. Allow it in your browser settings to use voice search.', voiceError: 'Voice search could not start. Please try again.', voiceListening: 'Listening… say a service name.', voiceDone: 'Voice search added your words to the search box.',
    disclaimer: 'Bihar Sahayak is an independent guide, not a government website. The linked department portal is the source of truth.',
    navPopular: 'Popular', navServices: 'Services', navHelp: 'How it works', navPortal: 'Official portal', district: 'Rohtas, Bihar', see: 'View service', close: 'Close',
    apply: 'Continue on official site', steps: 'What to do', count: 'services', match: 'matching service', matches: 'matching services', empty: 'No matching services. Try another search.',
    official: 'You are leaving Bihar Sahayak for an official government website.',
    chatIntro: 'Tell me the service you need. I can point you to official information.',
    chatPlaceholder: 'Type a question…', send: 'Send', assistant: 'Sahayak',
    fallback: 'I can help you find an official service page. Try “residence certificate”, “income certificate”, or browse the list.',
    start: 'A good place to start', how: 'Less guesswork, more clarity', banner: 'Here if you need us',
    noSignin: 'No sign-in needed', officialLinks: 'Official links', artTitle: 'One step at a time.',
    artDetail: 'Clear guidance for your next government service.', artStart: 'Start with what you need',
    safety: 'Don’t share Aadhaar, OTPs or passwords here.', guide: 'Open guide', sourceHint: 'Confirm current details on the department website.',
    citizenGuide: 'Citizen guide', howSteps: [
      ['Tell us what you need', 'Search in English or Hindi. No account or personal details needed.'],
      ['Get clear next steps', 'See a simple outline and the official source for the service.'],
      ['Continue with confidence', 'Complete applications only on the government’s official portal.'],
    ],
  },
  hi: {
    tag: 'सरकारी काम, अब थोड़ा आसान', hero: 'सरकारी सेवाएँ,', line: 'आसान भाषा में।',
    desc: 'बिहार की सही सेवा खोजें, अगला कदम समझें और आधिकारिक सरकारी पोर्टल पर आगे बढ़ें।',
    search: 'आपको किस सेवा में मदद चाहिए?', popular: 'लोकप्रिय सेवाएँ', all: 'सभी सेवाएँ देखें',
    why: 'पहले से जानें क्या करना है', whyText: 'सरल भाषा में कदम, भरोसेमंद लिंक और आधिकारिक निर्देश जाँचने की याद दिलाहट।',
    source: 'आधिकारिक स्रोत', verified: 'स्रोत जाँचा गया', need: 'मदद चाहिए?', ask: 'सहायक से पूछें',
    voiceSearch: 'आवाज़ से खोजें', voiceStop: 'आवाज़ से खोज रोकें', voiceHint: 'आवाज़ की पहचान आपके ब्राउज़र की सेवा करती है। केवल सेवा का नाम बोलें, निजी जानकारी नहीं।', voiceUnsupported: 'इस ब्राउज़र में आवाज़ से खोज उपलब्ध नहीं है। आप टाइप करके खोज सकते हैं।', voicePermission: 'माइक्रोफ़ोन की अनुमति नहीं मिली। आवाज़ से खोज के लिए ब्राउज़र सेटिंग में अनुमति दें।', voiceError: 'आवाज़ से खोज शुरू नहीं हो पाई। फिर कोशिश करें।', voiceListening: 'सुन रहा है… सेवा का नाम बोलें।', voiceDone: 'आपकी बोली हुई खोज खोज बॉक्स में जोड़ दी गई है।',
    disclaimer: 'बिहार सहायक एक स्वतंत्र मार्गदर्शिका है, सरकारी वेबसाइट नहीं। अंतिम जानकारी के लिए विभाग का आधिकारिक पोर्टल देखें।',
    navPopular: 'लोकप्रिय', navServices: 'सेवाएँ', navHelp: 'कैसे काम करता है', navPortal: 'आधिकारिक पोर्टल', district: 'रोहतास, बिहार', see: 'सेवा देखें', close: 'बंद करें',
    apply: 'आधिकारिक साइट पर जाएँ', steps: 'क्या करें', count: 'सेवाएँ', match: 'मेल खाती सेवा', matches: 'मेल खाती सेवाएँ', empty: 'कोई सेवा नहीं मिली। दूसरा शब्द खोजें।',
    official: 'आप बिहार सहायक से आधिकारिक सरकारी वेबसाइट पर जा रहे हैं।',
    chatIntro: 'अपनी ज़रूरत बताइए। मैं आपको आधिकारिक जानकारी तक पहुँचने में मदद करूँगा।',
    chatPlaceholder: 'अपना सवाल लिखें…', send: 'भेजें', assistant: 'सहायक',
    fallback: 'आधिकारिक सेवा पेज खोजने के लिए “आवासीय प्रमाण पत्र”, “आय प्रमाण पत्र” खोजें या नीचे सेवाएँ देखें।',
    start: 'शुरुआत यहाँ से करें', how: 'कम उलझन, ज़्यादा स्पष्टता', banner: 'जब भी ज़रूरत हो, हम हैं',
    noSignin: 'लॉगिन की ज़रूरत नहीं', officialLinks: 'आधिकारिक लिंक', artTitle: 'एक-एक कदम करके।',
    artDetail: 'आपकी अगली सरकारी सेवा के लिए सरल मार्गदर्शन।', artStart: 'अपनी ज़रूरत से शुरू करें',
    safety: 'यहाँ आधार नंबर, OTP या पासवर्ड साझा न करें।', guide: 'मार्गदर्शिका खोलें', sourceHint: 'मौजूदा जानकारी विभाग की आधिकारिक वेबसाइट पर जाँचें।',
    citizenGuide: 'नागरिक मार्गदर्शिका', howSteps: [
      ['अपनी ज़रूरत बताइए', 'अंग्रेज़ी या हिंदी में खोजें। खाते या निजी जानकारी की ज़रूरत नहीं।'],
      ['अगले कदम समझें', 'सेवा के आसान चरण और आधिकारिक स्रोत देखें।'],
      ['आत्मविश्वास से आगे बढ़ें', 'आवेदन केवल सरकारी आधिकारिक पोर्टल पर पूरा करें।'],
    ],
  },
};

function displayDate(value, language) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.valueOf())) return value;
  return new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

const searchStopWords = new Set(['a', 'an', 'the', 'i', 'me', 'my', 'we', 'you', 'how', 'can', 'do', 'get', 'need', 'want', 'for', 'to', 'of', 'in', 'on', 'please', 'and', 'or', 'मुझे', 'चाहिए', 'कैसे', 'के', 'की', 'का', 'है', 'में']);
const romanizedHindiByService = {
  'residence-certificate': 'niwas nivaas niwasi nivaasi awas awaas awasiya aawasiya praman patra',
  'caste-certificate': 'jati jaati jaat praman patra',
  'income-certificate': 'aay aaya aamdani praman patra',
  'character-certificate': 'charitra praman patra',
  'ration-card': 'rashan raashan ration card',
  'land-records': 'jamin zameen jameen bhumi bhoomi jamabandi dakhil kharij dakhilkharij',
  'aadhaar-services': 'aadhaar aadhar adhar aadhaar-card aadhar-card uidai identity card enrolment update',
};

function normalizeSearchText(value) {
  return String(value || '').toLocaleLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function editDistance(left, right) {
  const a = Array.from(left);
  const b = Array.from(right);
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let row = 1; row <= a.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= b.length; column += 1) {
      current[column] = Math.min(
        current[column - 1] + 1,
        previous[column] + 1,
        previous[column - 1] + (a[row - 1] === b[column - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function serviceSearchScore(service, query) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return 1;
  const searchable = normalizeSearchText([
    service.title, service.hi, service.category, service.summary, service.summaryHi,
    service.detail, service.detailHi, service.slug, romanizedHindiByService[service.slug],
  ].join(' '));
  if (searchable.includes(normalizedQuery)) return 100;

  const queryWords = normalizedQuery.split(' ').filter(word => word.length > 1 && !searchStopWords.has(word));
  const serviceWords = [...new Set(searchable.split(' '))];
  if (!queryWords.length) return 0;
  let score = 0;
  let matched = 0;
  for (const word of queryWords) {
    if (serviceWords.includes(word)) {
      score += 10;
      matched += 1;
      continue;
    }
    const prefix = serviceWords.find(candidate => candidate.startsWith(word) && word.length >= 3);
    if (prefix) {
      score += 7;
      matched += 1;
      continue;
    }
    const allowance = word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0;
    if (!allowance) continue;
    const closest = serviceWords.reduce((best, candidate) => {
      if (Math.abs(candidate.length - word.length) > allowance) return best;
      return Math.min(best, editDistance(word, candidate));
    }, allowance + 1);
    if (closest <= allowance) {
      score += closest === 1 ? 6 : 4;
      matched += 1;
    }
  }
  const required = queryWords.length === 1 ? 1 : Math.ceil(queryWords.length * 0.75);
  return matched >= required ? score + matched / queryWords.length : 0;
}

function ServiceCard({ service, language, t, onOpen }) {
  const Icon = icons[service.icon] || FileCheck2;
  return (
    <button className="service-card" type="button" onClick={() => onOpen(service)}>
      <span className="card-icon"><Icon size={21} /></span>
      <span className="card-cat">{categories[language][service.category] || service.category}</span>
      <strong>{language === 'hi' ? service.hi : service.title}
        <span className="hindi">{language === 'hi' ? service.title : service.hi}</span>
      </strong>
      <span className="card-desc">{language === 'hi' ? (service.summaryHi || service.summary) : service.summary}</span>
      <span className="card-footer">{t.see}<ArrowRight size={16} /></span>
    </button>
  );
}

function ServiceDialog({ service, language, t, onClose }) {
  useEffect(() => {
    const closeOnEscape = event => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  const steps = language === 'hi' ? (service.stepsHi || service.steps) : service.steps;
  return (
    <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <section className="service-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label={t.close}><X /></button>
        <span className="eyebrow muted">{categories[language][service.category] || service.category}</span>
        <h2 id="modal-title">{language === 'hi' ? service.hi : service.title}
          <span className="hindi">{language === 'hi' ? service.title : service.hi}</span>
        </h2>
        <p>{language === 'hi' ? (service.detailHi || service.detail) : service.detail}</p>
        <h3>{t.steps}</h3>
        <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
        <div className="source-note">
          <ShieldCheck size={17} />
          <span><b>{t.source} · {t.verified} {displayDate(service.verified, language)}</b><small>{t.sourceHint}</small></span>
        </div>
        <a className="primary-btn full" href={service.url} target="_blank" rel="noreferrer">
          {t.apply}<ArrowUpRight size={16} />
        </a>
        <small className="leave-note"><ArrowUpRight size={12} />{t.official}</small>
      </section>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [services] = useState(fallbackServices);
  const [query, setQuery] = useState('');
  const [activeService, setActiveService] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const searchRef = useRef(null);
  const messageEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const t = copy[language];

  useEffect(() => {
    const onKey = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => messageEndRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, chatOpen]);

  const filtered = useMemo(() => services.filter(service =>
    serviceSearchScore(service, query) > 0
  ).sort((left, right) => serviceSearchScore(right, query) - serviceSearchScore(left, query)), [services, query]);

  function toggleVoiceSearch() {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceMessage(t.voiceUnsupported);
      return;
    }
    const recognition = new Recognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      setListening(true);
      setVoiceMessage(t.voiceListening);
    };
    recognition.onresult = event => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setQuery(transcript);
        setVoiceMessage(t.voiceDone);
      }
    };
    recognition.onerror = event => {
      setVoiceMessage(event.error === 'not-allowed' || event.error === 'service-not-allowed'
        ? t.voicePermission : t.voiceError);
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setVoiceMessage(t.voiceError);
    }
  }

  function sendQuestion() {
    const value = question.trim();
    if (!value || sending) return;
    setQuestion('');
    setMessages(current => [...current, { from: 'you', text: value }].slice(-20));
    const normalized = value.toLocaleLowerCase();
    const matches = services.filter(service => serviceSearchScore(service, value) > 0).slice(0, 3);
    const labels = matches.map(service => language === 'hi' ? service.hi : service.title).join(', ');
    const message = matches.length
      ? (language === 'hi'
        ? `इन सेवाओं के लिए आधिकारिक जानकारी मिली: ${labels}। आवेदन की मौजूदा शर्तें और दस्तावेज़ बिहार सेवा पोर्टल पर जाँचें।`
        : `These services may match your question: ${labels}. Check the current requirements and documents on Bihar’s official service portal.`)
      : t.fallback;
    setMessages(current => [...current, { from: 'bot', text: message, matches: matches.map(service => service.slug) }].slice(-20));
  }

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Bihar Sahayak home">
          <span className="brand-mark"><Landmark size={21} /></span>
          <span>Bihar <b>Sahayak</b><small>{t.citizenGuide}</small></span>
        </a>
        <nav className={mobileMenuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#popular" onClick={() => setMobileMenuOpen(false)}>{t.navPopular}</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>{t.navServices}</a>
          <a href="#how" onClick={() => setMobileMenuOpen(false)}>{t.navHelp}</a>
          <a href={rtps} target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>{t.navPortal}<ArrowUpRight size={13} /></a>
        </nav>
        <div className="top-actions">
          <span className="district"><MapPin size={14} />{t.district}</span>
          <button className="lang-btn" type="button" onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')} aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}>
            <Globe2 size={16} />{language === 'en' ? 'हिंदी' : 'English'}<ChevronDown size={13} />
          </button>
          <button className="mobile-menu" type="button" aria-label="Menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="live-dot" />{t.tag}</span>
            <h1>{t.hero}<br /><em>{t.line}</em></h1>
            <p className="hero-desc">{t.desc}</p>
            <div className="searchbox"><Search size={20} aria-hidden="true" /><input ref={searchRef} lang={language} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && query.trim()) document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} placeholder={t.search} aria-label={t.search} /><kbd>⌘ K</kbd><button className={listening ? 'voice-btn listening' : 'voice-btn'} type="button" onClick={toggleVoiceSearch} aria-label={listening ? t.voiceStop : t.voiceSearch} title={t.voiceHint}>{listening ? <MicOff size={18} /> : <Mic size={18} />}</button></div>
            {language === 'hi' && <small className="search-hint">अंग्रेज़ी अक्षरों में भी खोजें: aay, jati, niwas</small>}
            {voiceMessage && <div className="voice-status" role="status">{voiceMessage}</div>}
            {query.trim() && <div className="search-feedback" role="status">{filtered.length ? `${filtered.length} ${filtered.length === 1 ? t.match : t.matches}` : t.empty}</div>}
            <div className="trust-line"><span><ShieldCheck size={15} />{t.noSignin}</span><i /><span>↗ {t.officialLinks}</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-window">
              <div className="window-bar"><i /><i /><i /><span>YOUR NEXT STEP</span></div>
              <div className="window-content"><div className="window-icon"><FileCheck2 size={22} /></div><strong>{t.artTitle}</strong><span>{t.artDetail}</span><div className="window-progress"><b /></div><small>{t.artStart}</small></div>
            </div>
            <div className="floating-stamp"><BadgeCheck size={18} /><span>{language === 'hi' ? <>भरोसेमंद<br />सरकारी लिंक</> : <>Helpful, verified<br />government links</>}</span></div>
            <div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" />
          </div>
        </section>

        <section className="quick-row" id="popular" aria-label={t.popular}>
          <span className="quick-label">{t.popular}</span>
          {services.slice(0, 3).map(service => <button key={service.slug} type="button" className="quick-pill" onClick={() => setActiveService(service)}>{language === 'hi' ? service.hi : service.title}<ArrowUpRight size={14} /></button>)}
        </section>

        <section className="services-section" id="services">
          <div className="section-heading"><div><span className="eyebrow muted">{t.start}</span><h2>{t.all}</h2></div><span className="service-count">{filtered.length} {t.count}<ArrowDown size={15} /></span></div>
          <div className="service-grid">
            {filtered.map(service => <ServiceCard key={service.slug} service={service} language={language} t={t} onOpen={setActiveService} />)}
            {!filtered.length && <div className="empty-state"><Search />{t.empty}</div>}
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="how-copy"><span className="eyebrow muted">{t.how}</span><h2>{t.why}</h2><p>{t.whyText}</p><button className="text-link" type="button" onClick={() => setChatOpen(true)}>{t.ask}<ArrowRight size={16} /></button></div>
          <div className="how-steps">{t.howSteps.map(([title, description], index) => {
            const StepIcon = [Search, BookOpenText, ArrowUpRight][index];
            return <div className="how-step" key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{description}</p></div><StepIcon size={20} /></div>;
          })}</div>
        </section>

        <section className="help-banner"><div className="help-icon"><MessageCircle size={23} /></div><div><span className="eyebrow">{t.banner}</span><h2>{t.need}</h2><p>{t.chatIntro}</p></div><button className="primary-btn" type="button" onClick={() => setChatOpen(true)}>{t.ask}<ArrowRight size={16} /></button><Sparkles className="banner-spark" size={21} /></section>
      </main>

      <footer><a className="brand footer-brand" href="#top"><span className="brand-mark"><Landmark size={18} /></span><span>Bihar <b>Sahayak</b></span></a><span className="disclaimer">{t.disclaimer}</span><span className="footer-note">{language === 'hi' ? 'लोगों के लिए, ध्यान से बनाया' : 'Built for people, with care'} <span>♥</span></span></footer>

      {activeService && <ServiceDialog service={activeService} language={language} t={t} onClose={() => setActiveService(null)} />}

      {chatOpen && <div className="chat-panel" role="region" aria-label={t.assistant}>
        <div className="chat-head"><span className="chat-avatar"><Bot size={19} /></span><div><b>{t.assistant}</b><small>{t.citizenGuide}</small></div><button type="button" onClick={() => setChatOpen(false)} aria-label={t.close}><X size={19} /></button></div>
        <div className="chat-body" aria-live="polite"><div className="bot-message">{t.chatIntro}</div>
          {messages.map((message, index) => <div key={`${index}-${message.from}`} className={message.from === 'you' ? 'user-message' : 'bot-message'}>
            {message.text}
            {message.matches?.length > 0 && <div className="chat-matches">{message.matches.map(slug => {
              const match = services.find(service => service.slug === slug);
              return match && <button key={slug} type="button" onClick={() => setActiveService(match)}>{language === 'hi' ? match.hi : match.title}<ArrowRight size={13} /></button>;
            })}</div>}
          </div>)}
          {sending && <div className="bot-message" role="status">{language === 'hi' ? 'सोच रहा हूँ…' : 'One moment…'}</div>}
          <div ref={messageEndRef} />
        </div>
        <form className="chat-input" onSubmit={event => { event.preventDefault(); sendQuestion(); }}><input value={question} maxLength={1000} onChange={event => setQuestion(event.target.value)} placeholder={t.chatPlaceholder} aria-label={t.chatPlaceholder} /><button type="submit" aria-label={t.send} disabled={sending || !question.trim()}><ArrowUpRight size={18} /></button></form>
        <div className="chat-safety"><ShieldCheck size={13} />{t.safety}</div>
      </div>}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
