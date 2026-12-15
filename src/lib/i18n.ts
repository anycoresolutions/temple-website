import type { L, Lang } from "@/content/types";

export type { L, Lang };
export const LANGS: Lang[] = ["hi", "en"];

export function tr(v: L, lang: Lang): string {
  return v[lang] || v.hi || v.en;
}

export function isLang(v: unknown): v is Lang {
  return v === "hi" || v === "en";
}

/** Picks hi or en from an Accept-Language header, in the browser's order of preference. */
export function langFromAcceptLanguage(header: string | null, fallback: Lang): Lang {
  if (!header) return fallback;
  const tags = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.split("=")[1]) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of tags) {
    if (tag.startsWith("hi")) return "hi";
    if (tag.startsWith("en")) return "en";
  }
  return fallback;
}

/** Interface strings. Temple-specific copy lives in src/content/temple.ts. */
export const ui = {
  // Navigation
  navHome: { hi: "मुख्य पृष्ठ", en: "Home" },
  navAbout: { hi: "परिचय", en: "About" },
  navDarshan: { hi: "दर्शन", en: "Darshan" },
  navServices: { hi: "सेवाएँ", en: "Services" },
  navPujaris: { hi: "पुजारी", en: "Pujaris" },
  navGallery: { hi: "चित्र", en: "Gallery" },
  navFestivals: { hi: "उत्सव", en: "Festivals" },
  navDonate: { hi: "दान करें", en: "Donate" },
  navFaq: { hi: "प्रश्न", en: "FAQ" },
  navContact: { hi: "संपर्क", en: "Contact" },
  menu: { hi: "मेनू", en: "Menu" },
  closeMenu: { hi: "मेनू बंद करें", en: "Close menu" },
  skip: { hi: "मुख्य सामग्री पर जाएँ", en: "Skip to content" },
  switchLang: { hi: "Switch to English", en: "हिंदी में देखें" },
  switchLangShort: { hi: "EN", en: "हिं" },
  pauseMotion: { hi: "एनिमेशन रोकें", en: "Pause animation" },
  playMotion: { hi: "एनिमेशन चलाएँ", en: "Play animation" },
  sampleNotice: {
    hi: "यह नमूना सामग्री है। मंदिर की वास्तविक जानकारी जल्द जोड़ी जाएगी।",
    en: "This is sample content. The temple's real details will be added soon.",
  },
  notices: { hi: "सूचनाएँ", en: "Notices" },

  // Hero and home
  bookPuja: { hi: "पूजा बुक करें", en: "Book a puja" },
  watchLive: { hi: "लाइव दर्शन देखें", en: "Watch live darshan" },
  seeTimings: { hi: "दर्शन समय", en: "Darshan timings" },
  homeDeityHead: { hi: "जिनके दर्शन को आते हैं", en: "The deity you come to see" },
  readMore: { hi: "पूरा परिचय पढ़ें", en: "Read the full story" },
  homeServicesHead: { hi: "सेवा, पूजा और संस्कार", en: "Seva, puja and sanskar" },
  allServices: { hi: "सभी सेवाएँ और शुल्क", en: "All services and fees" },
  homePujarisHead: { hi: "आपकी पूजा कौन कराएगा", en: "Who performs your puja" },
  meetPujaris: { hi: "सभी पुजारी", en: "Meet the pujaris" },
  homeGalleryHead: { hi: "मंदिर की झलक", en: "Inside the temple" },
  openGallery: { hi: "पूरी गैलरी", en: "Open the gallery" },
  homeFestivalsHead: { hi: "आने वाले उत्सव", en: "Coming festivals" },
  allFestivals: { hi: "उत्सव कैलेंडर", en: "Festival calendar" },
  homeDonateHead: { hi: "सेवा में सहभागी बनें", en: "Share in the seva" },
  homeFaqHead: { hi: "भक्तों के सामान्य प्रश्न", en: "What devotees ask" },
  allFaqs: { hi: "सभी प्रश्न", en: "All questions" },
  homeVisitHead: { hi: "मंदिर कैसे पहुँचें", en: "Finding the temple" },

  // Darshan status
  statusOpen: { hi: "पट खुले हैं", en: "Darshan open" },
  statusClosed: { hi: "पट बंद हैं", en: "Darshan closed" },
  closesAt: { hi: "बंद होंगे", en: "closes at" },
  opensAt: { hi: "खुलेंगे", en: "opens at" },
  nextAarti: { hi: "अगली आरती", en: "Next aarti" },
  tomorrow: { hi: "कल", en: "tomorrow" },
  todayIst: { hi: "आज, भारतीय समय", en: "Today, India time" },
  checking: { hi: "समय देख रहे हैं", en: "Checking the time" },

  // Darshan page
  darshanTitle: { hi: "दर्शन और आरती समय", en: "Darshan and aarti timings" },
  darshanLead: { hi: "सभी समय भारतीय मानक समय में।", en: "All times are India Standard Time." },
  sessions: { hi: "दर्शन", en: "Darshan" },
  aartis: { hi: "आरती", en: "Aarti" },
  currentSeason: { hi: "अभी लागू", en: "In effect now" },
  liveHead: { hi: "लाइव दर्शन", en: "Live darshan" },
  videosHead: { hi: "हाल के वीडियो", en: "Recent videos" },
  playVideo: { hi: "वीडियो चलाएँ", en: "Play video" },
  liveSlot: {
    hi: "मंदिर का यूट्यूब चैनल जोड़ने पर लाइव प्रसारण यहाँ दिखेगा।",
    en: "The live stream appears here once the temple's YouTube channel is added.",
  },
  videoSlot: { hi: "यूट्यूब वीडियो यहाँ आएगा", en: "A YouTube video goes here" },
  openLive: { hi: "लाइव प्रसारण शुरू करें", en: "Start the live stream" },

  // Services
  servicesTitle: { hi: "सेवाएँ और शुल्क", en: "Services and fees" },
  servicesLead: { hi: "किसी भी सेवा के लिए बुकिंग अनुरोध भेजें; कार्यालय पुष्टि करेगा।", en: "Send a booking request for any service; the office confirms it." },
  onRequest: { hi: "शुल्क पूछें", en: "Fee on request" },
  book: { hi: "बुक करें", en: "Book" },
  modeTemple: { hi: "मंदिर में", en: "At the temple" },
  modeHome: { hi: "घर पर", en: "At home" },
  modeOnline: { hi: "ऑनलाइन", en: "Online" },
  duration: { hi: "अवधि", en: "Duration" },
  fee: { hi: "शुल्क", en: "Fee" },
  service: { hi: "सेवा", en: "Service" },
  where: { hi: "कहाँ", en: "Where" },

  // Pujaris
  pujarisTitle: { hi: "मंदिर के पुजारी", en: "The temple's pujaris" },
  pujarisLead: { hi: "परंपरा से जुड़े आचार्य, जो मंदिर और घर पर पूजा कराते हैं।", en: "Acharyas of the tradition, who perform puja at the temple and at home." },
  specialities: { hi: "विशेषता", en: "Performs" },
  languages: { hi: "भाषाएँ", en: "Languages" },
  yearsOfSeva: { hi: "वर्षों से सेवा", en: "years of seva" },
  requestPujari: { hi: "इनसे पूजा कराएँ", en: "Request this pujari" },

  // About
  aboutTitle: { hi: "देवता और मंदिर", en: "The deity and the mandir" },
  deityHead: { hi: "श्री विग्रह", en: "The vigraha" },
  mandirHead: { hi: "मंदिर का इतिहास", en: "The temple's history" },
  architectureHead: { hi: "स्थापत्य", en: "Architecture" },
  trustHead: { hi: "ट्रस्ट", en: "The trust" },

  // Gallery
  galleryTitle: { hi: "चित्र गैलरी", en: "Photo gallery" },
  galleryLead: { hi: "दर्शन, उत्सव और सेवा के क्षण।", en: "Darshan, festivals and seva." },
  all: { hi: "सभी", en: "All" },
  close: { hi: "बंद करें", en: "Close" },
  previous: { hi: "पिछला", en: "Previous" },
  next: { hi: "अगला", en: "Next" },
  enlarge: { hi: "बड़ा देखें", en: "View larger" },
  photoSlot: { hi: "चित्र", en: "Photo" },

  // Festivals
  festivalsTitle: { hi: "उत्सव कैलेंडर", en: "Festival calendar" },
  festivalsLead: { hi: "तिथियाँ पंचांग के अनुसार; बदलाव की सूचना यहाँ दी जाएगी।", en: "Dates follow the panchang; changes are posted here." },
  noFestivals: { hi: "अभी कोई आगामी उत्सव सूचीबद्ध नहीं है। कार्यालय से पूछें।", en: "No festivals are listed yet. Ask the office for dates." },
  bookFestivalSeva: { hi: "उत्सव सेवा बुक करें", en: "Book a festival seva" },

  // Donate
  donateTitle: { hi: "दान और सेवा सहयोग", en: "Donate to the seva" },
  payUpi: { hi: "UPI से भुगतान करें", en: "Pay with UPI" },
  scanQr: { hi: "किसी भी UPI ऐप से स्कैन करें", en: "Scan with any UPI app" },
  upiId: { hi: "UPI आईडी", en: "UPI ID" },
  copy: { hi: "कॉपी करें", en: "Copy" },
  copied: { hi: "कॉपी हो गया", en: "Copied" },
  bankHead: { hi: "बैंक खाते से", en: "By bank transfer" },
  accountName: { hi: "खाता नाम", en: "Account name" },
  accountNumber: { hi: "खाता संख्या", en: "Account number" },
  ifsc: { hi: "IFSC", en: "IFSC" },
  bankName: { hi: "बैंक", en: "Bank" },
  branch: { hi: "शाखा", en: "Branch" },
  causesHead: { hi: "दान कहाँ लगता है", en: "Where it goes" },
  upiSlot: { hi: "ट्रस्ट की UPI आईडी जोड़ने पर QR कोड यहाँ दिखेगा।", en: "The QR code appears here once the trust's UPI ID is added." },
  bankSlot: { hi: "बैंक विवरण जोड़े जाएँगे।", en: "Bank details will be added." },

  // FAQ
  faqTitle: { hi: "सामान्य प्रश्न", en: "Frequently asked questions" },
  faqMore: { hi: "आपका प्रश्न यहाँ नहीं है?", en: "Question not here?" },
  askUs: { hi: "हमसे पूछें", en: "Ask us" },

  // Contact
  contactTitle: { hi: "संपर्क और बुकिंग", en: "Contact and booking" },
  contactLead: { hi: "फ़ॉर्म भेजें; कार्यालय फ़ोन या व्हाट्सऐप से पुष्टि करेगा।", en: "Send the form; the office confirms by phone or WhatsApp." },
  address: { hi: "पता", en: "Address" },
  phone: { hi: "फ़ोन", en: "Phone" },
  email: { hi: "ईमेल", en: "Email" },
  whatsapp: { hi: "व्हाट्सऐप", en: "WhatsApp" },
  chatWhatsapp: { hi: "व्हाट्सऐप पर लिखें", en: "Message on WhatsApp" },
  phoneSlot: { hi: "फ़ोन नंबर जोड़ा जाएगा", en: "Phone number to be added" },
  mapSlot: { hi: "मंदिर का नक्शा यहाँ आएगा", en: "The temple map goes here" },
  openMaps: { hi: "गूगल मैप्स में खोलें", en: "Open in Google Maps" },
  visitHead: { hi: "दर्शन से पहले", en: "Before you visit" },
  reachHead: { hi: "कैसे पहुँचें", en: "How to reach" },
  follow: { hi: "हमसे जुड़ें", en: "Follow" },

  // Enquiry form
  formTitle: { hi: "बुकिंग अनुरोध", en: "Booking request" },
  fName: { hi: "आपका नाम", en: "Your name" },
  fPhone: { hi: "मोबाइल नंबर", en: "Mobile number" },
  fPhoneHelp: { hi: "इसी नंबर पर व्हाट्सऐप से पुष्टि होगी", en: "We confirm on WhatsApp at this number" },
  fEmail: { hi: "ईमेल (वैकल्पिक)", en: "Email (optional)" },
  fService: { hi: "सेवा", en: "Service" },
  fServiceOther: { hi: "अन्य / सामान्य पूछताछ", en: "Other / general enquiry" },
  fDate: { hi: "पसंदीदा तिथि", en: "Preferred date" },
  fSlot: { hi: "समय", en: "Time of day" },
  slotAny: { hi: "कोई भी", en: "Any time" },
  slotMorning: { hi: "सुबह", en: "Morning" },
  slotAfternoon: { hi: "दोपहर", en: "Afternoon" },
  slotEvening: { hi: "शाम", en: "Evening" },
  fMode: { hi: "कहाँ", en: "Where" },
  fCity: { hi: "घर का पता / शहर", en: "Home address / city" },
  fPeople: { hi: "कितने लोग", en: "How many people" },
  fMessage: { hi: "संदेश", en: "Message" },
  fMessageHelp: { hi: "गोत्र, संकल्प के नाम, या कोई विशेष अनुरोध", en: "Gotra, names for the sankalp, or any special request" },
  submit: { hi: "अनुरोध भेजें", en: "Send request" },
  sending: { hi: "भेज रहे हैं", en: "Sending" },
  sentHead: { hi: "अनुरोध मिल गया", en: "Request received" },
  sentBody: { hi: "कार्यालय जल्द संपर्क करेगा। संदर्भ संख्या:", en: "The office will be in touch soon. Reference:" },
  alsoWhatsapp: { hi: "व्हाट्सऐप पर भी भेजें", en: "Also send on WhatsApp" },
  newRequest: { hi: "नया अनुरोध", en: "New request" },
  errRequired: { hi: "यह भरना ज़रूरी है", en: "This is required" },
  errName: { hi: "कृपया पूरा नाम लिखें", en: "Please enter your full name" },
  errPhone: { hi: "10 अंकों का मोबाइल नंबर लिखें", en: "Enter a 10-digit mobile number" },
  errEmail: { hi: "ईमेल सही नहीं लगता", en: "That email doesn't look right" },
  errDate: { hi: "आज या आगे की तिथि चुनें", en: "Choose today or a later date" },
  errMessage: { hi: "संदेश 1000 अक्षरों से छोटा रखें", en: "Keep the message under 1000 characters" },
  errCity: { hi: "घर पर पूजा के लिए पता लिखें", en: "Enter the address for a home ceremony" },
  errSendFailed: {
    hi: "ईमेल नहीं जा सका। अपना अनुरोध व्हाट्सऐप पर भेजें या कार्यालय को फ़ोन करें।",
    en: "The email didn't go through. Send your request on WhatsApp or call the office.",
  },
  errNotConfigured: {
    hi: "ईमेल अभी चालू नहीं है, इसलिए कुछ नहीं भेजा गया। व्हाट्सऐप पर भेजें।",
    en: "Email isn't set up yet, so nothing was sent. Send it on WhatsApp instead.",
  },
  errRateLimited: { hi: "बहुत सारे अनुरोध। कुछ मिनट बाद फिर भेजें।", en: "Too many requests. Try again in a few minutes." },
  errFix: { hi: "कृपया लाल चिह्नित खाने ठीक करें।", en: "Please fix the highlighted fields." },
  waUnavailable: { hi: "व्हाट्सऐप नंबर अभी जोड़ा नहीं गया है।", en: "The WhatsApp number hasn't been added yet." },

  // Footer
  footerTimings: { hi: "आज के दर्शन", en: "Today's darshan" },
  footerLinks: { hi: "पृष्ठ", en: "Pages" },
  rights: { hi: "सर्वाधिकार सुरक्षित", en: "All rights reserved" },

  // Demo
  demoThemes: { hi: "डिज़ाइन बदलें", en: "Switch design" },
  demoLabel: { hi: "डेमो: डिज़ाइन", en: "Demo: design" },

  // 404
  notFoundHead: { hi: "यह पृष्ठ नहीं मिला", en: "This page isn't here" },
  notFoundBody: { hi: "हो सकता है पता बदल गया हो।", en: "The address may have changed." },
  goHome: { hi: "मुख्य पृष्ठ पर जाएँ", en: "Go to the home page" },
} satisfies Record<string, L>;

export type UiKey = keyof typeof ui;

export function t(key: UiKey, lang: Lang): string {
  return ui[key][lang];
}
