/**
 * SAMPLE CONTENT. Replace everything here with the temple's real details.
 *
 * - Every visible string has `hi` and `en`.
 * - Leave an image `src` empty and the site shows a labelled placeholder slot.
 * - Phone, WhatsApp, UPI and map are intentionally empty in the sample so no
 *   real stranger's number or account is ever shown. Fill them in per temple.
 * - Festival dates are illustrative; confirm each against the temple's panchang.
 */
import type { TempleConfig } from "./types";

export const temple: TempleConfig = {
  sample: true,
  theme: "vrindavan",
  fallbackLang: "hi",

  name: { hi: "श्री इष्टदेव मंदिर", en: "Shri Ishtadev Mandir" },
  shortName: { hi: "इष्टदेव मंदिर", en: "Ishtadev Mandir" },
  tagline: {
    hi: "प्रतिदिन मंगला से शयन तक दर्शन, सेवा और आरती।",
    en: "Daily darshan, seva and aarti, from mangala to shayan.",
  },
  seo: {
    siteUrl: "https://example.org",
    description: {
      hi: "श्री इष्टदेव मंदिर: दर्शन समय, आरती, पूजा सेवाएँ और शुल्क, पुजारी, उत्सव, लाइव दर्शन और बुकिंग।",
      en: "Shri Ishtadev Mandir: darshan timings, aarti, puja services and fees, pujaris, festivals, live darshan and booking.",
    },
    ogImage: { key: "og", alt: { hi: "श्री इष्टदेव मंदिर", en: "Shri Ishtadev Mandir" }, width: 1200, height: 630 },
  },

  deity: {
    name: { hi: "श्री इष्टदेव जी", en: "Shri Ishtadev ji" },
    epithet: { hi: "ठाकुर जी", en: "Thakur ji" },
    intro: {
      hi: "मंदिर के गर्भगृह में विराजमान श्री इष्टदेव जी का विग्रह भक्तों की आस्था का केंद्र है। यहाँ देवता का परिचय, उनका स्वरूप और महिमा लिखी जाएगी।",
      en: "The vigraha of Shri Ishtadev ji in the sanctum is the heart of the temple. This is where the deity's introduction, form and glory will be written.",
    },
    story: [
      {
        hi: "प्राकट्य कथा: विग्रह कैसे और कब प्रकट हुआ, किस संत या परिवार द्वारा सेवा आरंभ हुई, यह विवरण यहाँ आएगा।",
        en: "The appearance story: how and when the vigraha appeared, and which saint or family began the seva, will be told here.",
      },
      {
        hi: "सेवा परंपरा: दिन भर की सेवा, श्रृंगार, भोग और उत्सवों की परंपरा का संक्षिप्त वर्णन।",
        en: "The seva tradition: a short account of the day's seva, shringar, bhog and festival customs.",
      },
    ],
    attributes: [
      { term: { hi: "स्वरूप", en: "Form" }, detail: { hi: "विग्रह का वर्णन यहाँ लिखें", en: "Describe the vigraha here" } },
      { term: { hi: "प्रिय भोग", en: "Favourite bhog" }, detail: { hi: "माखन मिश्री, पेड़ा", en: "Makhan mishri, peda" } },
      { term: { hi: "प्रमुख उत्सव", en: "Main festival" }, detail: { hi: "प्राकट्य उत्सव", en: "Prakatya utsav" } },
      { term: { hi: "सेवा पद्धति", en: "Seva tradition" }, detail: { hi: "संप्रदाय का नाम", en: "Name of the sampradaya" } },
    ],
    image: {
      key: "deity",
      alt: { hi: "श्री इष्टदेव जी का श्रृंगार दर्शन", en: "Shringar darshan of Shri Ishtadev ji" },
      width: 1024,
      height: 1280,
    },
  },

  mandir: {
    intro: {
      hi: "मंदिर का इतिहास, स्थापना और ट्रस्ट का परिचय। स्थापत्य, गर्भगृह, प्रांगण और परिसर की विशेषताएँ यहाँ लिखी जाएँगी।",
      en: "The temple's history, founding and trust. Its architecture, sanctum, courtyard and grounds will be described here.",
    },
    history: [
      { year: "1850", text: { hi: "स्थापना वर्ष और संस्थापक का नाम", en: "Year of founding and the founder's name" } },
      { year: "1920", text: { hi: "जीर्णोद्धार या विस्तार का विवरण", en: "A restoration or extension" } },
      { year: "1985", text: { hi: "ट्रस्ट का गठन", en: "The trust is formed" } },
      { year: "2024", text: { hi: "हाल के सेवा कार्य", en: "Recent seva work" } },
    ],
    architecture: {
      hi: "शिखर, मंडप, जाली और नक्काशी जैसी स्थापत्य विशेषताओं का वर्णन।",
      en: "The shikhara, mandapa, jali screens and carving that define the building.",
    },
    trust: {
      hi: "श्री इष्टदेव मंदिर ट्रस्ट (पंजीकृत)। पंजीकरण संख्या और ट्रस्टियों की जानकारी यहाँ।",
      en: "Shri Ishtadev Mandir Trust (registered). Registration number and trustees go here.",
    },
    image: {
      key: "mandir",
      alt: { hi: "मंदिर का मुख्य द्वार और शिखर", en: "The temple's main gate and shikhara" },
      width: 1536,
      height: 1152,
    },
    wideImage: {
      key: "mandir-wide",
      alt: { hi: "मंदिर परिसर का विस्तृत दृश्य", en: "A wide view of the temple grounds" },
      width: 2016,
      height: 864,
    },
  },

  schedule: {
    note: {
      hi: "उत्सवों और ग्रहण के दिनों में समय बदल सकता है। सूचना पट देखें।",
      en: "Timings change on festival and eclipse days. Check the notices.",
    },
    seasons: [
      {
        id: "summer",
        label: { hi: "ग्रीष्मकाल (मार्च से अक्टूबर)", en: "Summer (March to October)" },
        months: [3, 4, 5, 6, 7, 8, 9, 10],
        sessions: [
          { label: { hi: "प्रातः दर्शन", en: "Morning darshan" }, open: "05:00", close: "12:00" },
          { label: { hi: "सायं दर्शन", en: "Evening darshan" }, open: "17:00", close: "21:30" },
        ],
        aartis: [
          { name: { hi: "मंगला आरती", en: "Mangala aarti" }, time: "05:00" },
          { name: { hi: "श्रृंगार आरती", en: "Shringar aarti" }, time: "07:30" },
          { name: { hi: "राजभोग आरती", en: "Rajbhog aarti" }, time: "11:45" },
          { name: { hi: "संध्या आरती", en: "Sandhya aarti" }, time: "19:00" },
          { name: { hi: "शयन आरती", en: "Shayan aarti" }, time: "21:15" },
        ],
      },
      {
        id: "winter",
        label: { hi: "शीतकाल (नवंबर से फरवरी)", en: "Winter (November to February)" },
        months: [11, 12, 1, 2],
        sessions: [
          { label: { hi: "प्रातः दर्शन", en: "Morning darshan" }, open: "05:30", close: "12:30" },
          { label: { hi: "सायं दर्शन", en: "Evening darshan" }, open: "16:30", close: "20:30" },
        ],
        aartis: [
          { name: { hi: "मंगला आरती", en: "Mangala aarti" }, time: "05:30" },
          { name: { hi: "श्रृंगार आरती", en: "Shringar aarti" }, time: "08:00" },
          { name: { hi: "राजभोग आरती", en: "Rajbhog aarti" }, time: "12:15" },
          { name: { hi: "संध्या आरती", en: "Sandhya aarti" }, time: "18:00" },
          { name: { hi: "शयन आरती", en: "Shayan aarti" }, time: "20:15" },
        ],
      },
    ],
  },

  live: {
    youtubeChannelId: "",
    note: {
      hi: "आरती के समय मंदिर के यूट्यूब चैनल पर सीधा प्रसारण होता है।",
      en: "Aartis are streamed live on the temple's YouTube channel.",
    },
    poster: { key: "live", alt: { hi: "आरती का दृश्य", en: "Aarti in progress" }, width: 1920, height: 1080 },
  },
  videos: [
    { youtubeId: "", title: { hi: "मंगला आरती", en: "Mangala aarti" } },
    { youtubeId: "", title: { hi: "प्राकट्य उत्सव झलकियाँ", en: "Prakatya utsav highlights" } },
    { youtubeId: "", title: { hi: "मंदिर परिचय", en: "A walk through the temple" } },
  ],

  serviceCategories: [
    { id: "seva", name: { hi: "दैनिक सेवा", en: "Daily seva" }, intro: { hi: "ठाकुर जी की नित्य सेवा में भागीदारी।", en: "Take part in the deity's daily seva." } },
    { id: "puja", name: { hi: "विशेष पूजा", en: "Special puja" }, intro: { hi: "संकल्प सहित विधिवत पूजा, मंदिर में।", en: "Full puja with sankalp, at the temple." } },
    { id: "sanskar", name: { hi: "संस्कार", en: "Sanskar" }, intro: { hi: "जीवन के संस्कार, मंदिर में या घर पर।", en: "Life ceremonies, at the temple or at home." } },
    { id: "annadaan", name: { hi: "अन्नदान", en: "Annadaan" }, intro: { hi: "भक्तों और साधुओं के लिए प्रसाद व भोजन।", en: "Prasad and meals for devotees and sadhus." } },
    { id: "online", name: { hi: "ऑनलाइन पूजा", en: "Online puja" }, intro: { hi: "आपके नाम से संकल्प, वीडियो सहित।", en: "Sankalp in your name, with a video." } },
  ],
  servicesNote: {
    hi: "शुल्क में पूजा सामग्री और दक्षिणा शामिल है, जब तक अलग से न लिखा हो। घर पर पूजा के लिए यात्रा व्यय अलग।",
    en: "Fees include samagri and dakshina unless stated. Travel for home ceremonies is extra.",
  },
  services: [
    { id: "archana", category: "seva", name: { hi: "नाम अर्चना", en: "Naam archana" }, description: { hi: "आपके परिवार के नाम से अर्चना और प्रसाद।", en: "Archana in your family's name, with prasad." }, price: 51, duration: { hi: "15 मिनट", en: "15 min" }, modes: ["temple", "online"], featured: true },
    { id: "shringar", category: "seva", name: { hi: "श्रृंगार सेवा", en: "Shringar seva" }, description: { hi: "एक दिन के वस्त्र और पुष्प श्रृंगार की सेवा।", en: "Offer the day's poshak and flower shringar." }, price: 2100, modes: ["temple"], featured: true },
    { id: "bhog", category: "seva", name: { hi: "राजभोग सेवा", en: "Rajbhog seva" }, description: { hi: "दोपहर के राजभोग की सेवा, प्रसाद आपको।", en: "Sponsor the midday rajbhog; the prasad comes to you." }, price: 1100, modes: ["temple"] },
    { id: "abhishek", category: "puja", name: { hi: "अभिषेक", en: "Abhishek" }, description: { hi: "पंचामृत अभिषेक, संकल्प और आरती।", en: "Panchamrit abhishek with sankalp and aarti." }, price: 1100, duration: { hi: "45 मिनट", en: "45 min" }, modes: ["temple", "online"], featured: true },
    { id: "katha", category: "puja", name: { hi: "सत्यनारायण कथा", en: "Satyanarayan katha" }, description: { hi: "कथा, हवन और प्रसाद वितरण।", en: "Katha, havan and prasad." }, price: 5100, duration: { hi: "2 से 3 घंटे", en: "2 to 3 hours" }, modes: ["temple", "home"], featured: true },
    { id: "havan", category: "puja", name: { hi: "हवन", en: "Havan" }, description: { hi: "ग्रह शांति या विशेष संकल्प हेतु हवन।", en: "Havan for graha shanti or a special sankalp." }, price: 3100, priceNote: { hi: "से आरंभ", en: "onwards" }, modes: ["temple", "home"] },
    { id: "namkaran", category: "sanskar", name: { hi: "नामकरण संस्कार", en: "Namkaran" }, description: { hi: "शिशु का नामकरण, पूजा सहित।", en: "Naming ceremony for a newborn, with puja." }, price: 2100, modes: ["temple", "home"] },
    { id: "mundan", category: "sanskar", name: { hi: "मुंडन संस्कार", en: "Mundan" }, description: { hi: "मुंडन संस्कार और आशीर्वाद।", en: "First haircut ceremony and blessings." }, price: 2100, modes: ["temple"] },
    { id: "griha", category: "sanskar", name: { hi: "गृह प्रवेश", en: "Griha pravesh" }, description: { hi: "वास्तु पूजा, हवन और गृह प्रवेश।", en: "Vastu puja, havan and house-warming." }, price: 11000, priceNote: { hi: "से आरंभ", en: "onwards" }, modes: ["home"], featured: true },
    { id: "vivah", category: "sanskar", name: { hi: "विवाह संस्कार", en: "Vivah" }, description: { hi: "वैदिक विधि से विवाह। तिथि और विधि पर बात करें।", en: "Vedic wedding. Talk to us about date and rites." }, price: null, modes: ["temple", "home"] },
    { id: "bhandara", category: "annadaan", name: { hi: "भंडारा", en: "Bhandara" }, description: { hi: "एक समय का भोजन प्रसाद, 100 भक्तों के लिए।", en: "One meal of prasad for 100 devotees." }, price: 11000, modes: ["temple"], featured: true },
    { id: "gau", category: "annadaan", name: { hi: "गौ सेवा", en: "Gau seva" }, description: { hi: "गौशाला में एक दिन का चारा।", en: "A day's fodder at the gaushala." }, price: 501, modes: ["temple", "online"] },
    { id: "eseva", category: "online", name: { hi: "ई-संकल्प पूजा", en: "E-sankalp puja" }, description: { hi: "आपके नाम से पूजा, व्हाट्सऐप पर वीडियो।", en: "Puja in your name, video sent on WhatsApp." }, price: 1100, modes: ["online"] },
  ],

  pujaris: [
    {
      id: "p1",
      name: { hi: "पं. नाम उपनाम", en: "Pt. Name Surname" },
      role: { hi: "मुख्य पुजारी", en: "Head pujari" },
      specialities: [{ hi: "अभिषेक", en: "Abhishek" }, { hi: "श्रृंगार सेवा", en: "Shringar seva" }],
      languages: { hi: "हिंदी, संस्कृत", en: "Hindi, Sanskrit" },
      bio: { hi: "परिवार की कितनी पीढ़ियों से सेवा, शिक्षा और परंपरा का परिचय।", en: "How many generations of seva, their training and tradition." },
      photo: { key: "pujari-1", alt: { hi: "मुख्य पुजारी का चित्र", en: "Portrait of the head pujari" }, width: 1024, height: 1280 },
    },
    {
      id: "p2",
      name: { hi: "पं. नाम उपनाम", en: "Pt. Name Surname" },
      role: { hi: "कर्मकांड आचार्य", en: "Karmakand acharya" },
      specialities: [{ hi: "विवाह", en: "Vivah" }, { hi: "गृह प्रवेश", en: "Griha pravesh" }, { hi: "हवन", en: "Havan" }],
      languages: { hi: "हिंदी, संस्कृत, अंग्रेज़ी", en: "Hindi, Sanskrit, English" },
      bio: { hi: "संस्कार और कर्मकांड में अनुभव, अध्ययन का स्थान।", en: "Experience in sanskar and karmakand, and where they studied." },
      photo: { key: "pujari-2", alt: { hi: "आचार्य का चित्र", en: "Portrait of the acharya" }, width: 1024, height: 1280 },
    },
    {
      id: "p3",
      name: { hi: "पं. नाम उपनाम", en: "Pt. Name Surname" },
      role: { hi: "कथा वाचक", en: "Katha vachak" },
      specialities: [{ hi: "सत्यनारायण कथा", en: "Satyanarayan katha" }, { hi: "भागवत", en: "Bhagavat" }],
      languages: { hi: "हिंदी, ब्रज", en: "Hindi, Braj" },
      bio: { hi: "कथा और प्रवचन की परंपरा का परिचय।", en: "Their tradition of katha and pravachan." },
      photo: { key: "pujari-3", alt: { hi: "कथा वाचक का चित्र", en: "Portrait of the katha vachak" }, width: 1024, height: 1280 },
    },
  ],

  galleryCategories: [
    { id: "darshan", name: { hi: "दर्शन", en: "Darshan" } },
    { id: "mandir", name: { hi: "मंदिर", en: "Mandir" } },
    { id: "utsav", name: { hi: "उत्सव", en: "Festivals" } },
    { id: "seva", name: { hi: "सेवा", en: "Seva" } },
  ],
  gallery: [
    { id: "g1", category: "darshan", caption: { hi: "मंगला दर्शन", en: "Mangala darshan" }, image: { key: "gallery-1", alt: { hi: "मंगला दर्शन", en: "Mangala darshan" }, width: 960, height: 1280 } },
    { id: "g2", category: "mandir", caption: { hi: "मुख्य शिखर", en: "The main shikhara" }, image: { key: "gallery-2", alt: { hi: "मंदिर का शिखर", en: "Temple shikhara" }, width: 1536, height: 1152 } },
    { id: "g3", category: "utsav", caption: { hi: "फूल बंगला", en: "Phool bangla" }, image: { key: "gallery-3", alt: { hi: "फूल बंगला श्रृंगार", en: "Phool bangla decoration" }, width: 1536, height: 1152 } },
    { id: "g4", category: "seva", caption: { hi: "भंडारा प्रसाद", en: "Bhandara prasad" }, image: { key: "gallery-4", alt: { hi: "भंडारे में प्रसाद वितरण", en: "Prasad served at a bhandara" }, width: 1536, height: 1152 } },
    { id: "g5", category: "darshan", caption: { hi: "श्रृंगार दर्शन", en: "Shringar darshan" }, image: { key: "gallery-5", alt: { hi: "श्रृंगार दर्शन", en: "Shringar darshan" }, width: 960, height: 1280 } },
    { id: "g6", category: "mandir", caption: { hi: "प्रांगण", en: "The courtyard" }, image: { key: "gallery-6", alt: { hi: "मंदिर प्रांगण", en: "Temple courtyard" }, width: 1536, height: 1152 } },
    { id: "g7", category: "utsav", caption: { hi: "दीपोत्सव", en: "Deepotsav" }, image: { key: "gallery-7", alt: { hi: "दीपोत्सव पर दीप", en: "Lamps at Deepotsav" }, width: 1536, height: 1152 } },
    { id: "g8", category: "seva", caption: { hi: "गौशाला", en: "The gaushala" }, image: { key: "gallery-8", alt: { hi: "मंदिर की गौशाला", en: "The temple gaushala" }, width: 1536, height: 1152 } },
  ],

  festivals: [
    { id: "f1", name: { hi: "मकर संक्रांति", en: "Makar Sankranti" }, date: "2027-01-14", description: { hi: "तिल-गुड़ भोग और विशेष श्रृंगार।", en: "Til-gud bhog and a special shringar." } },
    { id: "f2", name: { hi: "वसंत पंचमी", en: "Vasant Panchami" }, date: "2027-02-11", description: { hi: "पीत वस्त्र श्रृंगार और गुलाल सेवा का आरंभ।", en: "Yellow poshak, and the season's first gulal." } },
    { id: "f3", name: { hi: "होली उत्सव", en: "Holi utsav" }, date: "2027-03-21", endDate: "2027-03-22", description: { hi: "फूलों की होली और रंग सेवा।", en: "Phoolon ki Holi and the colour seva." } },
    { id: "f4", name: { hi: "प्राकट्य उत्सव", en: "Prakatya utsav" }, date: "2027-04-20", description: { hi: "विग्रह का प्राकट्य दिवस, दिन भर विशेष दर्शन।", en: "The vigraha's appearance day, with darshan all day." } },
    { id: "f5", name: { hi: "जन्माष्टमी", en: "Janmashtami" }, date: "2027-08-25", description: { hi: "मध्यरात्रि अभिषेक और नंदोत्सव।", en: "Midnight abhishek, then Nandotsav." } },
    { id: "f6", name: { hi: "दीपावली और अन्नकूट", en: "Diwali and Annakut" }, date: "2027-10-29", endDate: "2027-10-30", description: { hi: "दीपोत्सव और छप्पन भोग।", en: "Deepotsav and chhappan bhog." } },
  ],

  announcements: [
    { id: "a1", text: { hi: "नमूना सूचना: ग्रहण के दिन मंदिर के पट बंद रहेंगे।", en: "Sample notice: the temple stays closed during the eclipse." }, href: "/darshan" },
    { id: "a2", text: { hi: "प्राकट्य उत्सव की सेवा बुकिंग आरंभ।", en: "Prakatya utsav seva bookings are open." }, href: "/contact?service=shringar" },
  ],

  donation: {
    intro: {
      hi: "आपका दान ठाकुर जी की सेवा, भंडारे, गौशाला और मंदिर के रखरखाव में लगता है।",
      en: "Your offering funds the deity's seva, the bhandara, the gaushala and the temple's upkeep.",
    },
    upiId: "",
    payeeName: "Shri Ishtadev Mandir Trust",
    bank: null,
    causes: [
      { name: { hi: "नित्य सेवा", en: "Daily seva" }, text: { hi: "भोग, श्रृंगार और पुष्प", en: "Bhog, shringar and flowers" } },
      { name: { hi: "अन्नक्षेत्र", en: "Annakshetra" }, text: { hi: "भक्तों के लिए प्रतिदिन प्रसाद", en: "Daily prasad for devotees" } },
      { name: { hi: "गौशाला", en: "Gaushala" }, text: { hi: "गायों का चारा और देखभाल", en: "Fodder and care for the cows" } },
      { name: { hi: "जीर्णोद्धार", en: "Restoration" }, text: { hi: "भवन और नक्काशी का संरक्षण", en: "Conserving the building and carving" } },
    ],
    taxNote: {
      hi: "80G रसीद के लिए भुगतान के बाद नाम, पता और PAN व्हाट्सऐप या ईमेल करें।",
      en: "For an 80G receipt, send your name, address and PAN on WhatsApp or email after paying.",
    },
  },

  contact: {
    address: {
      hi: "मंदिर मार्ग, आपका नगर, ज़िला, राज्य 000000",
      en: "Mandir Marg, Your Town, District, State 000000",
    },
    phones: [{ label: { hi: "मंदिर कार्यालय", en: "Temple office" }, number: "" }],
    whatsapp: "",
    emails: [{ label: { hi: "पूछताछ", en: "Enquiries" }, email: "seva@example.org" }],
    officeHours: { hi: "कार्यालय: प्रतिदिन सुबह 9 से शाम 6 बजे", en: "Office: daily, 9 am to 6 pm" },
    mapQuery: "",
    social: {},
  },

  visit: {
    howToReach: [
      { mode: { hi: "सड़क", en: "By road" }, text: { hi: "निकटतम बस अड्डा और दूरी", en: "Nearest bus stand and distance" } },
      { mode: { hi: "रेल", en: "By rail" }, text: { hi: "निकटतम रेलवे स्टेशन और दूरी", en: "Nearest railway station and distance" } },
      { mode: { hi: "हवाई", en: "By air" }, text: { hi: "निकटतम हवाई अड्डा और दूरी", en: "Nearest airport and distance" } },
    ],
    guidelines: [
      { hi: "गर्भगृह के सामने फ़ोटो और वीडियो वर्जित है।", en: "No photos or video in front of the sanctum." },
      { hi: "शालीन वस्त्र पहनें; जूते निर्धारित स्थान पर रखें।", en: "Dress modestly; leave footwear at the stand." },
      { hi: "बुज़ुर्गों और दिव्यांगों के लिए अलग कतार है।", en: "There is a separate queue for elders and the differently abled." },
      { hi: "प्रसाद केवल मंदिर काउंटर से लें।", en: "Take prasad only from the temple counter." },
    ],
  },

  faqs: [
    { q: { hi: "दर्शन का समय क्या है?", en: "What are the darshan timings?" }, a: { hi: "ग्रीष्म और शीतकाल में समय अलग होता है। पूरा समय दर्शन पृष्ठ पर देखें।", en: "Timings differ in summer and winter. The darshan page lists them in full." } },
    { q: { hi: "पूजा की बुकिंग कैसे करें?", en: "How do I book a puja?" }, a: { hi: "संपर्क पृष्ठ पर फ़ॉर्म भरें। कार्यालय फ़ोन या व्हाट्सऐप से पुष्टि करेगा।", en: "Fill in the form on the contact page. The office confirms by phone or WhatsApp." } },
    { q: { hi: "क्या पुजारी घर पर पूजा के लिए आते हैं?", en: "Do pujaris come home for a puja?" }, a: { hi: "हाँ, कथा, हवन, गृह प्रवेश और संस्कारों के लिए। यात्रा व्यय अलग से।", en: "Yes, for katha, havan, griha pravesh and sanskars. Travel is charged separately." } },
    { q: { hi: "क्या ऑनलाइन पूजा का वीडियो मिलता है?", en: "Do I get a video of an online puja?" }, a: { hi: "हाँ, संकल्प सहित पूजा का वीडियो व्हाट्सऐप पर भेजा जाता है।", en: "Yes, a video of the puja with your sankalp is sent on WhatsApp." } },
    { q: { hi: "क्या दान पर 80G रसीद मिलती है?", en: "Is there an 80G receipt for donations?" }, a: { hi: "हाँ। भुगतान के बाद नाम, पता और PAN भेजें।", en: "Yes. Send your name, address and PAN after paying." } },
    { q: { hi: "क्या मंदिर में फ़ोटो ले सकते हैं?", en: "Can I take photos in the temple?" }, a: { hi: "प्रांगण में अनुमति है, गर्भगृह के सामने नहीं।", en: "In the courtyard, yes; in front of the sanctum, no." } },
  ],
};
