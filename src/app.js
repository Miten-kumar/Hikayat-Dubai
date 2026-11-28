const IMG_0 = 'assets/images/transparent-placeholder.svg';
const IMG_1 = 'assets/images/landscape-placeholder.svg';
const IMG_2 = 'assets/images/city-placeholder.svg';
const IMG_3 = 'assets/images/dubai-night.webp';
const IMG_4 = 'assets/images/innovation-workspace.webp';
const IMG_5 = 'assets/images/future-government.webp';
const IMG_MUSEUM = 'assets/images/museum.webp';
const IMG_CREEK = 'assets/images/dubai-creek.webp';
const IMG_FRAMEC = 'assets/images/dubai-frame.webp';
document
  .querySelector('.future-top')
  .append(document.getElementById('vision-image-credit'));

document.documentElement.classList.add('js');
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const photo = (filename, width = 1500) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;
const link = (filename) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename).replace(/%20/g, '_')}`;
const sources = [
  {
    file: 'Al-Ras skyline (3049626370).jpg',
    credit: 'Al-Ras skyline · contextual photo',
    fallback: 'assets/images/al-ras-placeholder.svg',
  },
  {
    file: 'Burj Dubai Morning of 13 May 2008 (2490026828).jpg',
    credit: 'Burj Dubai construction · stepnout · 2008',
    fallback: IMG_0,
  },
  {
    file: 'Dubai skyscrapers at night 2011.jpg',
    credit: 'Dubai skyscrapers · 2011 · CC0',
    fallback: IMG_0,
  },
  {
    file: 'Dubai Skyline from Dubai Metro.jpg',
    credit: 'Skyline from Dubai Metro · Leo Rodman · 2015',
    fallback: IMG_0,
  },
  {
    file: "FALCON'S EYE VIEW (DUBAI AT NIGHT).jpg",
    credit: 'Dubai aerial night view · SSALVADOR23 · 2024',
    fallback: IMG_0,
  },
  {
    file: 'Museum of the Future inside-Dubai UAE-Andres Larin.jpg',
    credit: 'Museum of the Future interior · Saaremees',
    fallback: IMG_0,
  },
  {
    file: 'Global Village Shot On iPhone.jpg',
    credit: 'Global Village photograph · Iarjunphotography',
    fallback: IMG_1,
  },
  {
    file: 'Dubai Run.jpg',
    credit: 'Dubai Run · Ahmed Al Habesh',
    fallback: IMG_2,
  },
  {
    file: 'Museum of The Future.jpg',
    credit: 'Museum of the Future · Jhaezeey',
    fallback: IMG_0,
  },
  {
    file: 'Museum of the Future DNA Library-Dubai UAE-Andres Larin.jpg',
    credit: 'Museum of the Future DNA Library · Saaremees',
    fallback: IMG_0,
  },
  {
    file: 'Sheikh Zayed Road by Vincent Eisfeld.jpg',
    credit: 'Sheikh Zayed Road · Vincent Eisfeld',
    fallback: 'assets/images/sheikh-zayed-road-placeholder.svg',
  },
  {
    file: 'Dubai Desert Dunes.jpg',
    credit: 'Dubai dunes · Kamyana',
    fallback: 'assets/images/desert-placeholder.svg',
  },
  {
    file: 'The Falcon - The National Bird of the UAE.jpg',
    credit: 'Falcon · UAE in Lens contributor',
    fallback: IMG_0,
  },
  {
    file: 'ARABIAN HORSE IN DUBAI SAFARI.jpg',
    credit: 'Arabian horse in Dubai · Sharon Vishakham',
    fallback: IMG_1,
  },
  {
    file: 'DUBAI DESERT.jpg',
    credit: 'Dubai desert at evening · Sharon Vishakham',
    fallback: IMG_2,
  },
];
const imgSrc = (idx, width = 1200) =>
  sources[idx].local || photo(sources[idx].file, width);
function setImage(el, src, fallback, alt) {
  el.alt = alt;
  el.dataset.fallback = fallback;
  el.onerror = () => {
    el.onerror = null;
    el.src = fallback;
  };
  el.src = src;
}
const content = {
  en: {
    disclosure:
      'Independent design concept — not affiliated with or endorsed by the Office of H.H. Sheikh Hamdan.',
    nav_home: 'Home',
    nav_journey: 'Journey',
    nav_initiatives: 'Initiatives',
    nav_vision: 'UAE 2071',
    nav_beyond: 'Beyond Leadership',
    nav_sources: 'Sources',
    official: 'Official website',
    highness: 'HIS HIGHNESS',
    hamdan: 'Sheikh Hamdan',
    fullName: 'bin Mohammed bin Rashid Al Maktoum',
    crownPrince: 'Crown Prince of Dubai',
    otherRole:
      'Deputy Prime Minister and Minister of Defence of the UAE · Chairman of The Executive Council of Dubai',
    tagline:
      'A visionary leader shaping a more innovative, sustainable and happier Dubai.',
    watchStory: 'Watch Story',
    heroNote: 'Concept illustration — not an official portrait',
    discover: 'Discover His Journey',
    futureCta: 'Explore the future',
    artworkNotice: 'Photo supplied for concept review · rights unverified.',
    theme1: 'Leadership',
    theme1sub: 'Public Service & Governance',
    theme2: 'Innovation & AI',
    theme2sub: 'Building a Smarter Dubai',
    theme3: 'Sustainability',
    theme3sub: 'A Greener, Resilient City',
    theme4: 'People & Community',
    theme4sub: 'A Stronger, United Dubai',
    theme5: 'UAE Centennial 2071',
    theme5sub: 'A Future-Ready Nation',
    j_kicker: 'A STORY IN MOTION',
    j_title: 'A journey of purpose.',
    j_intro:
      'From the Creek to the skyline to 2071 — public milestones of His Highness, set against the transformation of Dubai.',
    journeyHint: 'Choose a year or let the story unfold',
    tn_kicker: 'THEN & NOW',
    tn_title: 'From the Creek to the skyline.',
    tn_text:
      "Drag the handle to compare Dubai's heritage waterfront with the city today.",
    tn_then: 'Then',
    tn_now: 'Now',
    tn_cap:
      'Then: concept visualisation of old Dubai Creek. Now: Burj Khalifa and Downtown Dubai, contextual photograph.',
    sourceLink: 'View official source ↗',
    i_kicker: 'IDEAS INTO IMPACT',
    i_title: 'Shaping what comes next.',
    i_intro:
      'Three of the initiatives that bring technology, creativity and wellbeing into public life.',
    v_kicker: 'BEYOND THE HORIZON',
    v_title: 'A future worthy of',
    v_generations: 'generations.',
    v_intro:
      'UAE Centennial 2071 is the national long-term roadmap launched by Sheikh Mohammed bin Rashid Al Maktoum. It is not a personal initiative of Sheikh Hamdan.',
    v_cta: 'Read the official UAE plan',
    b_kicker: 'BEYOND THE TITLE',
    b_title: 'The spirit of Fazza.',
    b_intro:
      "An editorial exploration of the heritage, artistic interests and outdoor pursuits associated with Dubai's Crown Prince.",
    b_label: 'CULTURE & CHARACTER',
    b_source: 'Explore public sources ↗',
    s_kicker: 'SOURCES & TRANSPARENCY',
    s_title: 'Sources & credits.',
    s_intro:
      'An independent design proposal. Public facts link to official sources. All images are shown for private review only.',
    s_policy_title: 'Image policy',
    s_policy:
      'The hero portrait and the equestrian and photography-award scenes are AI-generated concept illustrations, not photographs of His Highness. The falconry and Dubai Run photographs come from his official public channels. All would be replaced by official photography supplied by his Office before any public release. City and future scenes are illustrative.',
    s_photos: 'Sources & image notes',
    footer:
      'Hikayat Dubai · Independent design exploration · Not an official website.',
    backtop: 'Back to top ↑',
    searchTitle: 'Discover the story.',
    view: 'Explore initiative',
    pause: 'Pause',
    play: 'Play',
    imageContext: 'Contextual photograph; not the milestone event',
    futureIllustration: 'Conceptual future visualization; not a photograph',
    pending: 'PENDING VERIFICATION',
    verified: 'PUBLIC MILESTONE',
    horizon: 'NATIONAL FUTURE VISION',
  },
  ar: {
    disclosure:
      'تصور تصميمي مستقل — غير تابع أو معتمد من مكتب سمو الشيخ حمدان.',
    nav_home: 'الرئيسية',
    nav_journey: 'المسيرة',
    nav_initiatives: 'المبادرات',
    nav_vision: 'الإمارات 2071',
    nav_beyond: 'ما وراء القيادة',
    nav_sources: 'المصادر',
    official: 'الموقع الرسمي',
    highness: 'سمو الشيخ',
    hamdan: 'حمدان',
    fullName: 'بن محمد بن راشد آل مكتوم',
    crownPrince: 'ولي عهد دبي',
    otherRole:
      'نائب رئيس مجلس الوزراء وزير الدفاع · رئيس المجلس التنفيذي لإمارة دبي',
    tagline: 'قائد صاحب رؤية يرسم ملامح دبي أكثر ابتكاراً واستدامة وسعادة.',
    watchStory: 'شاهد القصة',
    heroNote: 'رسم تصوري — ليس صورة رسمية',
    discover: 'اكتشف مسيرته',
    futureCta: 'اكتشف المستقبل',
    artworkNotice: 'رسم تصوري، وليس صورة رسمية.',
    theme1: 'القيادة',
    theme1sub: 'الخدمة العامة والحوكمة',
    theme2: 'الابتكار والذكاء الاصطناعي',
    theme2sub: 'نحو دبي أكثر ذكاءً',
    theme3: 'الاستدامة',
    theme3sub: 'مدينة أكثر خضرة ومرونة',
    theme4: 'الإنسان والمجتمع',
    theme4sub: 'دبي أقوى وأكثر تماسكاً',
    theme5: 'مئوية الإمارات 2071',
    theme5sub: 'وطن جاهز للمستقبل',
    j_kicker: 'قصة متحركة',
    j_title: 'مسيرة ذات رسالة.',
    j_intro:
      'من الخور إلى ناطحات السحاب وصولاً إلى 2071 — محطات عامة في مسيرة سموّه على خلفية تحوّل دبي.',
    journeyHint: 'اختر سنة أو دع القصة تتقدم',
    tn_kicker: 'الأمس واليوم',
    tn_title: 'من الخور إلى ناطحات السحاب.',
    tn_text: 'اسحب المؤشر للمقارنة بين واجهة دبي التراثية والمدينة اليوم.',
    tn_then: 'الأمس',
    tn_now: 'اليوم',
    tn_cap:
      'الأمس: تصور فني لخور دبي القديم. اليوم: برج خليفة ووسط دبي، صورة سياقية.',
    sourceLink: 'الاطلاع على المصدر الرسمي ↗',
    i_kicker: 'أفكار تصنع الأثر',
    i_title: 'صناعة ما هو قادم.',
    i_intro: 'مبادرات متميزة تجمع بين التكنولوجيا والإبداع والرفاه المجتمعي.',
    v_kicker: 'ما وراء الأفق',
    v_title: 'مستقبل يليق',
    v_generations: 'بالأجيال.',
    v_intro:
      'مئوية الإمارات 2071 خطة وطنية طويلة الأمد أطلقها الشيخ محمد بن راشد آل مكتوم، وليست مبادرة شخصية للشيخ حمدان.',
    v_cta: 'اقرأ الخطة الرسمية',
    b_kicker: 'ما وراء اللقب',
    b_title: 'روح فزّاع.',
    b_intro:
      'رحلة تحريرية في التراث والفنون والهوايات الخارجية المرتبطة بولي عهد دبي.',
    b_label: 'الثقافة والشخصية',
    b_source: 'استكشف المصادر العامة ↗',
    s_kicker: 'المصادر والشفافية',
    s_title: 'المصادر والاعتمادات.',
    s_intro:
      'مقترح تصميمي مستقل. ترتبط المعلومات العامة بمصادرها الرسمية. جميع الصور معروضة للمراجعة الخاصة فقط.',
    s_policy_title: 'سياسة الصور',
    s_policy:
      'صورة الواجهة ومشهدا الفروسية وجائزة التصوير رسوم تصورية مولّدة بالذكاء الاصطناعي، وليست صوراً لسموّه. أما صورتا الصقارة وفعالية دبي للجري فمصدرهما قنواته الرسمية العامة. وتُستبدل جميعها بالصور الرسمية التي يوفّرها مكتب سموّه قبل أي نشر عام. مشاهد المدينة والمستقبل توضيحية.',
    s_photos: 'سجل الصور والمصادر',
    footer: 'حكاية دبي · تصور تصميمي مستقل · ليس موقعاً رسمياً.',
    backtop: 'العودة للأعلى ↑',
    searchTitle: 'اكتشف القصة.',
    view: 'استكشف المبادرة',
    pause: 'إيقاف',
    play: 'تشغيل',
    imageContext: 'صورة سياقية وليست صورة الحدث',
    futureIllustration: 'رسم تصوري للمستقبل وليس صورة فوتوغرافية',
    pending: 'بانتظار التحقق',
    verified: 'محطة عامة',
    horizon: 'رؤية وطنية للمستقبل',
  },
};

// User-provided photos and licensed-background candidates used only for this independent concept.
// These sources are contextual. Photos of Sheikh Hamdan require independent rights clearance before public release.
const localImages = {
  2: IMG_3,
  4: IMG_3,
  5: IMG_4, // 2024 One Million Prompters: conceptual AI workspace
  6: 'assets/images/photography-initiative.webp', // 2011 HIPA: user-supplied wildlife photographic study, NOT a HIPA entry
  7: 'assets/images/fitness-initiative.webp', // 2017 Dubai Fitness Challenge: runners, not an image of the launch
  8: IMG_5, // 2071: architectural vision
  9: IMG_0, // future education: conceptual visualization
  10: IMG_0, // knowledge economy: architecture
  11: IMG_3, // happy society: public participation, only visible when selected
  12: 'assets/images/falconry.webp', // beyond leadership: separate falcon photograph
  13: 'assets/images/equestrian.webp',
  14: 'assets/images/endurance.webp',
};
Object.entries(localImages).forEach(([i, path]) => {
  sources[Number(i)].local = path;
  sources[Number(i)].fallback = path;
});
// FAZZA V9.6 — curated locally embedded assets; illustrative imagery must not be mistaken for documentary photos.
const v95TimelineVisuals = {
  2008: {
    src: 'assets/images/timeline-2008.webp',
    caption: {
      en: 'Dubai construction-era concept — not the 2008 appointment ceremony',
      ar: 'تصور فني لمرحلة البناء في دبي — ليست صورة لحفل التعيين عام 2008',
    },
  },
  2011: {
    src: sources[2].local || sources[2].fallback,
    caption: {
      en: 'Contextual Dubai skyline photograph — not the HIPA launch ceremony',
      ar: 'صورة سياقية لأفق دبي — ليست من حفل إطلاق الجائزة',
    },
  },
  2015: {
    src: IMG_0,
    caption: {
      en: 'Dubai Frame and skyline · contextual photograph, not dated 2015',
      ar: 'إطار دبي وأفق المدينة · صورة سياقية غير مؤرخة بعام 2015',
    },
  },
  2024: {
    src: 'assets/images/timeline-2024.webp',
    caption: {
      en: 'Dubai Frame at sunset · contextual photograph',
      ar: 'إطار دبي عند الغروب · صورة سياقية',
    },
  },
  2071: {
    src: 'assets/images/timeline-2071.webp',
    caption: {
      en: 'Imagined UAE 2071 future city — not an announced development plan',
      ar: 'تصور فني لمستقبل الإمارات 2071 — ليس خطة تطوير معلنة',
    },
  },
};
const v95VisionVisuals = [
  {
    src: IMG_5,
    en: 'Independent concept: future-focused civic leadership and public services',
    ar: 'تصور مستقل لمرافق حكومية وخدمات عامة مستقبلية',
  },
  {
    src: 'assets/images/future-education.webp',
    en: 'Independent concept: future-ready university and research learning spaces',
    ar: 'تصور مستقل لجامعة ومرافق تعليمية وبحثية مستقبلية',
  },
  {
    src: IMG_4,
    en: 'Independent concept: Dubai innovation, business and knowledge economy',
    ar: 'تصور مستقل لاقتصاد دبي المعرفي والابتكار والأعمال',
  },
  {
    src: 'assets/images/future-community.webp',
    en: 'Independent concept: connected families and community waterfront',
    ar: 'تصور مستقل لمجتمع مترابط ومساحات عامة على الواجهة البحرية',
  },
];
const years = [
  {
    year: 2008,
    status: 'verified',
    image: 1,
    photoLabel: {
      en: 'Dubai skyline under construction · photographed May 2008',
      ar: 'أفق دبي أثناء التشييد · مايو 2008',
    },
    en: {
      title: 'Appointed Crown Prince of Dubai',
      text: 'The appointment of His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum as Crown Prince of Dubai on 1 February 2008 marked a new chapter in Dubai’s public leadership, while the city’s iconic skyline was still rapidly rising.',
    },
    ar: {
      title: 'تعيينه ولياً لعهد دبي',
      text: 'شكّل تعيين الشيخ حمدان ولياً لعهد دبي محطة بارزة، بالتزامن مع التحول السريع لأفق المدينة.',
    },
    source: 'https://hamdan.ae/en',
  },
  {
    year: 2011,
    status: 'verified',
    image: 2,
    photoLabel: {
      en: 'Dubai skyline · contemporary contextual photograph, not an archival image',
      ar: 'صورة سياقية معاصرة لأفق دبي وليست صورة أرشيفية',
    },
    en: {
      title: 'Photography as a global language',
      text: 'The Hamdan bin Mohammed bin Rashid Al Maktoum International Photography Award (HIPA) was launched in 2011 to celebrate creative expression.',
    },
    ar: {
      title: 'التصوير لغة عالمية',
      text: 'أُطلقت جائزة حمدان بن محمد بن راشد آل مكتوم الدولية للتصوير الضوئي في عام 2011 للاحتفاء بالإبداع.',
    },
    source: 'https://www.hipa.ae/',
  },
  {
    year: 2015,
    status: 'verified',
    image: 3,
    photoLabel: {
      en: 'Sheikh Zayed Road cityscape · photographed in 2015',
      ar: 'شارع الشيخ زايد · صورة من عام 2015',
    },
    en: {
      title: 'A new era of innovation',
      text: 'Technology and public innovation gained new prominence, alongside initiatives such as the UAE AI & Robotics Award for Good.',
    },
    ar: {
      title: 'عصر جديد للابتكار',
      text: 'ازدادت أهمية الابتكار والتكنولوجيا مع مبادرات مثل جائزة الإمارات للذكاء الاصطناعي والروبوت لخدمة الإنسان.',
    },
    source: 'https://www.worldgovernmentsummit.org/',
  },
  {
    year: 2024,
    status: 'verified',
    image: 4,
    photoLabel: {
      en: 'Dubai Run streetscape · date not verified for this timeline',
      ar: 'مشهد من فعالية دبي للجري · التاريخ غير مؤكد في هذا التسلسل',
    },
    en: {
      title: 'New national responsibilities',
      text: 'Sheikh Hamdan was appointed UAE Deputy Prime Minister and Minister of Defence in July 2024. The One Million Prompters initiative was also announced that year.',
    },
    ar: {
      title: 'مسؤوليات وطنية جديدة',
      text: 'عُيّن الشيخ حمدان نائباً لرئيس مجلس الوزراء ووزيراً للدفاع في يوليو 2024، وأُعلنت مبادرة مليون مبرمج أوامر في العام نفسه.',
    },
    source:
      'https://uaecabinet.ae/en/fetch-cab-members/his-highness-sheikh-hamdan-bin-mohammed-bin-rashid-al-maktoum',
  },
  {
    year: 2071,
    status: 'horizon',
    image: null,
    photoLabel: {
      en: 'Concept visualization of the future — not a historical photograph',
      ar: 'تصور فني للمستقبل — وليس صورة أرشيفية',
    },
    en: {
      title: 'A national horizon',
      text: 'UAE Centennial 2071 is a long-range national roadmap launched in 2017 by Sheikh Mohammed bin Rashid Al Maktoum, focusing on government, education, economy and society.',
    },
    ar: {
      title: 'أفق وطني مستقبلي',
      text: 'مئوية الإمارات 2071 خطة وطنية طويلة الأمد أطلقها الشيخ محمد بن راشد آل مكتوم في 2017، وترتكز على الحكومة والتعليم والاقتصاد والمجتمع.',
    },
    source:
      'https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/innovation-and-future-shaping/uae-centennial-2071',
    future: IMG_0,
  },
];
const initiatives = [
  {
    img: 5,
    year: '2024',
    en: {
      tag: 'INNOVATION · 2024',
      title: 'One Million Prompters',
      teaser: 'Building AI skills for the world ahead.',
      details:
        'Announced by Sheikh Hamdan in 2024, One Million Prompters aims to develop AI prompt-engineering skills at scale. The accompanying AI workspace is original conceptual artwork, not a photograph of the initiative.',
      role: 'Announced by Sheikh Hamdan',
    },
    ar: {
      tag: 'الابتكار · 2024',
      title: 'مليون مبرمج أوامر',
      teaser: 'مهارات الذكاء الاصطناعي لعالم الغد.',
      details:
        'أعلن الشيخ حمدان مبادرة مليون مبرمج أوامر في عام 2024 لتطوير مهارات هندسة الأوامر. الصورة عمل تصوري للذكاء الاصطناعي وليست صورة من إطلاق المبادرة.',
      role: 'أعلنها الشيخ حمدان',
    },
    source: 'https://www.dubaifuture.ae/',
  },
  {
    img: 6,
    year: '2011',
    en: {
      tag: 'CULTURE · 2011',
      title: 'A different perspective',
      teaser: 'Photography as a language without borders.',
      details:
        'HIPA — the Hamdan bin Mohammed bin Rashid Al Maktoum International Photography Award — was launched in 2011.',
      role: 'Award founded under Sheikh Hamdan’s name',
    },
    ar: {
      tag: 'الثقافة · 2011',
      title: 'منظور مختلف',
      teaser: 'التصوير لغة تتجاوز الحدود.',
      details:
        'أُطلقت جائزة حمدان بن محمد بن راشد آل مكتوم الدولية للتصوير الضوئي في عام 2011.',
      role: 'جائزة تحمل اسم الشيخ حمدان',
    },
    source: 'https://www.hipa.ae/',
  },
  {
    img: 7,
    year: '2017',
    en: {
      tag: 'WELLBEING · 2017',
      title: 'A city in motion',
      teaser: 'One city. Thirty minutes. Thirty days.',
      details:
        'Dubai Fitness Challenge was launched by Sheikh Hamdan in 2017, encouraging the city to embrace an active lifestyle.',
      role: 'Launched by Sheikh Hamdan',
    },
    ar: {
      tag: 'الصحة · 2017',
      title: 'مدينة في حركة',
      teaser: 'مدينة واحدة. ثلاثون دقيقة. ثلاثون يوماً.',
      details: 'أطلق الشيخ حمدان تحدي دبي للياقة في 2017 لتشجيع نمط حياة نشط.',
      role: 'أطلقها الشيخ حمدان',
    },
    source:
      'https://www.dubaidet.gov.ae/en/newsroom/press-releases/crown-prince-of-dubai-launches-dubai-fitness-challenge',
  },
];
// Era visuals illustrate Dubai's transformation while milestone text remains sourced independently.
const eraNarrative = {
  2001: {
    en: 'The city was still closely connected to its historic creek, coastal trade and desert heritage.',
    ar: 'كانت المدينة مرتبطة بتاريخ خور دبي والتجارة الساحلية وتراث الصحراء.',
  },
  2008: {
    en: 'Construction cranes and new districts defined a rapidly changing urban skyline.',
    ar: 'رسمت الرافعات والأحياء الجديدة ملامح أفق حضري سريع التغير.',
  },
  2011: {
    en: 'The Burj Khalifa era brought an instantly recognizable global skyline.',
    ar: 'أضاف عصر برج خليفة أفقاً عالمياً مميزاً للمدينة.',
  },
  2015: {
    en: 'Transport networks, public spaces and cultural landmarks helped transform the city.',
    ar: 'واصلت شبكات النقل والمساحات العامة والمعالم الثقافية دفع تحول المدينة.',
  },
  2024: {
    en: 'A mature international metropolis now links culture, business, travel and public life.',
    ar: 'باتت المدينة العالمية تربط الثقافة والأعمال والسفر والحياة العامة.',
  },
  2071: {
    en: 'Beyond the present: a conceptual, people-centred vision of the national centennial horizon.',
    ar: 'ما وراء الحاضر: تصور فني لمستقبل وطني يضع الإنسان في المركز.',
  },
};

const pillars = [
  {
    img: 10,
    en: {
      title: 'Future-focused government',
      desc: 'Public institutions with an ambitious long-term outlook, anticipating change and delivering high-quality services.',
    },
    ar: {
      title: 'حكومة تستشرف المستقبل',
      desc: 'مؤسسات عامة تتبنى رؤية بعيدة المدى وتتوقع التغيرات وتقدم خدمات متميزة.',
    },
  },
  {
    img: 9,
    en: {
      title: 'Excellent education',
      desc: 'A commitment to science, technology, research and preparing young people for opportunities of the future.',
    },
    ar: {
      title: 'تعليم متميز',
      desc: 'التزام بالعلوم والتكنولوجيا والبحث وإعداد الأجيال لفرص المستقبل.',
    },
  },
  {
    img: 2,
    en: {
      title: 'Diversified knowledge economy',
      desc: 'A competitive and innovative economy built on entrepreneurship, advanced industry and research.',
    },
    ar: {
      title: 'اقتصاد معرفي متنوع',
      desc: 'اقتصاد تنافسي مبتكر يعتمد على ريادة الأعمال والصناعة المتقدمة والبحث العلمي.',
    },
  },
  {
    img: 9,
    en: {
      title: 'Happy and cohesive society',
      desc: 'A thriving, tolerant and connected society that protects quality of life for future generations.',
    },
    ar: {
      title: 'مجتمع سعيد ومتماسك',
      desc: 'مجتمع مزدهر ومتسامح ومترابط يحفظ جودة الحياة للأجيال القادمة.',
    },
  },
];
const beyond = [
  {
    img: 12,
    en: {
      tab: 'Falconry',
      title: 'The spirit of the falcon',
      text: 'A living symbol of Emirati heritage: precision, patience and a deep relationship with the natural world.',
    },
    ar: {
      tab: 'الصقارة',
      title: 'روح الصقر',
      text: 'رمز حي للتراث الإماراتي يجمع الدقة والصبر والارتباط العميق بالطبيعة.',
    },
    source: 'https://hhc.gov.ae/en/',
  },
  {
    img: 13,
    en: {
      tab: 'Equestrian',
      title: 'A lifelong bond with horses',
      text: 'Horses hold a special place in Emirati tradition, connecting sport, care and a centuries-old cultural heritage.',
    },
    ar: {
      tab: 'الفروسية',
      title: 'علاقة عريقة مع الخيل',
      text: 'للخيل مكانة خاصة في التراث الإماراتي تجمع الرياضة والرعاية والتقاليد العريقة.',
    },
    source: 'https://hhc.gov.ae/en/',
  },
  {
    img: 14,
    en: {
      tab: 'Endurance',
      title: 'A city that moves',
      text: 'Community runs and athletic challenges express an active spirit and the energy of modern Dubai.',
    },
    ar: {
      tab: 'التحمل',
      title: 'مدينة تتحرك',
      text: 'تعبر فعاليات الجري والتحديات الرياضية عن روح النشاط والطاقة في دبي الحديثة.',
    },
    source:
      'https://www.dubaidet.gov.ae/en/newsroom/press-releases/crown-prince-of-dubai-launches-dubai-fitness-challenge',
  },
  {
    img: null,
    visual: 'poetry',
    en: {
      tab: 'Poetry',
      title: 'Words that endure',
      text: 'Fazza is also known as a poet, and poetry has its own section on his official website.',
    },
    ar: {
      tab: 'الشعر',
      title: 'كلمات تبقى',
      text: 'يُعرف فزّاع كذلك بالشعر، وللشعر قسم خاص في موقعه الرسمي.',
    },
    source: 'https://hhc.gov.ae/en/',
  },
];
let lang = 'en',
  currentYear = 0,
  currentPillar = 0,
  currentBeyond = 0,
  autoplay = true,
  elapsed = 0,
  storyVisible = false,
  lastFocus = null,
  changing = false,
  storySwapTimeout = null;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const ms = 3000;
let lastTick = performance.now();
function tt(k) {
  return content[lang][k] || content.en[k] || k;
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = tt(el.dataset.i18n);
  });
  $('#lang-en').classList.toggle('active', lang === 'en');
  $('#lang-ar').classList.toggle('active', lang === 'ar');
  renderYears();
  renderStory(true);
  renderInitiatives();
  renderVision();
  renderBeyond();
  renderCredits();
  const heroCredit = document.querySelector('.hero-ref .ref-credit');
  if (heroCredit)
    heroCredit.textContent =
      lang === 'ar'
        ? 'تصوّر فني مستقل — ليست صورة رسمية'
        : 'Independent concept illustration — not an official portrait';
  const heroPerson = document.querySelector('.hero-ref .ref-person');
  if (heroPerson)
    heroPerson.alt =
      lang === 'ar'
        ? 'تصوّر فني للشيخ حمدان مع صقر'
        : 'Illustrative portrait of Fazza and a falcon';
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  try {
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (_err) {
    /* embedded sandbox preview has no writable URL */
  }
}
function renderYears() {
  const rail = $('#year-rail');
  if (rail.children.length !== years.length) {
    rail.innerHTML = '';
    years.forEach((m, i) => {
      let b = document.createElement('button');
      b.type = 'button';
      b.className = 'year-btn';
      b.setAttribute('role', 'tab');
      b.dataset.index = i;
      b.innerHTML = `<span class="node"></span><span>${m.year}</span><small class="era"></small>`;
      b.addEventListener('click', () => chooseYear(i));
      rail.append(b);
    });
  }
  years.forEach((m, i) => {
    const b = rail.children[i];
    b.setAttribute('aria-selected', String(i === currentYear));
    b.setAttribute('aria-label', m.year + ' ' + m[lang].title);
    if (m.era) b.querySelector('.era').textContent = m.era[lang];
    b.tabIndex = i === currentYear ? 0 : -1;
  });
}
const getYearVisual = (m) => v95TimelineVisuals[m.year];
const getYearImg = (m) => getYearVisual(m).src;
const getYearFallback = (m) =>
  getYearVisual(m).fallback || getYearVisual(m).src;
let visibleStoryImage = 'a',
  storyToken = 0;
function renderStory(instant = false) {
  const m = years[currentYear],
    v = getYearVisual(m);
  $('#story-year').textContent = m.year;
  $('#story-status').textContent =
    (m.era ? m.era[lang] + ' · ' : '') +
    tt(
      m.status === 'verified'
        ? 'verified'
        : m.status === 'horizon'
          ? 'horizon'
          : 'pending',
    );
  $('#story-title').textContent = m[lang].title;
  $('#story-desc').textContent = m[lang].text;
  $('#story-photo-caption').textContent = v.caption[lang];
  $('#story-source').href = m.source;
  $('#journey-counter').textContent = `0${currentYear + 1} / 0${years.length}`;
  renderYears();
  const active = $('#story-img-' + visibleStoryImage),
    nextKey = visibleStoryImage === 'a' ? 'b' : 'a',
    next = $('#story-img-' + nextKey);
  const request = ++storyToken;
  if (instant || reduced.matches) {
    setImage(active, v.src, getYearFallback(m), v.caption[lang]);
    active.style.opacity = '1';
    active.style.zIndex = '2';
    next.style.opacity = '0';
    next.style.zIndex = '1';
    changing = false;
    return;
  }
  changing = true;
  const loaded = new Image();
  let fallbackUsed = false;
  loaded.onload = () => {
    if (request !== storyToken) return;
    next.src = loaded.src;
    next.alt = v.caption[lang];
    next.style.transition = 'none';
    next.style.zIndex = '3';
    next.style.opacity = '0';
    active.style.zIndex = '2';
    active.style.opacity = '1';
    // One stable rendered frame before the next image fades over the previous image.
    void next.offsetWidth;
    next.style.transition = 'opacity .46s cubic-bezier(.25,.8,.25,1)';
    requestAnimationFrame(() => {
      if (request === storyToken) next.style.opacity = '1';
    });
    clearTimeout(storySwapTimeout);
    storySwapTimeout = setTimeout(() => {
      if (request !== storyToken) return;
      active.style.opacity = '0';
      active.style.zIndex = '1';
      next.style.zIndex = '2';
      visibleStoryImage = nextKey;
      changing = false;
    }, 500);
  };
  loaded.onerror = () => {
    if (!fallbackUsed) {
      fallbackUsed = true;
      loaded.src = getYearFallback(m);
    } else {
      changing = false;
    }
  };
  loaded.src = v.src;
  preloadNearby();
}
function preloadNearby() {
  for (const offset of [-1, 1]) {
    const milestone =
      years[(currentYear + offset + years.length) % years.length];
    const image = new Image();
    image.src = getYearVisual(milestone).src;
  }
}
function chooseYear(i, manual = true) {
  if (i < 0 || i >= years.length) return;
  currentYear = i;
  elapsed = 0;
  renderStory();
  const url = new URL(location.href);
  url.hash = 'journey-' + years[i].year;
  try {
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (_err) {
    /* embedded preview may not allow changing the URL */
  }
}
function setPlaying(v) {
  autoplay = v && !reduced.matches;
  $('#journey-play').setAttribute('aria-pressed', String(autoplay));
  $('#journey-play').setAttribute(
    'aria-label',
    tt(autoplay ? 'pause' : 'play'),
  );
  $('#play-icon').innerHTML = autoplay
    ? '<path d="M9 5v14M15 5v14"/>'
    : '<path d="m8 5 11 7-11 7Z"/>';
}
function journeyTick(t) {
  const diff = Math.min(t - lastTick, 70);
  lastTick = t;
  if (autoplay && storyVisible && !document.hidden && !changing) {
    elapsed += diff;
    if (elapsed >= ms) chooseYear((currentYear + 1) % years.length, false);
  }
  $('#journey-progress').value = Math.min(100, (elapsed / ms) * 100);
  requestAnimationFrame(journeyTick);
}
function renderInitiatives() {
  let root = $('#initiative-cards');
  root.innerHTML = '';
  initiatives.forEach((d, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'feature-card';
    b.setAttribute('aria-label', d[lang].title + ' — ' + tt('view'));
    b.innerHTML = `<span class="fc-media"><img loading="lazy" alt=""><span class="fc-shine"></span></span><span class="feature-card-inner"><span class="feature-no">${d[lang].tag}</span><h3>${d[lang].title}</h3><p>${d[lang].teaser}</p><span class="learn">${tt('view')} <i aria-hidden="true">↗</i></span></span>`;
    setImage(
      b.querySelector('img'),
      imgSrc(d.img, 950),
      sources[d.img].fallback,
      d[lang].title + ' — illustrative contextual image',
    );
    b.addEventListener('click', () => openDetails(i));
    root.append(b);
  });
}
let visionTransitionId = 0,
  visionInit = false;
function renderVision() {
  const root = $('#vision-tabs');
  if (root.children.length !== pillars.length) {
    root.innerHTML = '';
    pillars.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'future-tab';
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.innerHTML = `<small>0${i + 1} / 04</small><span></span>`;
      b.addEventListener('click', () => {
        if (currentPillar !== i) {
          currentPillar = i;
          renderVision();
        }
      });
      root.append(b);
    });
  }
  pillars.forEach((p, i) => {
    const b = root.children[i];
    b.setAttribute('aria-selected', String(i === currentPillar));
    b.setAttribute('aria-label', p[lang].title);
    b.querySelector('span').textContent = p[lang].title;
  });
  $('#vision-detail-title').textContent = pillars[currentPillar][lang].title;
  $('#vision-detail-text').textContent = pillars[currentPillar][lang].desc;
  const v = v95VisionVisuals[currentPillar],
    main = $('#future-background'),
    next = $('#future-background-next');
  $('#vision-image-credit').textContent = v[lang];
  const token = ++visionTransitionId;
  if (!visionInit || reduced.matches) {
    main.src = v.src;
    main.alt = v[lang];
    next.style.opacity = '0';
    visionInit = true;
    return;
  }
  const pre = new Image();
  pre.onload = () => {
    if (token !== visionTransitionId) return;
    next.src = v.src;
    next.alt = v[lang];
    next.style.transition = 'none';
    next.style.opacity = '0';
    void next.offsetWidth;
    next.style.transition = 'opacity .5s ease';
    requestAnimationFrame(() => {
      if (token === visionTransitionId) next.style.opacity = '1';
    });
    setTimeout(() => {
      if (token !== visionTransitionId) return;
      main.src = v.src;
      main.alt = v[lang];
      next.style.opacity = '0';
    }, 540);
  };
  pre.src = v.src;
}
function poetrySvg() {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1000" viewBox="0 0 1400 1000"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#08253a"/><stop offset="1" stop-color="#b48b55"/></linearGradient></defs><rect width="1400" height="1000" fill="url(#g)"/><path d="M55 75H1345V925H55Z" fill="none" stroke="#efd49f" stroke-width="3" opacity=".6"/><path d="M100 120H1300V880H100Z" fill="none" stroke="#d5a96f" stroke-width="1" opacity=".45"/><text x="700" y="550" fill="#fae0ae" text-anchor="middle" font-family="serif" font-size="200" direction="rtl">فزّاع</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
}
let beyondRequest = 0;
function renderBeyond() {
  const tabs = $('#beyond-tabs');
  if (tabs.children.length !== beyond.length) {
    tabs.innerHTML = '';
    beyond.forEach((b, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.className = 'beyond-tab';
      btn.addEventListener('click', () => {
        if (currentBeyond !== i) {
          currentBeyond = i;
          renderBeyond();
        }
      });
      tabs.append(btn);
    });
  }
  beyond.forEach((b, i) => {
    const btn = tabs.children[i];
    btn.textContent = b[lang].tab;
    btn.setAttribute('aria-selected', String(i === currentBeyond));
    btn.setAttribute('aria-label', b[lang].tab);
  });
  const b = beyond[currentBeyond];
  $('#beyond-title').textContent = b[lang].title;
  $('#beyond-desc').textContent = b[lang].text;
  $('#beyond-source').href = b.source;
  $('#beyond-credit').textContent =
    b.visual === 'poetry'
      ? lang === 'ar'
        ? 'عمل خطي أصلي، وليس قصيدة لفزّاع'
        : 'Original calligraphic artwork, not a poem by Fazza'
      : (lang === 'ar'
          ? [
              'الصورة: القنوات الرسمية لسموّه · للمراجعة الخاصة',
              'رسم تصوري · ليس صورة لسموّه',
              'الصورة: القنوات الرسمية لسموّه · للمراجعة الخاصة',
              'تصور فني لخور دبي القديم',
            ]
          : [
              'Photo: official channels of His Highness · private review',
              'Concept illustration · not a photograph of His Highness',
              'Photo: official channels of His Highness · private review',
              'Concept visualisation of old Dubai Creek',
            ])[currentBeyond];
  const media = $('#beyond .beyond-media'),
    ambient = $('#beyond-ambient');
  const image = $('#beyond-img'),
    src = b.visual === 'poetry' ? poetrySvg() : imgSrc(b.img, 1250);
  const fallback =
    b.visual === 'poetry' ? poetrySvg() : sources[b.img].fallback;
  const token = ++beyondRequest;
  const load = new Image();
  load.onload = () => {
    if (token !== beyondRequest) return;
    image.style.opacity = '0.80';
    image.src = load.src;
    ambient.src = load.src;
    media.classList.toggle(
      'portrait-fit',
      load.naturalWidth / load.naturalHeight < 1.3,
    );
    image.alt = b[lang].tab + ' contextual image';
    requestAnimationFrame(() => (image.style.opacity = '1'));
  };
  load.onerror = () => {
    if (load.src !== fallback) load.src = fallback;
  };
  load.src = src;
}
function renderCredits() {
  const list = $('#credit-list');
  list.innerHTML = '';
  const ar = lang === 'ar';
  [
    [
      ar
        ? 'الموقع الرسمي لسمو الشيخ حمدان بن محمد بن راشد آل مكتوم'
        : 'Official website of H.H. Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum',
      'https://hamdan.ae/en',
    ],
    [
      ar
        ? 'مجلس الوزراء الإماراتي — صفحة سموّه'
        : 'UAE Cabinet — profile of His Highness',
      'https://uaecabinet.ae/en/fetch-cab-members/his-highness-sheikh-hamdan-bin-mohammed-bin-rashid-al-maktoum',
    ],
    [
      ar
        ? 'مئوية الإمارات 2071 — حكومة الإمارات'
        : 'UAE Centennial 2071 — UAE Government',
      'https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/innovation-and-future-shaping/uae-centennial-2071',
    ],
    [
      ar
        ? 'جائزة حمدان بن محمد بن راشد آل مكتوم الدولية للتصوير الضوئي'
        : 'HIPA — Hamdan International Photography Award',
      'https://www.hipa.ae/',
    ],
    [
      ar
        ? 'تحدي دبي للياقة — دائرة الاقتصاد والسياحة'
        : 'Dubai Fitness Challenge — Dubai Department of Economy and Tourism',
      'https://www.dubaidet.gov.ae/en/newsroom/press-releases/crown-prince-of-dubai-launches-dubai-fitness-challenge',
    ],
  ].forEach(([name, url]) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = name;
    li.append(a);
    list.append(li);
  });
  [
    ar
      ? 'صورة الواجهة ومشهدا الفروسية وجائزة التصوير: رسوم تصورية مولّدة بالذكاء الاصطناعي، وليست صوراً لسموّه.'
      : 'Hero portrait, equestrian and photography-award scenes: AI-generated concept illustrations, not photographs of His Highness.',
    ar
      ? 'صورتا الصقارة وفعالية دبي للجري: من القنوات الرسمية لسموّه (hamdan.ae وحساب faz3@ على إنستغرام)، للمراجعة الخاصة.'
      : 'Falconry and Dubai Run photographs: from the official channels of His Highness (hamdan.ae, Instagram @faz3), shown for private review.',
    ar
      ? 'صور أفق دبي ومتحف المستقبل وإطار دبي: يُضاف اسم المصوّر والترخيص لكل صورة.'
      : 'Dubai skyline, Museum of the Future and Dubai Frame photographs: photographer and licence to be credited per image.',
    ar
      ? 'مشاهد المسيرة ومئوية 2071 وتحدي دبي للياقة وخور دبي: تصورات فنية رقمية، وليست صوراً لأحداث حقيقية.'
      : 'Journey, Centennial 2071, Dubai Fitness Challenge and Dubai Creek scenes: digital concept visualisations, not photographs of real events.',
  ].forEach((t) => {
    const li = document.createElement('li');
    li.textContent = t;
    list.append(li);
  });
}
function openOverlay(sel) {
  lastFocus = document.activeElement;
  const o = $(sel);
  o.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(
    () => (o.querySelector('input') || o.querySelector('button'))?.focus(),
    10,
  );
}
function closeOverlay(sel) {
  $(sel).classList.remove('open');
  document.body.style.overflow = '';
  lastFocus?.focus();
}
function openDetails(i) {
  const d = initiatives[i];
  $('#detail-meta').textContent = d[lang].tag + ' · ' + d[lang].role;
  $('#detail-title').textContent = d[lang].title;
  $('#detail-text').textContent = d[lang].details;
  $('#detail-link').href = d.source;
  setImage(
    $('#detail-img'),
    imgSrc(d.img, 1350),
    sources[d.img].fallback,
    d[lang].title + ' contextual photograph',
  );
  setImage(
    $('#detail-img-bg'),
    imgSrc(d.img, 1350),
    sources[d.img].fallback,
    '',
  );
  openOverlay('#detail-overlay');
}
const entries = () => [
  { name: tt('nav_home'), type: 'section', id: 'home' },
  { name: tt('nav_journey'), type: 'section', id: 'journey' },
  { name: tt('nav_initiatives'), type: 'section', id: 'initiatives' },
  { name: tt('nav_vision'), type: 'section', id: 'vision' },
  { name: tt('nav_beyond'), type: 'section', id: 'beyond' },
  { name: tt('nav_sources'), type: 'section', id: 'sources' },
  ...years.map((y, i) => ({
    name: y.year + ' · ' + y[lang].title,
    hay: y.year + ' ' + y[lang].title + ' ' + y[lang].text,
    type: 'year',
    id: i,
  })),
  ...initiatives.map((d, i) => ({
    name: d[lang].title,
    hay:
      d[lang].title +
      ' ' +
      d[lang].tag +
      ' ' +
      d[lang].teaser +
      ' ' +
      d[lang].details,
    type: 'initiative',
    id: i,
  })),
  ...pillars.map((d, i) => ({ name: d[lang].title, type: 'pillar', id: i })),
  ...beyond.map((d, i) => ({ name: d[lang].tab, type: 'beyond', id: i })),
];
function renderSearch(q = '') {
  const root = $('#search-results');
  root.innerHTML = '';
  const matches = entries().filter((e) =>
    (e.hay || e.name).toLowerCase().includes(q.trim().toLowerCase()),
  );
  if (!matches.length) {
    root.textContent = lang === 'en' ? 'No results found.' : 'لا توجد نتائج.';
    return;
  }
  matches.slice(0, 14).forEach((e) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span></span><small>${e.type}</small>`;
    b.querySelector('span').textContent = e.name;
    b.addEventListener('click', () => {
      closeOverlay('#search-overlay');
      if (e.type === 'year') {
        chooseYear(e.id);
        $('#journey').scrollIntoView({ behavior: 'smooth' });
      } else if (e.type === 'initiative') {
        openDetails(e.id);
      } else if (e.type === 'pillar') {
        currentPillar = e.id;
        renderVision();
        $('#vision').scrollIntoView({ behavior: 'smooth' });
      } else if (e.type === 'beyond') {
        currentBeyond = e.id;
        renderBeyond();
        $('#beyond').scrollIntoView({ behavior: 'smooth' });
      } else {
        $('#' + e.id).scrollIntoView({ behavior: 'smooth' });
      }
    });
    root.append(b);
  });
}
function trapFocus(e, root) {
  let els = Array.from(root.querySelectorAll('button,input,a[href]')).filter(
    (x) => !x.disabled && x.getClientRects().length,
  );
  if (!els.length) return;
  const a = els[0],
    z = els[els.length - 1];
  if (e.shiftKey && document.activeElement === a) {
    e.preventDefault();
    z.focus();
  } else if (!e.shiftKey && document.activeElement === z) {
    e.preventDefault();
    a.focus();
  }
}
$('#lang-en').addEventListener('click', () => {
  lang = 'en';
  applyLang();
  setMobileMenu(false);
  syncPhotoCredits();
});
$('#lang-ar').addEventListener('click', () => {
  lang = 'ar';
  applyLang();
  setMobileMenu(false);
  syncPhotoCredits();
});
const mobileMenu = $('#mobile-menu'),
  menuToggle = $('#menu-toggle');
function setMobileMenu(open, returnFocus = false) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute(
    'aria-label',
    open
      ? lang === 'ar'
        ? 'إغلاق القائمة'
        : 'Close navigation'
      : lang === 'ar'
        ? 'فتح القائمة'
        : 'Open navigation',
  );
  if (returnFocus) menuToggle.focus({ preventScroll: true });
}
menuToggle.addEventListener('click', () =>
  setMobileMenu(!mobileMenu.classList.contains('open')),
);
$$('#mobile-menu a').forEach((a) =>
  a.addEventListener('click', () => setMobileMenu(false)),
);
document.addEventListener('pointerdown', (e) => {
  if (
    mobileMenu.classList.contains('open') &&
    !e.target.closest('#site-header')
  )
    setMobileMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    e.preventDefault();
    setMobileMenu(false, true);
  }
});
window.matchMedia('(min-width:941px)').addEventListener('change', (e) => {
  if (e.matches) setMobileMenu(false);
});
// Keep the photo register accessible while avoiding a long, repetitive mobile footer.
const creditsDetails = $('#photo-credits'),
  creditSummary = $('#photo-credits-summary');
function syncPhotoCredits() {
  const mobile = window.matchMedia('(max-width:700px)').matches;
  if (!mobile) creditsDetails.open = true;
  else if (!creditsDetails.dataset.mobileInitialized) {
    creditsDetails.open = false;
    creditsDetails.dataset.mobileInitialized = '1';
  }
  creditSummary.textContent =
    lang === 'ar' ? 'عرض المصادر وملاحظات الصور' : 'View sources & image notes';
}
syncPhotoCredits();
window
  .matchMedia('(max-width:700px)')
  .addEventListener('change', syncPhotoCredits);

$('#journey-next').addEventListener('click', () =>
  chooseYear((currentYear + 1) % years.length),
);
$('#journey-prev').addEventListener('click', () =>
  chooseYear((currentYear - 1 + years.length) % years.length),
);
$('#journey-play').addEventListener('click', () => setPlaying(!autoplay));
$('#year-rail').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const d = (e.key === 'ArrowRight' ? 1 : -1) * (lang === 'ar' ? -1 : 1);
    const i = Math.max(0, Math.min(years.length - 1, currentYear + d));
    chooseYear(i);
    $$('.year-btn')[i].focus();
  }
});
$('#search-toggle').addEventListener('click', () => {
  openOverlay('#search-overlay');
  renderSearch('');
});
$('#search-close').addEventListener('click', () =>
  closeOverlay('#search-overlay'),
);
$('#detail-close').addEventListener('click', () =>
  closeOverlay('#detail-overlay'),
);
$('#search-input').addEventListener('input', (e) =>
  renderSearch(e.target.value),
);
$$('.overlay').forEach((o) =>
  o.addEventListener('click', (e) => {
    if (e.target === o) closeOverlay('#' + o.id);
  }),
);
document.addEventListener('keydown', (e) => {
  let ov = $('.overlay.open');
  if (ov) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeOverlay('#' + ov.id);
    } else if (e.key === 'Tab') trapFocus(e, ov);
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openOverlay('#search-overlay');
    renderSearch('');
  }
  if (
    e.key === '/' &&
    !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
  ) {
    e.preventDefault();
    openOverlay('#search-overlay');
    renderSearch('');
  }
});
// Scroll spy: preserve native scroll, don't hijack wheel. Scroll reveals are inexpensive and respect reduced motion.
const sections = [
  'home',
  'journey',
  'initiatives',
  'vision',
  'beyond',
  'sources',
].map((id) => $('#' + id));
let spyFrame = 0;
function spy() {
  cancelAnimationFrame(spyFrame);
  spyFrame = requestAnimationFrame(() => {
    let y = window.scrollY + window.innerHeight * 0.38,
      active = 'home';
    sections.forEach((s) => {
      if (s.offsetTop <= y) active = s.id;
    });
    $$('.navlinks a').forEach((a) => {
      let yes = a.getAttribute('href') === '#' + active;
      a.classList.toggle('active', yes);
      if (yes) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  });
}
window.addEventListener('scroll', spy, { passive: true });
window.addEventListener('resize', spy);
const observer = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.09, rootMargin: '0px 0px -5% 0px' },
);
$$('.reveal').forEach((el) => observer.observe(el));
const journeyObserver = new IntersectionObserver(
  (es) => {
    storyVisible = es.some((e) => e.isIntersecting);
  },
  { threshold: 0.25 },
);
journeyObserver.observe($('#story-stage'));
// Subtle cursor halo, not a fake scroll system.
// Init
// ---- V12: the journey told as Dubai's transformation ----
(() => {
  const TV = v95TimelineVisuals;
  const vCon = TV[2008].src,
    vBurj = TV[2011].src,
    vSun = TV[2024].src,
    vFut = TV[2071].src;
  const E = (en, ar) => ({ en, ar });
  const Y = [
    {
      year: 1982,
      status: 'verified',
      era: E('Heritage', 'التراث'),
      source: 'https://hamdan.ae/en',
      en: {
        title: 'Born in Dubai',
        text: 'His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum was born on 14 November 1982, in a city rooted in the Creek, its souks and a long heritage of trade.',
      },
      ar: {
        title: 'وُلد في دبي',
        text: 'وُلد سموّ الشيخ حمدان بن محمد بن راشد آل مكتوم في 14 نوفمبر 1982، في مدينة متجذّرة في الخور والأسواق وتاريخ طويل من التجارة.',
      },
    },
    years.find((y) => y.year === 2008),
    years.find((y) => y.year === 2011),
    {
      year: 2017,
      status: 'verified',
      era: E('New landmarks', 'معالم جديدة'),
      source: 'https://hamdan.ae/en/future-project/55',
      en: {
        title: 'A city in motion',
        text: 'His Highness launched the Dubai Fitness Challenge in 2017, inviting residents to commit to 30 minutes of activity a day for 30 days.',
      },
      ar: {
        title: 'مدينة في حركة',
        text: 'أطلق سموّه تحدي دبي للياقة في عام 2017، داعياً السكان إلى 30 دقيقة من النشاط يومياً لمدة 30 يوماً.',
      },
    },
    years.find((y) => y.year === 2024),
    years.find((y) => y.year === 2071),
  ];
  Y[1].era = E('Building boom', 'طفرة البناء');
  Y[2].era = E('Global skyline', 'أفق عالمي');
  Y[4].era = E('Dubai today', 'دبي اليوم');
  Y[5].era = E('Tomorrow', 'المستقبل');
  years.splice(0, years.length, ...Y);
  Object.keys(TV).forEach((k) => delete TV[k]);
  Object.assign(TV, {
    1982: {
      src: IMG_CREEK,
      caption: E(
        'Concept visualisation of old Dubai Creek — not a photograph from 1982',
        'تصور فني لخور دبي القديم — ليست صورة من عام 1982',
      ),
    },
    2008: {
      src: vCon,
      caption: E(
        'Concept visualisation of the construction era — not the 2008 appointment',
        'تصور فني لمرحلة البناء — ليست صورة من حفل التعيين عام 2008',
      ),
    },
    2011: {
      src: vBurj,
      caption: E(
        'Burj Khalifa and Downtown Dubai · contextual photograph, not dated 2011',
        'برج خليفة ووسط دبي · صورة سياقية غير مؤرخة بعام 2011',
      ),
    },
    2017: {
      src: vSun,
      caption: E(
        'Dubai Frame and skyline at sunset · contextual photograph',
        'إطار دبي وأفق المدينة عند الغروب · صورة سياقية',
      ),
    },
    2024: {
      src: IMG_MUSEUM,
      caption: E(
        'Museum of the Future, opened in 2022 · contextual photograph',
        'متحف المستقبل الذي افتُتح عام 2022 · صورة سياقية',
      ),
    },
    2071: {
      src: vFut,
      caption: E(
        'Concept visualisation of a future city — not an announced plan',
        'تصور فني لمدينة المستقبل — ليس خطة معلنة',
      ),
    },
  });
  currentYear = 0;
})();
// ---- V12: Then & Now comparison ----
(() => {
  const st = $('#tn-stage');
  if (!st) return;
  const r = st.querySelector('input');
  st.querySelector('.tn-then').src = IMG_CREEK;
  st.querySelector('.tn-now').src = v95TimelineVisuals[2011].src;
  const set = (v) => st.style.setProperty('--p', v + '%');
  set(r.value);
  r.addEventListener('input', () => {
    st.classList.remove('hint');
    set(r.value);
  });
  if (!reduced.matches) {
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          st.classList.add('hint');
          io.disconnect();
          setTimeout(() => st.classList.remove('hint'), 3200);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(st);
  }
})();
// ---- V11: data overrides ----
sources.push({ file: '', credit: '', local: IMG_CREEK, fallback: IMG_CREEK });
beyond[3].img = 15;
delete beyond[3].visual;
beyond[3].source = 'https://hamdan.ae/en';
// ---- V11: "Watch Story" cinematic reel ----
const filmEl = $('#film');
let fSlides = [],
  fI = 0,
  fT = 0,
  fPlay = true,
  fLast = 0,
  fRaf = 0,
  filmReturn = null;
const F_DUR = 5200;
function filmData() {
  const L = lang,
    ar = L === 'ar';
  return [
    ...years.map((y) => ({
      src: v95TimelineVisuals[y.year].src,
      k: String(y.year),
      t: y[L].title,
      d: '',
    })),
    ...initiatives.map((d) => ({
      src: imgSrc(d.img, 1600),
      k: d[L].tag,
      t: d[L].title,
      d: d[L].teaser,
    })),
    ...pillars.map((p, i) => ({
      src: v95VisionVisuals[i].src,
      k: ar ? 'مئوية الإمارات 2071' : 'UAE Centennial 2071',
      t: p[L].title,
      d: p[L].desc,
    })),
    {
      src: IMG_FRAMEC,
      k: ar ? 'دبي' : 'Dubai',
      t: ar ? 'والقصة مستمرة' : 'The story continues',
      d: ar
        ? 'تابع المسيرة والمبادرات في هذا المقترح.'
        : 'Explore the journey and initiatives in this proposal.',
    },
  ];
}
function filmShow(i) {
  fI = Math.max(0, Math.min(fSlides.length - 1, i));
  fT = 0;
  const s = fSlides[fI];
  const el = document.createElement('div');
  el.className = 'film-slide' + (fI % 2 ? ' alt' : '');
  el.innerHTML = '<img class="bg" alt=""><img class="fg" alt="">';
  el.querySelector('.bg').src = s.src;
  const fg = el.querySelector('.fg');
  fg.src = s.src;
  fg.alt = s.t;
  const st = $('#film-stage');
  st.append(el);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => el.classList.add('on')),
  );
  [...st.children].slice(0, -1).forEach((o) => {
    o.classList.remove('on');
    setTimeout(() => o.remove(), 1300);
  });
  const cap = $('#film-cap');
  cap.classList.remove('anim');
  void cap.offsetWidth;
  cap.classList.add('anim');
  $('#film-k').textContent = s.k;
  $('#film-t').textContent = s.t;
  $('#film-d').textContent = s.d;
  [...$('#film-bars').children].forEach((b, j) => {
    b.firstChild.style.width = j < fI ? '100%' : '0%';
  });
}
function filmSetPlay(v) {
  fPlay = v;
  const b = $('#film-play'),
    ar = lang === 'ar';
  b.setAttribute(
    'aria-label',
    v ? (ar ? 'إيقاف مؤقت' : 'Pause') : ar ? 'تشغيل' : 'Play',
  );
  b.innerHTML = v
    ? '<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M8 5 19 12 8 19Z" fill="currentColor"/></svg>';
}
function filmTick(t) {
  if (!filmEl.classList.contains('open')) return;
  const dt = Math.min(t - fLast, 80);
  fLast = t;
  if (fPlay) {
    fT += dt;
    if (fT >= F_DUR) {
      if (fI >= fSlides.length - 1) {
        fT = F_DUR;
        filmSetPlay(false);
      } else filmShow(fI + 1);
    }
  }
  const bar = $('#film-bars').children[fI];
  if (bar) bar.firstChild.style.width = Math.min(100, (fT / F_DUR) * 100) + '%';
  fRaf = requestAnimationFrame(filmTick);
}
function filmOpen() {
  filmReturn = document.activeElement;
  fSlides = filmData();
  $('#film-bars').innerHTML = fSlides.map(() => '<i><b></b></i>').join('');
  $('#film-stage').innerHTML = '';
  filmEl.hidden = false;
  filmEl.classList.add('open');
  document.body.style.overflow = 'hidden';
  filmSetPlay(true);
  filmShow(0);
  fLast = performance.now();
  cancelAnimationFrame(fRaf);
  fRaf = requestAnimationFrame(filmTick);
  setTimeout(() => $('#film-close').focus(), 40);
}
function filmClose() {
  filmEl.classList.remove('open');
  filmEl.hidden = true;
  document.body.style.overflow = '';
  cancelAnimationFrame(fRaf);
  $('#film-stage').innerHTML = '';
  filmReturn?.focus();
}
const filmStep = (d) => {
  const n = fI + d;
  if (n >= 0 && n < fSlides.length) {
    filmShow(n);
    if (!fPlay) filmSetPlay(true);
  }
};
$('#watch-story').addEventListener('click', filmOpen);
$('#film-close').addEventListener('click', filmClose);
$('#film-next').addEventListener('click', () => filmStep(1));
$('#film-prev').addEventListener('click', () => filmStep(-1));
$('#film-hit-r').addEventListener('click', () =>
  filmStep(lang === 'ar' ? -1 : 1),
);
$('#film-hit-l').addEventListener('click', () =>
  filmStep(lang === 'ar' ? 1 : -1),
);
$('#film-play').addEventListener('click', () => {
  if (!fPlay && fI >= fSlides.length - 1 && fT >= F_DUR) {
    filmShow(0);
  }
  filmSetPlay(!fPlay);
});
document.addEventListener(
  'keydown',
  (e) => {
    if (!filmEl.classList.contains('open')) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      filmClose();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      filmStep(lang === 'ar' ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      filmStep(lang === 'ar' ? 1 : -1);
    } else if (e.key === ' ' && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      filmSetPlay(!fPlay);
    } else if (e.key === 'Tab') {
      trapFocus(e, filmEl);
    }
  },
  true,
);

const qLang = new URLSearchParams(location.search).get('lang');
if (qLang === 'ar') lang = 'ar';
const hashYear = /^#journey-(\d{4})$/.exec(location.hash);
if (hashYear) {
  const i = years.findIndex((y) => y.year === +hashYear[1]);
  if (i >= 0) currentYear = i;
}
applyLang();
setPlaying(true);
renderSearch('');
spy();
lastTick = performance.now();
requestAnimationFrame(journeyTick);
if (hashYear)
  setTimeout(() => $('#journey').scrollIntoView({ behavior: 'instant' }), 50);
// Native scroll feel; no synthetic wheel interception, no blocking animations.
