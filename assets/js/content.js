/*
  ALL the text and project data of the site lives in this one file.
  Every text has two versions: en (English) and ar (Arabic).
  To change a sentence, edit it here. To add a project, copy one block in "projects".
  Image paths are relative to assets/img/.
*/
window.PORTFOLIO = {
  profile: {
    nameLines: {
      en: ["Hussein", "Alaa", "Jaafar"],
      ar: ["حسين", "علاء", "جعفر"]
    },
    fullName: { en: "Hussein Alaa Jaafar", ar: "حسين علاء جعفر" },
    role: {
      en: "Web developer and UI designer in Baghdad",
      ar: "مطوّر ويب ومصمم واجهات في بغداد"
    },
    intro: {
      en: "I design and build websites and app screens for businesses in Iraq, in Arabic and English. Since 2021 I have delivered more than 50 websites for small businesses and individual clients.",
      ar: "أصمم وأبني مواقع وواجهات تطبيقات لأعمال داخل العراق، بالعربية والإنكليزية. منذ 2021 سلّمت أكثر من 50 موقعاً لأعمال صغيرة وعملاء أفراد."
    },
    about: {
      en: [
        "I am in my final year of Cybersecurity Engineering at Al-Shaab University in Baghdad. Alongside my studies I have worked as a freelance web developer since 2021, co-founded Linkey, a small web studio, and founded Sumeru, a QR menu service for restaurants.",
        "In 2021 I ranked first in Iraq and second in the Arab world in the front-end track of One Million Arab Coders."
      ],
      ar: [
        "أنا في السنة الأخيرة من هندسة الأمن السيبراني في جامعة الشعب ببغداد. إلى جانب الدراسة أعمل مطوّر ويب مستقلاً منذ 2021، وشاركت في تأسيس Linkey، استوديو ويب صغير، وأسست «سوميرو»، خدمة منيو رقمي بالـ QR للمطاعم.",
        "في 2021 حصلت على المركز الأول في العراق والثاني عربياً في مسار تطوير الواجهات الأمامية ضمن مبادرة «مليون مبرمج عربي»."
      ]
    },
    skills: [
      { label: { en: "Design", ar: "التصميم" }, items: { en: "Figma, Canva", ar: "Figma، Canva" } },
      { label: { en: "Front end", ar: "الواجهات الأمامية" }, items: { en: "HTML, CSS, JavaScript, Next.js, Tailwind CSS", ar: "HTML، CSS، JavaScript، Next.js، Tailwind CSS" } },
      { label: { en: "Back end", ar: "الخلفية" }, items: { en: "PHP, Laravel, MySQL", ar: "PHP، Laravel، MySQL" } }
    ],
    city: { en: "Baghdad, Iraq", ar: "بغداد، العراق" },
    email: "husseinken49@gmail.com",
    // Leave phone empty to keep it off the public site. The PDF takes it from the address bar instead (see README).
    phone: "",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/hussein-alaa-jafaar" },
      { label: "GitHub", url: "https://github.com/AlphaHos" }
    ]
  },

  ui: {
    en: {
      siteTitle: "Hussein Alaa Jaafar, web developer and UI designer",
      description: "Portfolio of Hussein Alaa Jaafar, a web developer and UI designer in Baghdad: app and website design, client pages and brand work, in Arabic and English.",
      skip: "Skip to the content", navLabel: "Sections",
      work: "Work", about: "About", contact: "Contact",
      switchTo: "العربية", switchLang: "ar", switchLabel: "عرض الموقع بالعربية",
      contactLead: "For work or questions, write to me.",
      emailMe: "Email", phone: "Phone",
      role: "Role", tools: "Tools",
      allWork: "All work", next: "Next project",
      openImage: "Open the full image",
      notFoundTitle: "This project does not exist",
      notFoundBody: "The link may be old. All projects are on the work page.",
      pdfTitle: "Selected work, 2025 to 2026",
      continued: "continued"
    },
    ar: {
      siteTitle: "حسين علاء جعفر، مطوّر ويب ومصمم واجهات",
      description: "أعمال حسين علاء جعفر، مطوّر ويب ومصمم واجهات في بغداد: تصميم تطبيقات ومواقع، صفحات عملاء وهوية بصرية، بالعربية والإنكليزية.",
      skip: "انتقل إلى المحتوى", navLabel: "الأقسام",
      work: "الأعمال", about: "نبذة", contact: "تواصل",
      switchTo: "English", switchLang: "en", switchLabel: "View the site in English",
      contactLead: "للعمل أو لأي سؤال، راسلني.",
      emailMe: "البريد", phone: "الهاتف",
      role: "الدور", tools: "الأدوات",
      allWork: "كل الأعمال", next: "المشروع التالي",
      openImage: "افتح الصورة كاملة",
      notFoundTitle: "هذا المشروع غير موجود",
      notFoundBody: "قد يكون الرابط قديماً. كل المشاريع موجودة في صفحة الأعمال.",
      pdfTitle: "أعمال مختارة، 2025 – 2026",
      continued: "تابع"
    }
  },

  /*
    Each project:
      color  background colour of its tile and image bands (taken from the project itself)
      ink    "dark" or "light": text colour that reads on that background
      span   tile width on desktop, out of 12 columns
      cover  what the tile shows: layout "phones" | "desktop" | "poster"
             (desktop covers keep the left side of the screenshot; anchor: "right" keeps the right side)
      gallery  groups of images on the project page:
               "phones" phone screens side by side, "tall" long phone scrolls,
               "wide" desktop screenshots, "long" full-page captures,
               "posts" 4:5 posts, "squares" logo tiles, "notes" small cards
  */
  projects: [
    {
      id: "nada",
      color: "#F3EEE7", ink: "dark", span: 7,
      title: { en: "NADA, a skincare shopping app", ar: "ندى، تطبيق متجر للعناية بالبشرة" },
      meta: { en: "Concept project, 2026", ar: "مشروع تجريبي، 2026" },
      line: {
        en: "An iOS shopping app for skincare and cosmetics, designed in Arabic from right to left.",
        ar: "تطبيق iOS لمتجر عناية بالبشرة ومستحضرات تجميل، مصمم بالعربية من اليمين إلى اليسار."
      },
      body: {
        en: [
          "NADA is a concept, not client work. The brief: a calm store where the product is the first thing you see and buying takes four screens: home, product, bag and checkout.",
          "The layout keeps one accent colour for prices and offers, sets products on soft tinted backgrounds, and uses large Arabic type with clear spacing. The file is built with auto layout, reusable components, and shared colour and text styles."
        ],
        ar: [
          "«ندى» مشروع تجريبي وليس عملاً لعميل. الفكرة: متجر هادئ يكون المنتج فيه أول ما تراه العين، وتتم عملية الشراء في أربع شاشات: الرئيسية، المنتج، السلة، وإتمام الطلب.",
          "يعتمد التصميم لوناً واحداً للتأكيد يُستخدم للأسعار والعروض، وخلفيات ملوّنة هادئة للمنتجات، وخطاً عربياً كبيراً بمسافات واضحة. الملف مبني بـ Auto layout ومكوّنات قابلة لإعادة الاستخدام وأنماط موحّدة للألوان والنصوص."
        ]
      },
      role: { en: "UI design", ar: "تصميم الواجهات" },
      tools: "Figma",
      cover: { layout: "phones", images: ["nada/home.jpg", "nada/product.jpg", "nada/bag.jpg"] },
      gallery: [
        { layout: "phones", items: [
          { src: "nada/home.jpg", cap: { en: "Home", ar: "الرئيسية" } },
          { src: "nada/product.jpg", cap: { en: "Product", ar: "المنتج" } },
          { src: "nada/bag.jpg", cap: { en: "Bag", ar: "السلة" } },
          { src: "nada/checkout.jpg", cap: { en: "Checkout", ar: "إتمام الطلب" } }
        ] },
        { layout: "wide", items: [
          { src: "nada/system.jpg", cap: { en: "Colours, type styles and components", ar: "الألوان وأنماط النصوص والمكوّنات" } }
        ] },
        { layout: "tall", items: [
          { src: "nada/home-full.jpg", cap: { en: "Home, full scroll", ar: "الرئيسية كاملة" } },
          { src: "nada/product-full.jpg", cap: { en: "Product, full scroll", ar: "صفحة المنتج كاملة" } },
          { src: "nada/checkout-full.jpg", cap: { en: "Checkout, full scroll", ar: "إتمام الطلب كاملاً" } }
        ] }
      ]
    },
    {
      id: "linkey-pages",
      color: "#E5A954", ink: "dark", span: 5,
      title: { en: "Link-in-bio pages for local businesses", ar: "صفحات روابط لأعمال محلية" },
      meta: { en: "Client work at Linkey, 2025", ar: "عمل لعملاء ضمن Linkey، 2025" },
      line: {
        en: "One mobile page per business: gallery, services, contact buttons and location, in Arabic and English.",
        ar: "صفحة واحدة للموبايل لكل عمل: معرض صور، خدمات، أزرار تواصل وموقع، بالعربية والإنكليزية."
      },
      body: {
        en: [
          "At Linkey we built a single link each business could share on Instagram and WhatsApp. Every page is made for the phone first, switches between Arabic and English, and has a light and a dark theme matched to the brand.",
          "Shown here: Al-Baghdadi Carpentry, Sama Alandalus Furniture, Kanafaa Home and Jameat Alkhalij. I built these pages with one other developer. Linkey is no longer online, so the screenshots come from the delivered files."
        ],
        ar: [
          "في Linkey بنينا لكل عمل رابطاً واحداً يشاركه على إنستغرام وواتساب. كل صفحة مصممة للموبايل أولاً، تتحول بين العربية والإنكليزية، ولها ثيم فاتح وآخر داكن بألوان العلامة.",
          "المعروض هنا: معمل نجارة البغدادي، سما الأندلس للأثاث، قنفة هوم، وجمعية الخليج. بنيت هذه الصفحات مع مطوّر آخر. خدمة Linkey متوقفة حالياً، لذلك الصور مأخوذة من الملفات المسلَّمة."
        ]
      },
      role: { en: "Front-end build, with one other developer", ar: "بناء الواجهة، مع مطوّر آخر" },
      tools: "HTML, CSS, JavaScript",
      cover: { layout: "phones", images: ["linkey-pages/albaghdadi.jpg", "linkey-pages/samaalandalus.jpg"] },
      gallery: [
        { layout: "phones", title: { en: "Al-Baghdadi Carpentry", ar: "معمل نجارة البغدادي" }, items: [
          { src: "linkey-pages/albaghdadi.jpg", cap: { en: "Dark theme", ar: "الثيم الداكن" } },
          { src: "linkey-pages/albaghdadi-2.jpg", cap: { en: "Services and links", ar: "الخدمات والروابط" } },
          { src: "linkey-pages/albaghdadi-light.jpg", cap: { en: "Light theme", ar: "الثيم الفاتح" } },
          { src: "linkey-pages/albaghdadi-en.jpg", cap: { en: "English", ar: "النسخة الإنكليزية" } }
        ] },
        { layout: "phones", title: { en: "Sama Alandalus Furniture", ar: "سما الأندلس للأثاث" }, items: [
          { src: "linkey-pages/samaalandalus.jpg", cap: { en: "Dark theme", ar: "الثيم الداكن" } },
          { src: "linkey-pages/samaalandalus-2.jpg", cap: { en: "Gallery and links", ar: "المعرض والروابط" } },
          { src: "linkey-pages/samaalandalus-light.jpg", cap: { en: "Light theme", ar: "الثيم الفاتح" } },
          { src: "linkey-pages/samaalandalus-en.jpg", cap: { en: "English", ar: "النسخة الإنكليزية" } }
        ] },
        { layout: "phones", title: { en: "Kanafaa Home", ar: "قنفة هوم" }, items: [
          { src: "linkey-pages/kanafaahome.jpg", cap: { en: "Dark theme", ar: "الثيم الداكن" } },
          { src: "linkey-pages/kanafaahome-2.jpg", cap: { en: "Services and contact", ar: "الخدمات والتواصل" } },
          { src: "linkey-pages/kanafaahome-light.jpg", cap: { en: "Light theme", ar: "الثيم الفاتح" } },
          { src: "linkey-pages/kanafaahome-en.jpg", cap: { en: "English", ar: "النسخة الإنكليزية" } }
        ] },
        { layout: "phones", title: { en: "Jameat Alkhalij", ar: "جمعية الخليج" }, items: [
          { src: "linkey-pages/jameatalkalij.jpg", cap: { en: "Light theme", ar: "الثيم الفاتح" } },
          { src: "linkey-pages/jameatalkalij-2.jpg", cap: { en: "Branch contacts", ar: "أرقام الفروع" } },
          { src: "linkey-pages/jameatalkalij-dark.jpg", cap: { en: "Dark theme", ar: "الثيم الداكن" } },
          { src: "linkey-pages/jameatalkalij-en.jpg", cap: { en: "English", ar: "النسخة الإنكليزية" } }
        ] }
      ]
    },
    {
      id: "sumeru",
      color: "#121212", ink: "light", span: 5,
      title: { en: "Sumeru, brand and launch posts", ar: "سوميرو، الهوية ومنشورات الإطلاق" },
      meta: { en: "My own product, 2025 to 2026", ar: "منتجي الخاص، 2025 – 2026" },
      line: {
        en: "Logo system and Instagram launch posts for a QR menu service for restaurants.",
        ar: "نظام الشعار ومنشورات الإطلاق على إنستغرام لخدمة منيو رقمي بالـ QR للمطاعم."
      },
      body: {
        en: [
          "Sumeru lets a restaurant publish its menu behind a QR code and change items and prices without reprinting. I founded it and handled the brand: a logo built from a menu card and a QR code, with icon, monogram and full versions.",
          "The launch posts explain the idea in Iraqi Arabic: what the service is, what it saves, and how the paper menu compares with the digital one."
        ],
        ar: [
          "«سوميرو» يتيح للمطعم نشر قائمته خلف رمز QR وتعديل الأصناف والأسعار دون إعادة طباعة. أسست المشروع وتوليت هويته: شعار مبني من بطاقة منيو ورمز QR، بنسخ الأيقونة والمونوغرام والشعار الكامل.",
          "منشورات الإطلاق تشرح الفكرة باللهجة العراقية: ما الخدمة، ماذا توفّر، وكيف يختلف المنيو الورقي عن الرقمي."
        ]
      },
      role: { en: "Brand identity and social media design", ar: "الهوية البصرية وتصميم المنشورات" },
      tools: "",
      cover: { layout: "poster", images: ["sumeru/post-teaser-ar.jpg"] },
      gallery: [
        { layout: "squares", items: [
          { src: "sumeru/logo-profile.jpg", cap: { en: "Profile picture", ar: "صورة الحساب" } },
          { src: "sumeru/logo-full.jpg", cap: { en: "Full logo", ar: "الشعار الكامل" } },
          { src: "sumeru/logo-monogram.jpg", cap: { en: "Icon with monogram", ar: "الأيقونة مع المونوغرام" } },
          { src: "sumeru/logo-icon.jpg", cap: { en: "App icon", ar: "أيقونة التطبيق" } }
        ] },
        { layout: "posts", items: [
          { src: "sumeru/post-teaser-ar.jpg", cap: { en: "Teaser, Arabic", ar: "إعلان تشويقي بالعربية" } },
          { src: "sumeru/post-teaser-en.jpg", cap: { en: "Teaser, English", ar: "إعلان تشويقي بالإنكليزية" } },
          { src: "sumeru/post-old-vs-digital.jpg", cap: { en: "Paper menu and digital menu", ar: "المنيو الورقي والرقمي" } },
          { src: "sumeru/post-templates.jpg", cap: { en: "Menu templates", ar: "قوالب المنيو" } },
          { src: "sumeru/post-what-is.jpg", cap: { en: "Carousel: what Sumeru is", ar: "سلسلة: ما هو سوميرو" } },
          { src: "sumeru/post-benefits.jpg", cap: { en: "Carousel: what it saves", ar: "سلسلة: ماذا يوفّر" } },
          { src: "sumeru/post-summary.jpg", cap: { en: "Carousel: in short", ar: "سلسلة: بالمختصر" } }
        ] }
      ]
    },
    {
      id: "tannour",
      color: "#C4512D", ink: "light", span: 7,
      title: { en: "Tannour, a restaurant website", ar: "تنّور، موقع مطعم" },
      meta: { en: "Concept project, 2026", ar: "مشروع تجريبي، 2026" },
      line: {
        en: "Home page for a Baghdadi charcoal grill, designed for desktop and mobile.",
        ar: "الصفحة الرئيسية لمطعم مشاوي بغدادي، مصممة للحاسوب والموبايل."
      },
      body: {
        en: [
          "Tannour is a concept, not client work. The page has one job: get a table reserved. The reserve button stays in the header, opening hours and the phone number sit directly under the hero, and the menu is short.",
          "A small style guide fixes the palette, two typefaces and the buttons, and the dishes are drawn as vector illustrations instead of stock photos."
        ],
        ar: [
          "«تنّور» مشروع تجريبي وليس عملاً لعميل. للصفحة مهمة واحدة: حجز طاولة. زر الحجز ثابت في أعلى الصفحة، وأوقات الدوام ورقم الهاتف تحت الواجهة مباشرة، وقائمة الطعام قصيرة.",
          "دليل أنماط صغير يثبّت الألوان وخطّين والأزرار، والأطباق مرسومة برسوم vector بدل الصور الجاهزة."
        ]
      },
      role: { en: "UI design", ar: "تصميم الواجهات" },
      tools: "Figma",
      cover: { layout: "desktop", images: ["tannour/desktop-top.jpg"] },
      gallery: [
        { layout: "wide", items: [
          { src: "tannour/desktop-top.jpg", cap: { en: "Desktop, top of the page", ar: "نسخة الحاسوب، أعلى الصفحة" } },
          { src: "tannour/style-guide.jpg", cap: { en: "Style guide", ar: "دليل الأنماط" } }
        ] },
        { layout: "long", items: [
          { src: "tannour/desktop-full.jpg", cap: { en: "Desktop, full page", ar: "نسخة الحاسوب كاملة" } }
        ] },
        { layout: "tall", items: [
          { src: "tannour/mobile-full.jpg", cap: { en: "Mobile, full page", ar: "نسخة الموبايل كاملة" } }
        ] }
      ]
    },
    {
      id: "malaab",
      color: "#EDEDED", ink: "dark", span: 4,
      title: { en: "Malaab, structure for a sports website", ar: "ملعب، هيكل موقع رياضي" },
      meta: { en: "Concept wireframes, 2026", ar: "مخططات تجريبية، 2026" },
      line: {
        en: "Sitemap and annotated wireframes for a football news and live scores site.",
        ar: "خريطة الموقع ومخططات أولية مشروحة لموقع أخبار كرة قدم ونتائج مباشرة."
      },
      body: {
        en: [
          "Malaab is a concept, not client work, and it stops before visual design on purpose. The grey boxes answer the earlier questions: which pages exist, what goes on each one, and what comes first on a phone.",
          "The file holds the sitemap, the home page, the match centre and the mobile home page, with numbered notes that explain each decision."
        ],
        ar: [
          "«ملعب» مشروع تجريبي وليس عملاً لعميل، ويتوقف عمداً قبل التصميم البصري. المربعات الرمادية تجيب عن الأسئلة الأولى: ما الصفحات الموجودة، ماذا يوضع في كل صفحة، وما الذي يظهر أولاً على الموبايل.",
          "يضم الملف خريطة الموقع والصفحة الرئيسية ومركز المباراة ونسخة الموبايل، مع ملاحظات مرقّمة تشرح كل قرار."
        ]
      },
      role: { en: "Information architecture and wireframes", ar: "هيكلة المحتوى والمخططات الأولية" },
      tools: "Figma",
      cover: { layout: "desktop", images: ["malaab/home-top.jpg"] },
      gallery: [
        { layout: "wide", items: [
          { src: "malaab/sitemap.jpg", cap: { en: "Sitemap", ar: "خريطة الموقع" } }
        ] },
        { layout: "long", items: [
          { src: "malaab/home.jpg", cap: { en: "Home", ar: "الصفحة الرئيسية" } },
          { src: "malaab/match.jpg", cap: { en: "Match centre", ar: "مركز المباراة" } }
        ] },
        { layout: "notes", items: [
          { src: "malaab/notes-home.jpg", cap: { en: "Notes for the home page", ar: "ملاحظات الصفحة الرئيسية" } },
          { src: "malaab/notes-match.jpg", cap: { en: "Notes for the match centre", ar: "ملاحظات مركز المباراة" } },
          { src: "malaab/notes-mobile.jpg", cap: { en: "Notes for mobile", ar: "ملاحظات الموبايل" } }
        ] },
        { layout: "tall", items: [
          { src: "malaab/mobile.jpg", cap: { en: "Mobile home", ar: "الرئيسية على الموبايل" } }
        ] }
      ]
    },
    {
      id: "breach-simulator",
      color: "#2347C9", ink: "light", span: 4,
      title: { en: "Breach Simulator, a cyber-risk training tool", ar: "محاكي الاختراق، أداة تدريب على المخاطر السيبرانية" },
      meta: { en: "University project, 2026", ar: "مشروع جامعي، 2026" },
      line: {
        en: "A web app where you run a security incident, pick defences within a budget and read the loss analysis.",
        ar: "تطبيق ويب تشغّل فيه حادثة أمنية، تختار الدفاعات ضمن ميزانية، وتقرأ تحليل الخسائر."
      },
      body: {
        en: [
          "Built for the Risk Management and Incident Response module at Al-Shaab University. You attack a fictional payment company, watch how far the incident spreads, then switch on controls and see the expected yearly loss change.",
          "The interface has five views: simulate, defend, analyze, method and report. It runs in the browser with no server."
        ],
        ar: [
          "أُنجز لمادة إدارة المخاطر والاستجابة للحوادث في جامعة الشعب. تهاجم شركة دفع وهمية، وتراقب مدى انتشار الحادثة، ثم تفعّل الضوابط وترى تغيّر الخسارة السنوية المتوقعة.",
          "للواجهة خمس شاشات: المحاكاة، الدفاع، التحليل، المنهجية، والتقرير. يعمل في المتصفح دون خادم."
        ]
      },
      role: { en: "Design and development", ar: "التصميم والتطوير" },
      tools: "HTML, CSS, JavaScript",
      links: [
        { label: { en: "Code on GitHub", ar: "الكود على GitHub" }, url: "https://github.com/AlphaHos/breach-simulator" }
      ],
      cover: { layout: "desktop", images: ["breach-simulator/simulate.jpg"] },
      gallery: [
        { layout: "wide", items: [
          { src: "breach-simulator/simulate.jpg", cap: { en: "Incident simulation with no defences", ar: "محاكاة الحادثة دون دفاعات" } },
          { src: "breach-simulator/defend.jpg", cap: { en: "Choosing defences", ar: "اختيار الدفاعات" } },
          { src: "breach-simulator/simulate-defended.jpg", cap: { en: "The same incident with four controls on", ar: "الحادثة نفسها بعد تفعيل أربعة ضوابط" } },
          { src: "breach-simulator/analyze.jpg", cap: { en: "Risk analysis", ar: "تحليل المخاطر" } },
          { src: "breach-simulator/method.jpg", cap: { en: "Method: how each number is produced", ar: "المنهجية: كيف يُحسب كل رقم" } },
          { src: "breach-simulator/report.jpg", cap: { en: "Generated report", ar: "التقرير الناتج" } }
        ] },
        { layout: "phones", items: [
          { src: "breach-simulator/mobile-simulate.jpg", cap: { en: "Mobile: simulate", ar: "الموبايل: المحاكاة" } },
          { src: "breach-simulator/mobile-defend.jpg", cap: { en: "Mobile: defend", ar: "الموبايل: الدفاع" } },
          { src: "breach-simulator/mobile-analyze.jpg", cap: { en: "Mobile: analyze", ar: "الموبايل: التحليل" } }
        ] },
        { layout: "long", items: [
          { src: "breach-simulator/analyze-full.jpg", cap: { en: "Risk analysis, full page", ar: "صفحة التحليل كاملة" } }
        ] }
      ]
    },
    {
      id: "linkey-landing",
      color: "#3FB950", ink: "dark", span: 4,
      title: { en: "Linkey landing page", ar: "صفحة Linkey الرئيسية" },
      meta: { en: "Company site at Linkey, 2025", ar: "موقع الشركة ضمن Linkey، 2025" },
      line: {
        en: "Landing page for the web studio I co-founded, in Arabic with an English switch.",
        ar: "الصفحة الرئيسية لاستوديو الويب الذي شاركت في تأسيسه، بالعربية مع تحويل للإنكليزية."
      },
      body: {
        en: [
          "The page introduces Linkey in five sections: hero, story, services, clients and contact. It is written in Arabic first and switches to English from the header."
        ],
        ar: [
          "تعرّف الصفحة بـ Linkey في خمسة أقسام: الواجهة، القصة، الخدمات، العملاء، والتواصل. كُتبت بالعربية أولاً وتتحول إلى الإنكليزية من أعلى الصفحة."
        ]
      },
      role: { en: "Front-end build", ar: "بناء الواجهة" },
      tools: "HTML, CSS, JavaScript",
      cover: { layout: "desktop", anchor: "right", images: ["linkey-landing/hero.jpg"] },
      gallery: [
        { layout: "wide", items: [
          { src: "linkey-landing/hero.jpg", cap: { en: "Hero", ar: "الواجهة" } },
          { src: "linkey-landing/story.jpg", cap: { en: "Story", ar: "القصة" } },
          { src: "linkey-landing/services.jpg", cap: { en: "Services", ar: "الخدمات" } },
          { src: "linkey-landing/clients.jpg", cap: { en: "Clients", ar: "العملاء" } },
          { src: "linkey-landing/contact.jpg", cap: { en: "Contact", ar: "التواصل" } },
          { src: "linkey-landing/hero-en.jpg", cap: { en: "English version", ar: "النسخة الإنكليزية" } }
        ] }
      ]
    }
  ]
};
