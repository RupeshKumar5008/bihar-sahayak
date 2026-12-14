// Rule-based guide for the Sahayak chat. It runs in the browser and only repeats
// information already in the service guides.
const keywords = {
  'residence-certificate': 'residence residential domicile niwas nivas awas awasiya आवासीय आवास निवास',
  'caste-certificate': 'caste jati jaati obc जाति',
  'income-certificate': 'income aay aamdani आय आमदनी',
  'character-certificate': 'character charitra police चरित्र पुलिस',
  'ration-card': 'ration rashan raashan राशन',
  'land-records': 'land mutation jamabandi jamin zameen jameen bhumi bhoomi dakhil kharij जमीन भूमि दाखिल जमाबंदी',
  'aadhaar-services': 'aadhaar aadhar adhar uidai आधार',
};

const intents = {
  documents: 'document documents papers kagaz kagazat दस्तावेज दस्तावेजों कागज कागजात',
  status: 'status track tracking स्थिति ट्रैक',
  where: 'where offline centre center csc counter help kahan कहां कहाँ केंद्र मदद',
  fee: 'fee fees cost charge charges money days time long kitna फीस शुल्क पैसे दिन समय',
};

const clean = value => String(value || '').toLowerCase().normalize('NFD')
  .replace(/\u093c/g, '')
  .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

// True if the words differ by at most one letter.
function close(a, b) {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return [[1, 1], [1, 0], [0, 1]].some(([x, y]) => a.slice(i + x) === b.slice(i + y));
}

const hits = (words, list) => clean(list).split(' ').some(key => words.some(word => close(word, key)));

export function reply(value, services, lastSlug, language) {
  const hi = language === 'hi' || /[\u0900-\u097F]/.test(value);
  const say = (en, hindi) => (hi ? hindi : en);
  const name = service => (hi ? service.hi : service.title);
  const words = clean(value).split(' ');

  if (/\d(?:[\s-]?\d){5,}/.test(value)) {
    return { text: say('Please do not share Aadhaar numbers, OTPs or other personal numbers here. Just tell me which service you need.',
      'कृपया यहाँ आधार नंबर, OTP या कोई निजी संख्या न लिखें। बस बताइए कि आपको कौन सी सेवा चाहिए।') };
  }

  const found = services.filter(service => hits(words, keywords[service.slug]));
  const intent = Object.keys(intents).find(key => hits(words, intents[key]));

  if (found.length > 1) {
    return { text: say('Which one do you want to start with?', 'आप पहले कौन सी सेवा लेना चाहते हैं?'), choices: found.map(s => s.slug) };
  }

  const service = found[0] || (intent && services.find(s => s.slug === lastSlug));
  if (!service) {
    return { text: say('What do you need to get done? Choose a service below.', 'आपको कौन सा काम करना है? नीचे से सेवा चुनें।'), choices: services.map(s => s.slug) };
  }

  const base = {
    slug: service.slug,
    url: service.url,
    followUps: hi ? ['क्या करें', 'दस्तावेज़', 'स्थिति', 'मदद केंद्र', 'फीस'] : ['Steps', 'Documents', 'Status', 'Where to get help', 'Fee'],
  };

  if (intent === 'documents') {
    return { ...base, text: say(`I do not have a verified document list for ${name(service)}. Open the official page, read the current list, and collect those documents before you apply.`,
      `${name(service)} के दस्तावेज़ों की जाँची हुई सूची मेरे पास नहीं है। आधिकारिक पेज पर मौजूदा सूची पढ़ें और आवेदन से पहले वे दस्तावेज़ इकट्ठा करें।`) };
  }
  if (intent === 'status') {
    return { ...base, text: say('Keep your acknowledgement or reference number. Open the official site and use its application status option.',
      'पावती या आवेदन संख्या अपने पास रखें। आधिकारिक साइट खोलकर आवेदन स्थिति वाला विकल्प चुनें।') };
  }
  if (intent === 'fee') {
    return { ...base, text: say('I do not have verified fee or processing time details. Please check them on the official page before paying anyone.',
      'फीस या समय की जाँची हुई जानकारी मेरे पास नहीं है। किसी को पैसे देने से पहले आधिकारिक पेज पर देखें।') };
  }
  if (intent === 'where') {
    const places = {
      'aadhaar-services': say('Use the UIDAI site to find an Aadhaar enrolment or update centre near you.', 'UIDAI की साइट पर अपने पास का आधार नामांकन या अपडेट केंद्र खोजें।'),
      'residence-certificate': say('You can ask for help at an RTPS counter or a Common Service Centre (CSC).', 'आप RTPS काउंटर या कॉमन सर्विस सेंटर (CSC) पर मदद ले सकते हैं।'),
    };
    places['caste-certificate'] = places['income-certificate'] = places['residence-certificate'];
    return { ...base, text: places[service.slug] || say('Check the official page for the right office or help option.', 'सही कार्यालय या सहायता विकल्प के लिए आधिकारिक पेज देखें।') };
  }
  return {
    ...base,
    text: say(`Here is what to do for ${name(service)}:`, `${name(service)} के लिए यह करें:`),
    steps: hi ? service.stepsHi : service.steps,
  };
}
