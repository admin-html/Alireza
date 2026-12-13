// متن‌های سایت (فارسی/انگلیسی). برای تعویض عکس‌ها فایل images.js را ویرایش کن.
window.SITE_PROJECTS=[
 {
  "id": "masterbargh",
  "url": "https://masterbargh1.ir",
  "tag": {
   "fa": "شرکتی",
   "en": "Corporate"
  },
  "title": {
   "fa": "مستر برق",
   "en": "Master Bargh"
  },
  "role": {
   "fa": "طراحی و توسعه کامل",
   "en": "Full design & development"
  },
  "status": {
   "fa": "فعال",
   "en": "Live"
  },
  "tech": "WordPress · PHP · Elementor",
  "linkLabel": {
   "fa": "مشاهده وب‌سایت",
   "en": "Visit website"
  },
  "summary": {
   "fa": "وب‌سایت خدمات برق ساختمان، تجاری و صنعتی با قالب اختصاصی وردپرس که از صفر نوشته شد؛ از ثبت درخواست خدمات تا پیگیری و پشتیبانی، همه داخل خود سایت انجام می‌شود.",
   "en": "Website for residential, commercial and industrial electrical services, built on a custom WordPress theme from scratch: from requesting a service to tracking and support, everything happens inside the site."
  },
  "context": {
   "fa": "یک کسب‌وکار خدمات برق در تهران فقط به صفحه معرفی نیاز نداشت. مشتری باید می‌توانست درخواست ثبت کند، عکس و فایل پیوست کند، وضعیت درخواستش را ببیند و با پشتیبانی گفت‌وگو کند؛ در کنار آن سایت باید فارسی، راست‌چین، سریع و روی موبایل مرتب باشد.",
   "en": "An electrical services business needed more than a brochure site. Customers had to submit requests with photos and files, track their status and talk to support, on a fast, RTL, mobile-friendly Persian site."
  },
  "built": {
   "fa": [
    "پنل کاربری و ثبت درخواست خدمات همراه با فایل و تصویر",
    "پیگیری وضعیت درخواست و سیستم تیکت و گفت‌وگو با پیوست",
    "ثبت و مدیریت نظرات و پنل مدیریت خدمات",
    "اعلان‌های ایمیلی",
    "کپچای اختصاصی، محدودسازی تلاش ورود، ذخیره خصوصی فایل‌ها",
    "کش اختصاصی و بهینه‌سازی سرعت",
    "رابط فارسی RTL، واکنش‌گرا، با تم تیره و طلایی"
   ],
   "en": [
    "User panel and service requests with file and image attachments",
    "Request status tracking, ticket system and threaded chat with attachments",
    "Reviews management and a services admin panel",
    "Email notifications",
    "Custom captcha, login-attempt limiting and private file storage",
    "Custom caching and speed optimization",
    "Persian RTL, responsive UI with a dark and gold theme"
   ]
  },
  "decisions": {
   "fa": [
    [
     "قالب اختصاصی به‌جای ترکیب افزونه‌های آماده",
     "پنل کاربری، تیکت و مدیریت درخواست‌ها منطق سفارشی می‌خواست. نوشتن آن‌ها داخل قالب، رفتار سیستم را قابل‌کنترل و یک‌دست نگه می‌دارد."
    ],
    [
     "ذخیره خصوصی فایل‌ها",
     "فایل‌هایی که مشتری پیوست می‌کند نباید با یک لینک مستقیم باز شوند؛ دسترسی به آن‌ها از مسیر کنترل‌شده انجام می‌شود."
    ],
    [
     "کپچا و محدودسازی ورود اختصاصی",
     "فرم‌های ثبت درخواست و ورود هدف رایج اسپم و حدس رمز هستند؛ این لایه‌ها جلوی سوءاستفاده را می‌گیرند."
    ],
    [
     "کش اختصاصی",
     "برای سایت فارسی با پنل کاربری، سرعت باید بدون وابستگی به چند افزونه سنگین تأمین می‌شد."
    ]
   ],
   "en": [
    [
     "Custom theme instead of stacking plugins",
     "The panel, tickets and request management needed custom logic; building it inside the theme keeps behavior controllable and consistent."
    ],
    [
     "Private file storage",
     "Files customers attach should not be reachable through a direct URL; access goes through a controlled path."
    ],
    [
     "Custom captcha and login limiting",
     "Request and login forms are common targets for spam and password guessing; these layers reduce abuse."
    ],
    [
     "Custom caching",
     "A Persian site with user panels needed speed without relying on several heavy plugins."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "کاربر",
     [
      "مرورگر (RTL، ریسپانسیو)"
     ]
    ],
    [
     "قالب اختصاصی",
     [
      "پنل کاربری",
      "ثبت درخواست + فایل",
      "تیکت و گفت‌وگو",
      "نظرات"
     ]
    ],
    [
     "محافظت",
     [
      "کپچای اختصاصی",
      "محدودسازی ورود",
      "ذخیره خصوصی فایل"
     ]
    ],
    [
     "داده و زیرساخت",
     [
      "MySQL",
      "کش اختصاصی",
      "اعلان ایمیلی"
     ]
    ]
   ],
   "en": [
    [
     "Visitor",
     [
      "Browser (RTL, responsive)"
     ]
    ],
    [
     "Custom theme",
     [
      "User panel",
      "Requests + files",
      "Tickets and chat",
      "Reviews"
     ]
    ],
    [
     "Protection",
     [
      "Custom captcha",
      "Login limiting",
      "Private file storage"
     ]
    ],
    [
     "Data and infra",
     [
      "MySQL",
      "Custom cache",
      "Email notifications"
     ]
    ]
   ]
  }
 },
 {
  "id": "webco",
  "url": "https://klnc.ir/worksample/طراحی-ساخت-شبکه-اجتماعی-وبکو-تیزر-معرفی-اپلیکیشن-r5wn93rm64eo",
  "tag": {
   "fa": "شبکه اجتماعی",
   "en": "Social network"
  },
  "title": {
   "fa": "وبکو (Webco)",
   "en": "Webco"
  },
  "role": {
   "fa": "هم‌بنیان‌گذار · Full-Stack",
   "en": "Co-founder · Full-Stack"
  },
  "status": {
   "fa": "غیرفعال",
   "en": "Inactive"
  },
  "tech": "Core PHP · JavaScript · MySQL",
  "linkLabel": {
   "fa": "تیزر و جزئیات",
   "en": "Trailer and details"
  },
  "summary": {
   "fa": "شبکه اجتماعی متن‌محور که با Core PHP، بدون هیچ فریم‌ورک PHP، از صفر ساخته شد. کامل‌ترین پروژه‌ای که روی آن کار کرده‌ام.",
   "en": "A text-based social network built from scratch with Core PHP and no PHP framework. The most complete project I have worked on."
  },
  "context": {
   "fa": "وبکو یک محصول بود، نه سفارش مشتری. علاوه بر کدنویسی، باید درباره ساختار دیتابیس، معماری، سرور و مسیر محصول تصمیم گرفته می‌شد و همه این تصمیم‌ها یک‌جا روی دوش تیم کوچک بنیان‌گذار بود.",
   "en": "Webco was a product, not a client job. Beyond coding, decisions about database structure, architecture, servers and product direction all sat with a small founding team."
  },
  "built": {
   "fa": [
    "توسعه Back-End و Front-End با Core PHP، JavaScript و Bootstrap",
    "طراحی ساختار دیتابیس",
    "معماری سیستم",
    "راه‌اندازی و مدیریت زیرساخت سرور",
    "مشارکت در تصمیم‌های فنی و مسیر توسعه محصول"
   ],
   "en": [
    "Back-End and Front-End with Core PHP, JavaScript and Bootstrap",
    "Database structure design",
    "System architecture",
    "Server infrastructure setup and management",
    "Involvement in technical and product decisions"
   ]
  },
  "decisions": {
   "fa": [
    [
     "Core PHP بدون فریم‌ورک",
     "کنترل کامل روی ساختار و رفتار برنامه و درک عمیق از هر لایه؛ هزینه‌اش مسئولیت بیشتر برای معماری و ساختار کد است."
    ],
    [
     "طراحی دیتابیس از ابتدا",
     "در شبکه اجتماعی، ساختار داده (کاربران، پست‌ها، تعامل‌ها) پایه همه چیز است و اصلاح دیرهنگام آن گران تمام می‌شود."
    ],
    [
     "مدیریت مستقیم زیرساخت",
     "داشتن دست روی سرور یعنی تصمیم‌های عملکرد و استقرار هم بخشی از طراحی محصول بود."
    ]
   ],
   "en": [
    [
     "Core PHP, no framework",
     "Full control over structure and behavior and a deep grasp of every layer; the cost is more responsibility for architecture and code organization."
    ],
    [
     "Designing the database up front",
     "In a social network, data structure (users, posts, interactions) underpins everything, and late changes are expensive."
    ],
    [
     "Managing infrastructure directly",
     "Owning the server meant performance and deployment decisions were part of product design."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "کاربر",
     [
      "مرورگر (Bootstrap + JS)"
     ]
    ],
    [
     "اپلیکیشن",
     [
      "Front-End",
      "Back-End با Core PHP (بدون فریم‌ورک)"
     ]
    ],
    [
     "داده",
     [
      "MySQL (طراحی دیتابیس)"
     ]
    ],
    [
     "زیرساخت",
     [
      "سرور Linux (راه‌اندازی و مدیریت)"
     ]
    ]
   ],
   "en": [
    [
     "User",
     [
      "Browser (Bootstrap + JS)"
     ]
    ],
    [
     "Application",
     [
      "Front-End",
      "Back-End in Core PHP (no framework)"
     ]
    ],
    [
     "Data",
     [
      "MySQL (database design)"
     ]
    ],
    [
     "Infrastructure",
     [
      "Linux server (setup and management)"
     ]
    ]
   ]
  }
 },
 {
  "id": "araxai",
  "url": "https://araxaistore.ir",
  "tag": {
   "fa": "پلتفرم فروش",
   "en": "Sales platform"
  },
  "title": {
   "fa": "Araxaistore",
   "en": "Araxaistore"
  },
  "role": {
   "fa": "مشارکت در توسعه بخش عمده پلتفرم",
   "en": "Built a large part of the platform"
  },
  "status": {
   "fa": "فعال",
   "en": "Live"
  },
  "tech": "WordPress · PHP · API",
  "linkLabel": {
   "fa": "مشاهده وب‌سایت",
   "en": "Visit website"
  },
  "summary": {
   "fa": "پلتفرم فروش خدمات و اشتراک مبتنی بر وردپرس؛ سهم من بخش عمده توسعه، از احراز هویت و تیکت تا قیمت‌گذاری ارزی و مدیریت نشست‌ها بود.",
   "en": "A WordPress-based platform for selling services and subscriptions. I built a large part of it, from authentication and tickets to currency-based pricing and session management."
  },
  "context": {
   "fa": "فروش اشتراک و خدمات دیجیتال یعنی کاربر باید حساب مستقل داشته باشد، پرداخت و پشتیبانی داشته باشد و قیمت‌ها با نوسان ارز هماهنگ بمانند؛ کاری فراتر از یک فروشگاه معمولی وردپرس.",
   "en": "Selling subscriptions and digital services means users need their own accounts, payments and support, and prices must follow currency changes: more than a typical WordPress store."
  },
  "built": {
   "fa": [
    "پنل تیکت و پشتیبانی",
    "احراز هویت، ورود و ثبت‌نام مستقل",
    "قیمت‌گذاری ارزی",
    "مدیریت نشست‌ها (Sessions)",
    "اعلان‌ها",
    "اتصال به سرویس‌های بیرونی با API"
   ],
   "en": [
    "Ticket and support panel",
    "Authentication with standalone login and signup",
    "Currency-based pricing",
    "Session management",
    "Notifications",
    "Integration with external services via API"
   ]
  },
  "decisions": {
   "fa": [
    [
     "ورود و ثبت‌نام مستقل از سیستم پیش‌فرض",
     "فرایند هویت‌سنجی و تجربه کاربری ثبت‌نام برای فروش اشتراک باید با نیاز کسب‌وکار هماهنگ می‌شد."
    ],
    [
     "مدیریت نشست‌ها",
     "کاربر باید بتواند وضعیت نشست‌های فعالش را کنترل کند؛ بخشی از امنیت حساب."
    ],
    [
     "قیمت‌گذاری ارزی",
     "نمایش و محاسبه قیمت‌ها بر پایه ارز در ساختار فروشگاه جا داده شد."
    ]
   ],
   "en": [
    [
     "Standalone login and signup",
     "Identity flow and signup experience had to match the needs of a subscription business."
    ],
    [
     "Session management",
     "Users can control their active sessions, which is part of account security."
    ],
    [
     "Currency-based pricing",
     "Prices are calculated and displayed based on currency within the store structure."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "کاربر",
     [
      "ورود / ثبت‌نام مستقل"
     ]
    ],
    [
     "وردپرس",
     [
      "احراز هویت",
      "مدیریت نشست‌ها",
      "پنل تیکت",
      "اعلان‌ها"
     ]
    ],
    [
     "کسب‌وکار",
     [
      "قیمت‌گذاری ارزی",
      "فروش اشتراک و خدمات"
     ]
    ],
    [
     "بیرونی",
     [
      "API سرویس‌ها"
     ]
    ]
   ],
   "en": [
    [
     "User",
     [
      "Standalone login / signup"
     ]
    ],
    [
     "WordPress",
     [
      "Authentication",
      "Session management",
      "Ticket panel",
      "Notifications"
     ]
    ],
    [
     "Business",
     [
      "Currency-based pricing",
      "Subscription and service sales"
     ]
    ],
    [
     "External",
     [
      "Service APIs"
     ]
    ]
   ]
  }
 },
 {
  "id": "digimobile",
  "url": "https://dijimobile.ir",
  "tag": {
   "fa": "فروشگاهی",
   "en": "E-commerce"
  },
  "title": {
   "fa": "DigiMobile",
   "en": "DigiMobile"
  },
  "role": {
   "fa": "طراحی و توسعه فروشگاه",
   "en": "Store design and development"
  },
  "status": {
   "fa": "فعال",
   "en": "Live"
  },
  "tech": "WordPress · WooCommerce",
  "linkLabel": {
   "fa": "مشاهده وب‌سایت",
   "en": "Visit website"
  },
  "summary": {
   "fa": "فروشگاه اینترنتی موبایل با اتصال به درگاه پرداخت زرین‌پال و سرویس پیامکی ملی‌پیامک.",
   "en": "An online mobile phone store connected to the Zarinpal payment gateway and the Melipayamak SMS service."
  },
  "context": {
   "fa": "یک فروشگاه موبایل برای فروش واقعی باید پرداخت را امن و ساده انجام دهد و مشتری را از وضعیت سفارش با پیامک مطلع کند.",
   "en": "A phone store that sells for real must take payment safely and simply and keep customers informed by SMS."
  },
  "built": {
   "fa": [
    "طراحی و پیاده‌سازی فروشگاه روی ووکامرس",
    "اتصال درگاه پرداخت زرین‌پال",
    "اتصال سرویس پیامکی ملی‌پیامک"
   ],
   "en": [
    "Store design and implementation on WooCommerce",
    "Zarinpal payment gateway integration",
    "Melipayamak SMS integration"
   ]
  },
  "decisions": {
   "fa": [
    [
     "ووکامرس به‌عنوان هسته فروشگاه",
     "سبد خرید، سفارش و محصولات یک سیستم جاافتاده دارند؛ تمرکز کار روی اتصال سرویس‌های ایرانی پرداخت و پیامک بود."
    ]
   ],
   "en": [
    [
     "WooCommerce as the store core",
     "Cart, orders and products are a mature system; the work focused on connecting Iranian payment and SMS services."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "مشتری",
     [
      "مرورگر"
     ]
    ],
    [
     "فروشگاه",
     [
      "ووکامرس: محصول، سبد، سفارش"
     ]
    ],
    [
     "سرویس‌های بیرونی",
     [
      "درگاه زرین‌پال",
      "پیامک ملی‌پیامک"
     ]
    ]
   ],
   "en": [
    [
     "Customer",
     [
      "Browser"
     ]
    ],
    [
     "Store",
     [
      "WooCommerce: products, cart, orders"
     ]
    ],
    [
     "External services",
     [
      "Zarinpal gateway",
      "Melipayamak SMS"
     ]
    ]
   ]
  }
 },
 {
  "id": "emaroid",
  "url": "",
  "tag": {
   "fa": "دانلود و فروش",
   "en": "Download & store"
  },
  "title": {
   "fa": "Emaroid",
   "en": "Emaroid"
  },
  "role": {
   "fa": "طراح و مدیر پروژه · ۱۴۰۱ تا ۱۴۰۲",
   "en": "Designer and project manager · 2022–2023"
  },
  "status": {
   "fa": "دامنه غیرفعال",
   "en": "Domain inactive"
  },
  "tech": "WordPress · SEO · E-commerce",
  "linkLabel": {
   "fa": "مشاهده وب‌سایت",
   "en": "Visit website"
  },
  "summary": {
   "fa": "وب‌سایت دانلود بازی و برنامه با قالب اختصاصی، ایمپورتر Google Play، باکس دانلود، وبلاگ و فروشگاه دیجیتال.",
   "en": "A game and app download website with a custom theme, a Google Play importer, a download box, a blog and a digital store."
  },
  "context": {
   "fa": "هدف ساخت سایتی شبیه یک نمونه روسی موفق در این حوزه بود: سریع، ریسپانسیو و دارای سئوی قوی، همراه با فروشگاه محصولات دیجیتال.",
   "en": "The goal was a fast, responsive, SEO-strong site modeled on a successful Russian example in this niche, with a digital goods store."
  },
  "built": {
   "fa": [
    "قالب اختصاصی وردپرس",
    "ایمپورتر Google Play",
    "باکس دانلود حرفه‌ای",
    "بخش وبلاگ جدا",
    "فروشگاه (مثلاً فروش CP و جم)",
    "سئو و ریسپانسیو کامل"
   ],
   "en": [
    "Custom WordPress theme",
    "Google Play importer",
    "Professional download box",
    "Separate blog section",
    "Store (for example CP and gems)",
    "SEO and full responsiveness"
   ]
  },
  "decisions": {
   "fa": [
    [
     "ایمپورتر Google Play",
     "محتوای زیاد برنامه‌ها و بازی‌ها را نمی‌شود دستی وارد کرد؛ خودکارسازی ورود اطلاعات مقیاس‌پذیری سایت را ممکن می‌کرد."
    ],
    [
     "تمرکز روی سئو و سرعت",
     "سایت‌های دانلود برای ترافیک به جستجو وابسته‌اند؛ ساختار و سرعت در اولویت بود."
    ]
   ],
   "en": [
    [
     "Google Play importer",
     "Large amounts of app and game content cannot be entered by hand; automating import let the site scale."
    ],
    [
     "Focus on SEO and speed",
     "Download sites depend on search traffic, so structure and speed were priorities."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "کاربر",
     [
      "جستجو / مرورگر"
     ]
    ],
    [
     "قالب اختصاصی",
     [
      "ایمپورتر Google Play",
      "باکس دانلود",
      "وبلاگ",
      "فروشگاه دیجیتال"
     ]
    ],
    [
     "بهینه‌سازی",
     [
      "سئو",
      "سرعت",
      "ریسپانسیو"
     ]
    ]
   ],
   "en": [
    [
     "Visitor",
     [
      "Search / browser"
     ]
    ],
    [
     "Custom theme",
     [
      "Google Play importer",
      "Download box",
      "Blog",
      "Digital store"
     ]
    ],
    [
     "Optimization",
     [
      "SEO",
      "Speed",
      "Responsive"
     ]
    ]
   ]
  }
 },
 {
  "id": "excel",
  "url": "https://filemas.com/product/%D8%A7%DA%A9%D8%B3%D9%84-%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87-%D8%B3%D8%A7%D8%B2/",
  "tag": {
   "fa": "محصول",
   "en": "Product"
  },
  "title": {
   "fa": "کارنامه‌ساز Excel",
   "en": "Report Card Maker (Excel)"
  },
  "role": {
   "fa": "محصول مستقل",
   "en": "Independent product"
  },
  "status": {
   "fa": "بیش از ۴۰ فروش",
   "en": "40+ sales"
  },
  "tech": "Excel · Formulas · Automation",
  "linkLabel": {
   "fa": "صفحه محصول",
   "en": "Product page"
  },
  "summary": {
   "fa": "ابزار اکسلی برای صدور کارنامه ماهانه و ترمی با فرمول و محاسبات خودکار، مخصوص معلمان و مدیران مدارس. محصولی که خودم طراحی کردم و به فروش رسید.",
   "en": "An Excel tool that produces monthly and term report cards with automatic formulas and calculations, designed for teachers and school administrators. A product I designed and sold."
  },
  "context": {
   "fa": "معلم‌ها و مدیران مدارس هر دوره ساعت‌ها صرف محاسبه نمره و ساخت کارنامه می‌کنند. یک فایل آماده که فقط نمره‌ها را بگیرد و بقیه را خودکار انجام دهد، کار را سریع‌تر و بدون خطا می‌کند.",
   "en": "Teachers and administrators spend hours every term calculating grades and building report cards. A ready file that only takes scores and automates the rest is faster and less error-prone."
  },
  "built": {
   "fa": [
    "قالب کارنامه ماهانه و ترمی",
    "فرمول‌ها و محاسبات خودکار",
    "طراحی برای استفاده ساده توسط کاربر غیرفنی",
    "فروش از طریق وب‌سایت فایلمس (بیش از ۴۰ فروش)"
   ],
   "en": [
    "Monthly and term report card templates",
    "Formulas and automatic calculations",
    "Designed for non-technical users",
    "Sold through Filemas (40+ sales)"
   ]
  },
  "decisions": {
   "fa": [
    [
     "اکسل به‌جای نرم‌افزار جدا",
     "کاربر هدف همین حالا اکسل دارد و می‌شناسد؛ نیازی به نصب و آموزش جدا نیست."
    ],
    [
     "اتوماسیون با فرمول",
     "محاسبه خودکار، خطای انسانی را کم می‌کند و زمان صدور کارنامه را کوتاه می‌کند."
    ]
   ],
   "en": [
    [
     "Excel instead of separate software",
     "The target user already has and knows Excel; no installation or training needed."
    ],
    [
     "Automation with formulas",
     "Automatic calculation reduces human error and shortens report card production."
    ]
   ]
  },
  "layers": {
   "fa": [
    [
     "ورودی",
     [
      "نمرات دانش‌آموزان"
     ]
    ],
    [
     "فایل اکسل",
     [
      "فرمول‌ها",
      "محاسبات خودکار"
     ]
    ],
    [
     "خروجی",
     [
      "کارنامه ماهانه",
      "کارنامه ترمی"
     ]
    ]
   ],
   "en": [
    [
     "Input",
     [
      "Student scores"
     ]
    ],
    [
     "Excel file",
     [
      "Formulas",
      "Automatic calculations"
     ]
    ],
    [
     "Output",
     [
      "Monthly report card",
      "Term report card"
     ]
    ]
   ]
  }
 }
];
