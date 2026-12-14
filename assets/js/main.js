/**
 * Main Dynamic Functions for Ahmed Abdullah Al-Sorori Platform
 * Clean, Unified & Bug-Free JS Code
 * Portfolio: https://eahmedalsorori.vercel.app/
 * LinkedIn: https://www.linkedin.com/in/eahmed-alsorori
 * GitHub: https://github.com/eahmedalsorori
 * Email: ahmedalsarori881@gmail.com
 */

// ==========================================
// 1. Themes & Translations Configuration
// ==========================================
const THEMES = [
    'theme-light',
    'theme-light-modern',
    'theme-dark',
    'theme-dark-modern',
    'theme-gold-luxury'
];

const SITE_URL = 'https://eahmedalsorori.vercel.app/';
const LINKEDIN_URL = 'https://www.linkedin.com/in/eahmed-alsorori';
const GITHUB_URL = 'https://github.com/eahmedalsorori';

let currentLang = localStorage.getItem('app_lang') || localStorage.getItem('preferred_language') || 'en';
let activeProjectId = null;

const translations = {
    en: {
        doc_title: "Ahmed Abdullah Al-Sorori | Full-Stack Web Developer & Software Engineer",
        logo: "Ahmed Al-Sorori",
        name_logo: "Ahmed Al-Sorori",
        site_logo: "Ahmed Al-Sorori",
        startProj: "Get In Touch",
        btn_start_project: "Get In Touch →",
        btn_lang: "AR",

        // Navigation
        home: "Home",
        services: "Services",
        works: "Portfolio",
        package: "Skills",
        about: "About Me",
        contact: "Contact",
        nav_home: "Home",
        m_nav_home: "Home",
        nav_services: "Services",
        m_nav_services: "Services",
        nav_works: "Portfolio",
        m_nav_works: "Portfolio",
        nav_packages: "Skills",
        m_nav_packages: "Skills",
        nav_about: "About Me",
        nav_contact: "Contact",
        m_nav_about: "About Me",
        m_nav_contact: "Contact",

        // Hero Header
        badge: "Open to Remote & Relocation (Netherlands, Germany, EU)",
        titleGold: "Full-Stack Web Developer",
        titleMain: "& Software Engineer",
        desc: "B.Sc. in Computer Science with 3+ years of experience building scalable web applications, RESTful APIs, and relational MySQL databases using PHP (OOP), Laravel, Livewire, JavaScript, and Tailwind CSS. Seeking remote roles or relocation to Europe.",
        btnStartNow: "Get In Touch Now",
        growth: "Impact",
        s1: "Years Experience (3+)",
        s2: "Production Systems",
        s3: "Remote & EU Ready",

        // Themes
        theme_king_name_themes: "Theme",
        theme_name_themes: "Theme",
        theme_light: "Light ⚪",
        theme_light_modern: "Light Modern 🔵",
        theme_dark: "Dark ⚫",
        theme_dark_modern: "Dark Modern 🟣",
        theme_gold_luxury: "Gold Luxury 🟡",
        phone_theme_king_name_themes: "🎨",
        phone_theme_name_themes: "🎨",
        phone_theme_name_light: "Light ⚪",
        phone_theme_name_light_modern: "Light Modern 🔵",
        phone_theme_name_dark: "Dark ⚫",
        phone_theme_name_dark_modern: "Dark Modern 🟣",
        phone_theme_name_gold_luxury: "Gold Luxury 🟡",

        // Portfolio & Filters
        works_badge: "Software Engineering Portfolio",
        works_title: "Featured Web Platforms & Relational Systems",
        works_desc: "Selected full-stack web applications, multi-vendor marketplaces, healthcare platforms, custom CMS dashboards, and technical SEO implementations.",
        filter_all: "All",
        filter_marketing: "RBAC & Access",
        filter_ads: "Healthcare & Booking",
        filter_web: "Web Platforms & CMS",
        filter_seo: "Technical SEO",

        // Badges & Buttons
        badge_social_mgmt: "Marketplace & RBAC",
        badge_web_dev: "Full-Stack Web",
        badge_paid_ads: "Healthcare System",
        badge_ecom: "E-Commerce",
        badge_seo: "Technical SEO",
        order_now: "View Details →",

        works_hero_badge: "Portfolio & Architecture Overview",
        works_hero_title: "Production-Ready Systems & Full-Stack Solutions",
        works_hero_subtitle: "Built with clean code, normalized relational databases, role-based access control, and responsive interfaces.",
        works_hero_img_tag: "Scalable full-stack engineering",
        works_feat_1: "Clean & Maintainable Code",
        works_feat_2: "Optimized MySQL & Fast UI",

        // Projects Content
        p1_title: "Multi-Vendor E-Commerce Marketplace",
        p1_item1: "Granular Role-Based Access Control (RBAC) for Administrators, Vendors, and Customers.",
        p1_item2: "Independent store management, product catalogs, and checkout workflows.",
        p1_item3: "Built with Laravel, Livewire, Tailwind CSS, and normalized MySQL schemas.",
        p1_tag: "Marketplace & RBAC",

        p2_title: "Dynamic Corporate Platform & Custom CMS Dashboard",
        p2_desc: "Custom administrative control panel featuring automated static HTML generation, dynamic SEO metadata management, XML sitemap synchronization, and automated database backups.",
        p2_tag: "Custom CMS & SEO",

        p3_title: "Yemen Digital Blood Bank Platform",
        p3_desc: "Centralized healthcare web platform backed by a relational MySQL database connecting blood donors, hospitals, and urgent medical requests in real time.",
        p3_tag: "Healthcare Platform",

        p4_title: "Dental Clinic Appointment & Booking Portal",
        p4_desc: "Responsive patient scheduling and clinic service portal with streamlined booking workflows and automated notification triggers to improve accessibility.",
        p4_tag: "Booking Portal",

        p5_title: "E-Commerce & Storefront Systems",
        p5_desc: "Fast, responsive storefronts and product showcases designed for clean navigation, structured catalogs, and reliable order handling.",
        p5_tag: "E-Commerce",

        p6_title: "Full-Stack Engineering & Remote Delivery",
        p6_desc: "Delivering end-to-end web solutions from Figma wireframes to production deployment using Git, GitHub, Composer, NPM, Vite, and Postman.",
        p6_modal_desc: "Collaborating across international time zones to deliver documented, maintainable full-stack applications with strong SQL query optimization and responsive UI.",
        p6_ft1: "Wireframing in Figma and responsive implementation in Tailwind CSS & Bootstrap 5.",
        p6_ft2: "Backend architecture in PHP (OOP), Laravel, Livewire, and RESTful APIs.",
        p6_ft3: "MySQL & SQLite schema design, indexing, and automated backup routines.",
        p6_ft4: "Version control with Git/GitHub and deployment workflows.",
        view_details: "View Details",

        p7_title: "Technical SEO & Performance Optimization",
        p7_desc: "Improving search visibility and load performance through structured schema markup, Open Graph metadata, XML sitemaps, static caching, and asset optimization.",
        p7_tag: "Technical SEO",

        // Modal
        modal_features_title: "Key Engineering Highlights",
        modal_order_now: "Contact Regarding This Work",
        modal_close: "Close",
        p1_modal_desc: "Architected a scalable single- and multi-vendor marketplace with granular RBAC permissions for Administrators, Vendors, and Customers, backed by MySQL.",
        p2_modal_desc: "Built a dynamic business platform and custom CMS with automated static HTML generation, SEO tag management, XML sitemap sync, and scheduled database backups.",
        p3_modal_desc: "Developed a relational MySQL-backed healthcare platform streamlining real-time matching between donors, hospitals, and urgent blood requests.",
        p5_modal_desc: "Engineered responsive e-commerce interfaces and product workflows with clear structure and fast page performance.",
        p7_modal_desc: "Implemented technical SEO fundamentals including semantic markup, canonical tags, JSON-LD structured data, sitemap synchronization, and load speed improvements.",

        // Footer
        footer_desc: "Full-Stack Web Developer & Software Engineer (B.Sc. in Computer Science) with 3+ years of experience in PHP (OOP), Laravel, Livewire, JavaScript, Tailwind CSS, and MySQL. Open to Remote & Relocation to Europe.",
        footer_title_links: "Quick Links",
        footer_title_services: "Core Stack",
        f_service_1: "PHP (OOP), Laravel & Livewire",
        f_service_2: "MySQL, SQLite & Query Tuning",
        f_service_3: "JavaScript, Tailwind & Bootstrap 5",
        f_service_4: "RESTful APIs, RBAC & Technical SEO",
        footer_title_newsletter: "Direct Inquiries",
        footer_newsletter_text: "Open to remote roles, European relocation, and full-stack engineering opportunities.",
        footer_btn_subscribe: "Send",
        footer_copyright: "© 2026 Ahmed Abdullah Al-Sorori. All rights reserved.",

        // Packages / Skills Overview
        pricing_badge: "International Mobility & Roles",
        pricing_title: "Ready for Remote Teams & Relocation to Europe",
        pricing_subtitle: "Targeting full-stack web developer and software engineer opportunities (Remote or Relocation / Visa sponsorship in the Netherlands, Germany, and the EU).",
        monthly_plans_heading: "Core Engineering Pillars",
        monthly_plans_subheading: "(B.Sc. in Computer Science • 3+ Years Hands-On Experience)",

        plan_startup_tag: "Backend & APIs",
        plan_startup_title: "PHP, Laravel & Livewire",
        plan_startup_desc: "Scalable application logic, RESTful APIs, MVC architecture, and RBAC.",
        feat_1: "Object-Oriented PHP (OOP) & MVC structure",
        feat_2: "Laravel & Livewire reactive workflows",
        feat_3: "RESTful API design & integration",
        feat_4: "Role-Based Access Control (RBAC)",
        feat_5: "Custom CMS & admin control panels",
        feat_6: "Automated backups & caching utilities",

        most_popular: "Core Stack 🔥",
        plan_growth_tag: "Full-Stack Delivery",
        plan_growth_title: "Frontend & Databases",
        plan_growth_desc: "Responsive UI engineering paired with normalized relational databases.",
        feat_growth_1: "JavaScript (ES6+), HTML5 & CSS3",
        feat_growth_2: "Tailwind CSS & Bootstrap 5 interfaces",
        feat_growth_3: "MySQL & SQLite relational schema design",
        feat_growth_4: "SQL query optimization & data integrity",
        feat_growth_5: "Wireframing & UI/UX collaboration in Figma",
        feat_growth_6: "Technical SEO & structured metadata",
        feat_growth_7: "Git, GitHub, Composer, NPM, Vite & Postman",

        plan_leadership_tag: "Global Opportunities",
        plan_leadership_title: "Remote & EU Relocation",
        plan_leadership_desc: "Prepared for international engineering teams and relocation to Europe.",
        feat_lead_1: "Open to Remote full-stack & backend roles",
        feat_lead_2: "Open to Relocation / Visa sponsorship (EU)",
        feat_lead_3: "Target hubs: Netherlands, Germany & Europe",
        feat_lead_4: "English (Professional Working Proficiency)",
        feat_lead_5: "Arabic (Native)",
        feat_lead_6: "Portfolio: eahmedalsorori.vercel.app",
        feat_lead_7: "LinkedIn: linkedin.com/in/eahmed-alsorori",

        per_month: "• 3+ Yrs",
        subscribe_btn: "Get In Touch",

        ads_plans_heading: "Verified Profiles & Direct Channels",
        ads_plans_subheading: "Review code repositories, project architecture, and professional background",
        silver_table_title: "Engineering Profiles",
        silver_table_sub: "Code, architecture & career overview",
        gold_table_title: "Direct Contact Channels",
        gold_table_sub: "Email, phone & instant messaging",

        th_duration: "Channel",
        th_price: "Handle / Details",
        th_reach: "Status",

        d_3days: "Portfolio",
        d_5days: "LinkedIn",
        d_7days: "GitHub",
        d_10days: "Primary Email",
        d_15days: "Secondary Email",
        d_20days: "Phone / Call",
        d_30days: "WhatsApp",

        custom_package_note: "📌 Portfolio: https://eahmedalsorori.vercel.app/ | LinkedIn: https://www.linkedin.com/in/eahmed-alsorori",
        cta_title: "Let’s Connect on Remote or European Opportunities",
        cta_subtitle: "Reach out directly via email, LinkedIn, or the contact form for interviews and engineering roles.",

        // About Section
        "about.hero.badge": "About Me",
        "about.hero.title": "Ahmed Abdullah Al-Sorori — Full-Stack Web Developer",
        "about.hero.description": "B.Sc. in Computer Science with 3+ years of hands-on experience building scalable web applications, RESTful APIs, and relational MySQL databases. Open to Remote & Relocation to Europe.",
        "about.story.title": "Engineering Background & Approach",
        "about.story.p1": "I am a Full-Stack Web Developer and Software Engineer holding a Bachelor of Science in Computer Science (2020–2024) with 3+ years of experience designing, building, and deploying web applications using PHP (OOP), Laravel, Livewire, JavaScript, Tailwind CSS, and MySQL.",
        "about.story.p2": "My work spans multi-vendor marketplaces, healthcare platforms, booking portals, and custom CMS dashboards with automated static HTML generation, dynamic SEO metadata, XML sitemaps, and automated database backups.",
        "about.stats.projects": "Years Experience",
        "about.stats.clients": "Core Stack Mastery",
        "about.stats.years": "EU & Remote Ready",
        "about.box.title": "Why International Teams Consider Me",
        "about.box.point1": "Strong CS foundation in algorithms, data structures, and relational database design.",
        "about.box.point2": "Practical full-stack experience with PHP (OOP), Laravel, Livewire, JavaScript, and MySQL.",
        "about.box.point3": "Ready for remote collaboration or relocation/visa sponsorship in Europe (Netherlands, Germany, EU).",
        "about.values.mainTitle": "Focus, Standards & Goals",
        "about.values.mainSub": "How I approach software engineering and global opportunities",
        "about.values.visionTitle": "European & Remote Goal",
        "about.values.visionDesc": "Join an international engineering team in a remote role or relocate to Europe (Netherlands, Germany, EU) to build reliable web products.",
        "about.values.missionTitle": "Technical Execution",
        "about.values.missionDesc": "Write clean, maintainable code, design normalized MySQL schemas, optimize queries, and ship responsive interfaces.",
        "about.values.valuesTitle": "Communication & Reliability",
        "about.values.valuesDesc": "Clear asynchronous communication, ownership from wireframing to production, and continuous learning (including TypeScript & software engineering fundamentals).",

        // Contact Section
        "contact.hero.badge": "Contact",
        "contact.hero.title": "Get in Touch With Ahmed Al-Sorori",
        "contact.hero.description": "Open to international remote roles, relocation/visa sponsorship to Europe (Netherlands, Germany, EU), and full-stack engineering inquiries.",
        "contact.info.title": "Contact Details",
        "contact.info.sub": "Connect directly via email, LinkedIn, GitHub, or phone",
        "contact.info.phone": "Phone & WhatsApp",
        "contact.info.email": "Email Address",
        "contact.info.address": "Location & Mobility",
        "contact.info.github": "GitHub",
        "contact.info.github_value": "github.com/eahmedalsorori",
        "contact.info.linkedin": "LinkedIn",
        "contact.info.linkedin_value": "linkedin.com/in/eahmed-alsorori",
        "contact.info.address_value": "Sana'a, Yemen — Open to Remote & Relocation to Europe",
        "contact.info.hours": "Availability",
        "contact.info.hours_value": "Open to Remote & EU Relocation Opportunities",
        "contact.form.title": "Send a Direct Message",
        "contact.form.name": "Full Name",
        "contact.form.name_ph": "Enter your name",
        "contact.form.email": "Email Address",
        "contact.form.email_ph": "ahmedalsarori881@gmail.com",
        "contact.form.phone": "Phone / WhatsApp",
        "contact.form.phone_ph": "+967 772 223 904",
        "contact.form.service": "Opportunity / Inquiry Type",
        "contact.form.service_select": "Select an option...",
        "contact.form.service_web": "Remote Full-Stack / Software Engineer Role",
        "contact.form.service_marketing": "Relocation / Visa Sponsorship (Europe / EU)",
        "contact.form.service_ads": "Full-Stack Web & MySQL System Project",
        "contact.form.service_design": "Frontend / UI & Technical SEO",
        "contact.form.service_other": "General Inquiry",
        "contact.form.message": "Message Details",
        "contact.form.message_ph": "Share details about the role, company, relocation timeline, or project...",
        "contact.form.submit": "Send Message"
    },

    ar: {
        doc_title: "أحمد عبدالله السروري | مطور ويب شامل ومهندس برمجيات",
        logo: "أحمد السروري",
        name_logo: "أحمد السروري",
        site_logo: "أحمد السروري",
        startProj: "تواصل معي",
        btn_start_project: "← تواصل معي",
        btn_lang: "EN",

        // القائمة الرئيسية
        home: "الرئيسية",
        services: "الخدمات",
        works: "معرض الأعمال",
        package: "المهارات",
        about: "من أنا",
        contact: "تواصل معي",
        nav_home: "الرئيسية",
        m_nav_home: "الرئيسية",
        nav_services: "الخدمات",
        m_nav_services: "الخدمات",
        nav_works: "معرض الأعمال",
        m_nav_works: "معرض الأعمال",
        nav_packages: "المهارات",
        m_nav_packages: "المهارات",
        nav_about: "من أنا",
        m_nav_about: "من أنا",
        nav_contact: "تواصل معي",
        m_nav_contact: "تواصل معي",

        // القسم الرئيسي
        badge: "متاح للعمل عن بُعد والانتقال إلى أوروبا (هولندا، ألمانيا، EU)",
        titleGold: "مطور ويب شامل",
        titleMain: "ومهندس برمجيات",
        desc: "بكالوريوس علوم الحاسوب مع خبرة تزيد عن 3 سنوات في بناء تطبيقات الويب وواجهات البرمجة وقواعد البيانات العلائقية باستخدام PHP و Laravel و Livewire و JavaScript و Tailwind CSS و MySQL، ومتاح للعمل عن بُعد والانتقال إلى أوروبا.",
        btnStartNow: "تواصل معي الآن",
        growth: "الخبرة",
        s1: "سنوات خبرة (+3)",
        s2: "أنظمة ومنصات",
        s3: "عمل عن بُعد وأوروبا",

        // الثيمات
        theme_king_name_themes: "المظهر",
        theme_name_themes: "المظهر",
        theme_light: "فاتح ⚪",
        theme_light_modern: "فاتح عصري 🔵",
        theme_dark: "داكن ⚫",
        theme_dark_modern: "داكن عصري 🟣",
        theme_gold_luxury: "ذهبي فاخر 🟡",
        phone_theme_king_name_themes: "🎨",
        phone_theme_name_themes: "🎨",
        phone_theme_name_light: "فاتح ⚪",
        phone_theme_name_light_modern: "فاتح عصري 🔵",
        phone_theme_name_dark: "داكن ⚫",
        phone_theme_name_dark_modern: "داكن عصري 🟣",
        phone_theme_name_gold_luxury: "ذهبي فاخر 🟡",

        // العناوين والفلترة
        works_badge: "معرض الأعمال الهندسية",
        works_title: "منصات ويب وأنظمة قواعد بيانات متكاملة",
        works_desc: "نماذج مختارة من تطبيقات الويب، الأسواق متعددة البائعين، المنصات الصحية، لوحات التحكم المخصصة، وتحسين محركات البحث التقني.",
        filter_all: "الكل",
        filter_marketing: "صلاحيات RBAC",
        filter_ads: "المنصات الصحية والحجز",
        filter_web: "منصات الويب ولوحات CMS",
        filter_seo: "تحسين SEO التقني",

        // البادجات والأزرار
        badge_social_mgmt: "متجر وصلاحيات RBAC",
        badge_web_dev: "تطوير ويب شامل",
        badge_paid_ads: "منصة صحية",
        badge_ecom: "تجارة إلكترونية",
        badge_seo: "تحسين SEO التقني",
        order_now: "عرض التفاصيل ←",

        works_hero_badge: "نظرة على المشاريع والهندسة",
        works_hero_title: "أنظمة وتطبيقات ويب مبنية بمعايير واضحة",
        works_hero_subtitle: "تركيز على الكود النظيف، قواعد البيانات العلائقية المنظمة، صلاحيات الوصول، والواجهات المتجاوبة.",
        works_hero_img_tag: "هندسة ويب قابلة للتوسع",
        works_feat_1: "كود نظيف وقابل للصيانة",
        works_feat_2: "أداء MySQL وواجهات متجاوبة",

        // نصوص المشاريع
        p1_title: "منصة تجارة إلكترونية متعددة البائعين",
        p1_item1: "صلاحيات وصول RBAC دقيقة للمسؤولين والتجار والعملاء.",
        p1_item2: "إدارة مستقلة للمتاجر والمنتجات وعمليات الطلب.",
        p1_item3: "مبنية بـ Laravel و Livewire و Tailwind CSS و MySQL.",
        p1_tag: "متجر وصلاحيات RBAC",

        p2_title: "منصة مؤسسية ديناميكية ولوحة تحكم CMS مخصصة",
        p2_desc: "لوحة إدارة مخصصة تتضمن توليد صفحات HTML ثابتة تلقائياً، إدارة وسوم SEO الديناميكية، مزامنة XML Sitemap، والنسخ الاحتياطي التلقائي لقواعد البيانات.",
        p2_tag: "لوحة CMS و SEO",

        p3_title: "منصة بنك الدم الرقمي اليمني",
        p3_desc: "منصة ويب صحية مركزية مدعومة بقاعدة بيانات علائقية MySQL لربط المتبرعين والمستشفيات والطلبات العاجلة بشكل فوري.",
        p3_tag: "منصة صحية",

        p4_title: "بوابة حجز ومواعيد عيادات الأسنان",
        p4_desc: "بوابة متجاوبة لتنظيم مواعيد المرضى وعرض الخدمات الطبية مع تسهيل إجراءات الحجز والتنبيهات.",
        p4_tag: "بوابة حجز",

        p5_title: "أنظمة وواجهات التجارة الإلكترونية",
        p5_desc: "واجهات متاجر وعرض منتجات سريعة ومتجاوبة بتنظيم واضح للكتالوج وتجربة تصفح سلسة.",
        p5_tag: "تجارة إلكترونية",

        p6_title: "تطوير الويب الشامل والعمل عن بُعد",
        p6_desc: "تسليم حلول ويب متكاملة من النماذج الأولية في Figma وحتى النشر باستخدام Git و GitHub و Composer و NPM و Vite و Postman.",
        p6_modal_desc: "التعاون مع فرق العمل عن بُعد لتسليم تطبيقات ويب موثقة وقابلة للصيانة مع تحسين استعلامات SQL وواجهات متجاوبة.",
        p6_ft1: "نماذج Figma وواجهات متجاوبة بـ Tailwind CSS و Bootstrap 5.",
        p6_ft2: "برمجة خلفية بـ PHP (OOP) و Laravel و Livewire و RESTful APIs.",
        p6_ft3: "تصميم قواعد بيانات MySQL و SQLite وأتمتة النسخ الاحتياطي.",
        p6_ft4: "إدارة الإصدارات عبر Git/GitHub وسير عمل النشر.",
        view_details: "تفاصيل المشروع",

        p7_title: "تحسين محركات البحث التقني والأداء",
        p7_desc: "تحسين قابلية الأرشفة والأداء عبر البيانات المنظمة ووسوم Open Graph وخرائط XML والتخزين المؤقت وتحسين الموارد.",
        p7_tag: "تحسين SEO التقني",

        // النافذة المنبثقة
        modal_features_title: "أبرز الجوانب التقنية",
        modal_order_now: "تواصل بخصوص هذا المشروع",
        modal_close: "إغلاق",
        p1_modal_desc: "تصميم سوق إلكتروني يدعم صلاحيات الوصول RBAC للمسؤولين والتجار والعملاء مع قاعدة بيانات MySQL منظمة.",
        p2_modal_desc: "بناء منصة ولوحة تحكم مخصصة مع توليد HTML الثابت، إدارة وسوم SEO، مزامنة Sitemap، والنسخ الاحتياطي التلقائي.",
        p3_modal_desc: "تطوير منصة صحية بقاعدة بيانات MySQL لتسهيل ربط المتبرعين والمستشفيات والطلبات العاجلة.",
        p5_modal_desc: "تطوير واجهات متاجر وعرض منتجات سريعة ومتجاوبة مع تنظيم واضح للأقسام والطلبات.",
        p7_modal_desc: "تطبيق أساسيات SEO التقني بما في ذلك البيانات المنظمة، روابط canonical، مزامنة Sitemaps، وتحسين سرعة التحميل.",

        // الفوتر
        footer_desc: "مطور ويب شامل ومهندس برمجيات (بكالوريوس علوم الحاسوب) بخبرة تزيد عن 3 سنوات في PHP و Laravel و Livewire و JavaScript و Tailwind CSS و MySQL، ومتاح للعمل عن بُعد والانتقال إلى أوروبا.",
        footer_title_links: "روابط سريعة",
        footer_title_services: "التقنيات الأساسية",
        f_service_1: "PHP (OOP) و Laravel و Livewire",
        f_service_2: "MySQL و SQLite وتحسين الاستعلامات",
        f_service_3: "JavaScript و Tailwind و Bootstrap 5",
        f_service_4: "RESTful APIs و RBAC و SEO التقني",
        footer_title_newsletter: "التواصل المباشر",
        footer_newsletter_text: "متاح للفرص عن بُعد والانتقال إلى أوروبا ومشاريع تطوير الويب الشامل.",
        footer_btn_subscribe: "إرسال",
        footer_copyright: "© 2026 أحمد عبدالله السروري. جميع الحقوق محفوظة.",

        // المهارات والفرص الدولية
        pricing_badge: "الفرص الدولية والانتقال إلى أوروبا",
        pricing_title: "جاهز للعمل عن بُعد والانتقال إلى أوروبا",
        pricing_subtitle: "أستهدف فرص مطور ويب شامل ومهندس برمجيات (عمل عن بُعد أو انتقال / كفالة فيزا في هولندا وألمانيا والاتحاد الأوروبي).",
        monthly_plans_heading: "المحاور الهندسية الأساسية",
        monthly_plans_subheading: "(بكالوريوس علوم الحاسوب • خبرة عملية +3 سنوات)",

        plan_startup_tag: "البرمجة الخلفية و APIs",
        plan_startup_title: "PHP و Laravel و Livewire",
        plan_startup_desc: "منطق تطبيقات قابل للتوسع، RESTful APIs، هيكلة MVC، وصلاحيات RBAC.",
        feat_1: "برمجة كائنية PHP (OOP) وهيكلة MVC",
        feat_2: "تطوير تفاعلي بـ Laravel و Livewire",
        feat_3: "تصميم وربط RESTful APIs",
        feat_4: "صلاحيات الوصول المبنية على الأدوار RBAC",
        feat_5: "لوحات تحكم CMS مخصصة",
        feat_6: "نسخ احتياطي تلقائي وتخزين مؤقت",

        most_popular: "التخصص الأساسي 🔥",
        plan_growth_tag: "تطوير شامل",
        plan_growth_title: "الواجهات وقواعد البيانات",
        plan_growth_desc: "واجهات متجاوبة مقترنة بقواعد بيانات علائقية منظمة.",
        feat_growth_1: "JavaScript (ES6+) و HTML5 و CSS3",
        feat_growth_2: "واجهات متجاوبة بـ Tailwind CSS و Bootstrap 5",
        feat_growth_3: "تصميم قواعد بيانات MySQL و SQLite",
        feat_growth_4: "تحسين استعلامات SQL وضمان تكامل البيانات",
        feat_growth_5: "تصميم النماذج الأولية والواجهات في Figma",
        feat_growth_6: "تحسين محركات البحث التقني SEO",
        feat_growth_7: "Git و GitHub و Composer و NPM و Vite و Postman",

        plan_leadership_tag: "التوجه الدولي",
        plan_leadership_title: "العمل عن بُعد وأوروبا",
        plan_leadership_desc: "جاهز للفرق الهندسية الدولية والانتقال إلى أوروبا.",
        feat_lead_1: "متاح لأدوار Full-Stack والبرمجة عن بُعد",
        feat_lead_2: "متاح للانتقال / كفالة الفيزا (أوروبا)",
        feat_lead_3: "الوجهات المستهدفة: هولندا وألمانيا وأوروبا",
        feat_lead_4: "الإنجليزية (إجادة عملية مهنية)",
        feat_lead_5: "العربية (اللغة الأم)",
        feat_lead_6: "الموقع: eahmedalsorori.vercel.app",
        feat_lead_7: "لينكدإن: linkedin.com/in/eahmed-alsorori",

        per_month: "• +3 سنوات",
        subscribe_btn: "تواصل معي",

        ads_plans_heading: "الحسابات وقنوات التواصل المباشرة",
        ads_plans_subheading: "استعراض المشاريع والملف المهني وقنوات التواصل",
        silver_table_title: "الملفات التقنية والمهنية",
        silver_table_sub: "البرمجيات والخبرات",
        gold_table_title: "قنوات التواصل المباشر",
        gold_table_sub: "البريد والهاتف والرسائل",

        th_duration: "القناة",
        th_price: "الرابط / التفاصيل",
        th_reach: "الحالة",

        d_3days: "الموقع الشخصي",
        d_5days: "لينكدإن",
        d_7days: "جيت هب",
        d_10days: "البريد الأساسي",
        d_15days: "البريد البديل",
        d_20days: "الاتصال المباشر",
        d_30days: "واتساب",

        custom_package_note: "📌 الموقع: https://eahmedalsorori.vercel.app/ | لينكدإن: https://www.linkedin.com/in/eahmed-alsorori",
        cta_title: "لنتواصل بخصوص الفرص عن بُعد أو الانتقال إلى أوروبا",
        cta_subtitle: "تواصل مباشرة عبر البريد أو لينكدإن أو نموذج التواصل للفرص الهندسية والمقابلات.",

        // صفحة من أنا
        "about.hero.badge": "من أنا",
        "about.hero.title": "أحمد عبدالله السروري — مطور ويب شامل",
        "about.hero.description": "بكالوريوس علوم الحاسوب مع خبرة تزيد عن 3 سنوات في بناء تطبيقات الويب وواجهات البرمجة وقواعد البيانات العلائقية MySQL، ومتاح للعمل عن بُعد والانتقال إلى أوروبا.",
        "about.story.title": "الخلفية الهندسية والمنهجية",
        "about.story.p1": "أنا مطور ويب شامل ومهندس برمجيات حاصل على بكالوريوس علوم الحاسوب (2020–2024) مع خبرة تزيد عن 3 سنوات في تصميم وبناء ونشر تطبيقات الويب باستخدام PHP و Laravel و Livewire و JavaScript و Tailwind CSS و MySQL.",
        "about.story.p2": "تشمل أعمالي أسواقاً متعددة البائعين، ومنصات صحية، وبوابات حجز، ولوحات تحكم مخصصة مع توليد HTML الثابت تلقائياً، وإدارة وسوم SEO الديناميكية، ومزامنة Sitemap، والنسخ الاحتياطي التلقائي.",
        "about.stats.projects": "سنوات خبرة",
        "about.stats.clients": "تقنيات متكاملة",
        "about.stats.years": "عن بُعد وأوروبا",
        "about.box.title": "لماذا أنا مناسب للفرق الدولية",
        "about.box.point1": "أساس قوي في علوم الحاسوب والخوارزميات وهياكل البيانات وقواعد البيانات العلائقية.",
        "about.box.point2": "خبرة عملية في PHP و Laravel و Livewire و JavaScript و Tailwind CSS و MySQL.",
        "about.box.point3": "جاهز للعمل عن بُعد أو الانتقال إلى أوروبا (هولندا، ألمانيا، الاتحاد الأوروبي).",
        "about.values.mainTitle": "التركيز والمعايير والأهداف",
        "about.values.mainSub": "منهجيتي في هندسة البرمجيات والفرص الدولية",
        "about.values.visionTitle": "الهدف الأوروبي والدولي",
        "about.values.visionDesc": "الانضمام لفريق هندسي دولي عن بُعد أو الانتقال إلى أوروبا (هولندا، ألمانيا، EU) لبناء منتجات ويب موثوقة.",
        "about.values.missionTitle": "التنفيذ التقني",
        "about.values.missionDesc": "كتابة كود نظيف وقابل للصيانة، وتصميم قواعد بيانات MySQL منظمة، وتحسين الاستعلامات والواجهات.",
        "about.values.valuesTitle": "التواصل والالتزام",
        "about.values.valuesDesc": "تواصل واضح عن بُعد، ومتابعة المشروع من النماذج الأولية وحتى النشر، وتطوير مستمر للمهارات.",

        // صفحة التواصل
        "contact.hero.badge": "تواصل معي",
        "contact.hero.title": "تواصل مع أحمد السروري",
        "contact.hero.description": "متاح للفرص الدولية والعمل عن بُعد والانتقال إلى أوروبا (هولندا، ألمانيا، EU) والاستفسارات الهندسية.",
        "contact.info.title": "معلومات التواصل",
        "contact.info.sub": "تواصل مباشرة عبر البريد أو لينكدإن أو جيت هب أو الهاتف",
        "contact.info.phone": "الهاتف وواتساب",
        "contact.info.email": "البريد الإلكتروني",
        "contact.info.address": "الموقع والجاهزية",
        "contact.info.github": "جيت هب",
        "contact.info.github_value": "github.com/eahmedalsorori",
        "contact.info.linkedin": "لينكدإن",
        "contact.info.linkedin_value": "linkedin.com/in/eahmed-alsorori",
        "contact.info.address_value": "صنعاء، اليمن — متاح للعمل عن بُعد والانتقال إلى أوروبا",
        "contact.info.hours": "الجاهزية",
        "contact.info.hours_value": "متاح للفرص عن بُعد والانتقال إلى أوروبا",
        "contact.form.title": "أرسل رسالة مباشرة",
        "contact.form.name": "الاسم الكامل",
        "contact.form.name_ph": "أدخل اسمك",
        "contact.form.email": "البريد الإلكتروني",
        "contact.form.email_ph": "ahmedalsarori881@gmail.com",
        "contact.form.phone": "الهاتف / واتساب",
        "contact.form.phone_ph": "+967 772 223 904",
        "contact.form.service": "نوع الفرصة أو الاستفسار",
        "contact.form.service_select": "اختر الخيار...",
        "contact.form.service_web": "وظيفة مطور ويب شامل / مهندس برمجيات عن بُعد",
        "contact.form.service_marketing": "فرصة انتقال / كفالة فيزا إلى أوروبا",
        "contact.form.service_ads": "مشروع تطوير ويب وقواعد بيانات MySQL",
        "contact.form.service_design": "واجهات أمامية و SEO تقني",
        "contact.form.service_other": "استفسار عام",
        "contact.form.message": "تفاصيل الرسالة",
        "contact.form.message_ph": "اكتب تفاصيل الوظيفة أو الشركة أو موعد الانتقال أو المشروع...",
        "contact.form.submit": "إرسال الرسالة"
    }
};

// ==========================================
// 2. Theme System
// ==========================================
function toggleThemeMenu(menuId = 'theme-menu-desktop', event = null) {
    if (event) event.stopPropagation();
    const targetMenu = document.getElementById(menuId);
    if (!targetMenu) return;

    closeAllThemeMenus(targetMenu);
    targetMenu.classList.toggle('hidden');
}

function changeTheme(themeName, themeKey) {
    const body = document.body;

    body.classList.remove(...THEMES);
    body.classList.add(themeName);

    if (themeKey) {
        const localizedLabel = (translations[currentLang] && translations[currentLang][themeKey]) || themeKey;
        document.querySelectorAll('.current-theme-label, #current-theme-label').forEach(elem => {
            elem.textContent = localizedLabel;
            elem.setAttribute('data-i18n', themeKey);
        });
        localStorage.setItem('app_theme_label_key', themeKey);
        localStorage.setItem('app_theme_label', localizedLabel);
    }

    closeAllThemeMenus();
    localStorage.setItem('app_theme', themeName);
}

function closeAllThemeMenus(exceptMenu = null) {
    document.querySelectorAll('[id^="theme-menu"]').forEach(menu => {
        if (menu !== exceptMenu) {
            menu.classList.add('hidden');
        }
    });
}

// ==========================================
// 3. Mobile Menu
// ==========================================
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const iconBars = document.getElementById('menu-icon-bars');
    const iconClose = document.getElementById('menu-icon-close');

    if (!mobileMenu) return;

    const isHidden = mobileMenu.classList.toggle('hidden');

    if (iconBars && iconClose) {
        iconBars.classList.toggle('hidden', !isHidden);
        iconClose.classList.toggle('hidden', isHidden);
    }
}

// ==========================================
// 4. Unified Translation System
// ==========================================
function updateLanguage(lang) {
    const targetLang = translations[lang] ? lang : 'en';
    currentLang = targetLang;
    localStorage.setItem('app_lang', targetLang);
    localStorage.setItem('preferred_language', targetLang);

    const html = document.documentElement;
    html.setAttribute('lang', targetLang);
    html.setAttribute('dir', targetLang === 'ar' ? 'rtl' : 'ltr');

    const langBtnText = document.querySelector('.lang-text') || document.getElementById('lang-btn-text');
    if (langBtnText && translations[targetLang]['btn_lang']) {
        langBtnText.innerText = translations[targetLang]['btn_lang'];
    }

    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (translations[targetLang] && translations[targetLang][key]) {
            if (elem.tagName === 'INPUT' || elem.tagName === 'TEXTAREA') {
                elem.placeholder = translations[targetLang][key];
            } else {
                elem.innerText = translations[targetLang][key];
            }
        }
    });

    const data = translations[targetLang];
    if (data) {
        const setElementText = (id, textKey) => {
            const el = document.getElementById(id);
            if (el && data[textKey]) el.innerText = data[textKey];
        };

        setElementText('site-logo', 'logo');
        setElementText('btn-start-project', 'startProj');
        setElementText('nav-home', 'home');
        setElementText('nav-services', 'services');
        setElementText('nav-works', 'works');
        setElementText('nav-package', 'package');
        setElementText('nav_about', 'about');
        setElementText('nav-contact', 'contact');
        setElementText('btn-hero-contact', 'contact');
        setElementText('badge-text', 'badge');
        setElementText('hero-title-gold', 'titleGold');
        setElementText('hero-title-main', 'titleMain');
        setElementText('hero-desc', 'desc');
        setElementText('btn-hero-start-text', 'btnStartNow');
        setElementText('card-growth-title', 'growth');
        setElementText('stat-project', 's1');
        setElementText('stat-client', 's2');
        setElementText('stat-campaign', 's3');
    }

    const modal = document.getElementById('projectModal');
    if (modal && !modal.classList.contains('hidden') && activeProjectId) {
        openProjectModal(activeProjectId);
    }

    const savedThemeKey = localStorage.getItem('app_theme_label_key') || 'theme_light';
    document.querySelectorAll('.current-theme-label, #current-theme-label').forEach(label => {
        if (translations[targetLang][savedThemeKey]) {
            label.textContent = translations[targetLang][savedThemeKey];
        }
    });
}

function toggleLanguage() {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    updateLanguage(newLang);
}

// ==========================================
// 5. Project Filter
// ==========================================
function filterProjects(category, btnElement) {
    const cards = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        btn.classList.remove('active-filter', 'bg-amber-500', 'text-white', 'border-amber-500', 'shadow-sm');
        btn.classList.add('border-gray-200', 'dark:border-gray-800', 'custom-text');
    });

    const activeBtn = btnElement || (window.event && window.event.currentTarget);
    if (activeBtn) {
        activeBtn.classList.add('active-filter', 'bg-amber-500', 'text-white', 'border-amber-500', 'shadow-sm');
        activeBtn.classList.remove('border-gray-200', 'dark:border-gray-800', 'custom-text');
    }

    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category || card.classList.contains(category)) {
            card.style.display = 'flex';
            card.classList.remove('hidden');
        } else {
            card.style.display = 'none';
            card.classList.add('hidden');
        }
    });
}

// ==========================================
// 6. Project Modal
// ==========================================
const projectsData = {
    p1: {
        badgeKey: "badge_social_mgmt",
        titleKey: "p1_title",
        descKey: "p1_modal_desc",
        image: "assets/img/profile/Marctplase.png",
        featuresKey: ["p1_item1", "p1_item2", "p1_item3"]
    },
    p2: {
        badgeKey: "badge_web_dev",
        titleKey: "p2_title",
        descKey: "p2_modal_desc",
        image: "assets/img/Pic.png",
        featuresKey: ["p6_ft2", "p6_ft3", "p7_desc"]
    },
    p3: {
        badgeKey: "badge_paid_ads",
        titleKey: "p3_title",
        descKey: "p3_modal_desc",
        image: "assets/img/profile/bloods.png",
        featuresKey: ["p6_ft2", "p6_ft3", "p6_ft1"]
    },
    p5: {
        badgeKey: "badge_ecom",
        titleKey: "p5_title",
        descKey: "p5_modal_desc",
        image: "assets/img/profile/store.png",
        featuresKey: ["p6_ft1", "p6_ft2", "p6_ft3"]
    },
    p6: {
        badgeKey: "badge_web_dev",
        titleKey: "p6_title",
        descKey: "p6_modal_desc",
        image: "assets/img/Pic.png",
        featuresKey: ["p6_ft1", "p6_ft2", "p6_ft3", "p6_ft4"]
    },
    p7: {
        badgeKey: "badge_seo",
        titleKey: "p7_title",
        descKey: "p7_modal_desc",
        image: "assets/img/Pic.png",
        featuresKey: ["p7_desc", "p6_ft3", "p6_ft4"]
    }
};

function openProjectModal(projectId) {
    activeProjectId = projectId;
    const project = projectsData[projectId];
    if (!project) return;

    const langTrans = translations[currentLang] || translations['en'];

    const imgEl = document.getElementById('modalImage');
    const badgeEl = document.getElementById('modalBadge');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDescription');

    if (imgEl) imgEl.src = project.image;
    if (badgeEl) badgeEl.textContent = langTrans[project.badgeKey] || "";
    if (titleEl) titleEl.textContent = langTrans[project.titleKey] || "";
    if (descEl) descEl.textContent = langTrans[project.descKey] || langTrans[project.titleKey];

    const featuresList = document.getElementById('modalFeatures');
    if (featuresList) {
        featuresList.innerHTML = '';
        project.featuresKey.forEach(ftKey => {
            const text = langTrans[ftKey] || ftKey;
            const li = document.createElement('li');
            li.className = "flex items-center gap-2";
            li.innerHTML = `<span class="text-amber-500 font-bold">✓</span> <span>${text}</span>`;
            featuresList.appendChild(li);
        });
    }

    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal() {
    activeProjectId = null;
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// ==========================================
// 7. Packages & Contact Actions
// ==========================================
function selectPackage(topicName) {
    const isAr = currentLang === 'ar';
    const message = isAr
        ? `مرحباً أحمد، أود التواصل بخصوص (${topicName}) عبر موقعك ${SITE_URL} وحساب لينكدإن ${LINKEDIN_URL}.`
        : `Hello Ahmed, I would like to connect regarding (${topicName}) via ${SITE_URL} and ${LINKEDIN_URL}.`;

    const phoneNumber = "967737762223";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

function switchBillingCycle(billingCycle) {
    const monthlyPrices = document.querySelectorAll('.price-monthly');
    const yearlyPrices = document.querySelectorAll('.price-yearly');
    const toggleBtns = document.querySelectorAll('.billing-toggle-btn');

    toggleBtns.forEach(btn => btn.classList.remove('active', 'bg-amber-500', 'text-white'));

    if (billingCycle === 'yearly') {
        monthlyPrices.forEach(el => el.classList.add('hidden'));
        yearlyPrices.forEach(el => el.classList.remove('hidden'));
    } else {
        yearlyPrices.forEach(el => el.classList.add('hidden'));
        monthlyPrices.forEach(el => el.classList.remove('hidden'));
    }
}

// ==========================================
// 8. Global Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(currentLang);

    const savedTheme = localStorage.getItem('app_theme') || 'theme-light';
    const savedThemeKey = localStorage.getItem('app_theme_label_key') || 'theme_light';
    changeTheme(savedTheme, savedThemeKey);

    const defaultFilterBtn = document.querySelector('.filter-btn.active-filter');
    if (defaultFilterBtn && typeof filterProjects === 'function') {
        filterProjects('all', defaultFilterBtn);
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('form-name')?.value.trim();
            const email = document.getElementById('form-email')?.value.trim();
            const message = document.getElementById('form-message')?.value.trim();
            const responseBox = document.getElementById('form-response');

            if (!name || !email || !message) {
                if (responseBox) {
                    responseBox.innerText = currentLang === 'ar'
                        ? 'يرجى ملء جميع الحقول المطلوبة.'
                        : 'Please fill in all required fields.';
                    responseBox.className = "mt-4 text-red-500 text-sm font-semibold";
                }
                return;
            }

            if (responseBox) {
                responseBox.innerText = currentLang === 'ar'
                    ? 'جاري إرسال رسالتك...'
                    : 'Sending your message...';
                responseBox.className = "mt-4 text-amber-500 text-sm font-semibold";
            }

            setTimeout(() => {
                if (responseBox) {
                    responseBox.innerText = currentLang === 'ar'
                        ? 'تم استلام رسالتك بنجاح! يمكنك أيضاً التواصل مباشرة عبر ahmedalsarori881@gmail.com أو لينكدإن.'
                        : 'Message received! You can also reach out directly via ahmedalsarori881@gmail.com or LinkedIn.';
                    responseBox.className = "mt-4 text-green-500 text-sm font-semibold";
                }
                contactForm.reset();
            }, 1200);
        });
    }
});

document.addEventListener('click', (e) => {
    const isThemeBtn = e.target.closest('[onclick*="toggleThemeMenu"]');
    const isThemeMenu = e.target.closest('[id^="theme-menu"]');

    if (!isThemeBtn && !isThemeMenu) {
        closeAllThemeMenus();
    }

    const modal = document.getElementById('projectModal');
    if (e.target === modal) {
        closeProjectModal();
    }
});
