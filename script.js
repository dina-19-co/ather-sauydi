// ===== TRANSLATION SYSTEM =====
const translations = {
  ar: {
    // Loading
    'loading.text': 'جاري التحميل...',
    
    // Header
    'nav.home': 'الرئيسية',
    'nav.services': 'الخدمات',
    'nav.pricing': 'الباقات',
    'nav.portfolio': 'أعمالنا',
    'nav.blog': 'المدونة',
    'nav.contact': 'اتصل بنا',
    'nav.cta': 'احصل على استشارة مجانية',
    
    // Hero Section
    'hero.badge': '🚀 الشريك الأمثل لنموك الرقمي',
    'hero.title': 'نحن نصنع',
    'hero.title.highlight': 'الأثر',
    'hero.title.suffix': 'في التسويق الرقمي',
    'hero.description': 'شركة متخصصة في التسويق الرقمي والحلول التقنية المبتكرة. نساعد علامتك التجارية على الوصول لأهدافها وتحقيق نمو استثنائي في السوق السعودي والخليجي',
    'hero.cta.primary': 'ابدأ مشروعك الآن',
    'hero.cta.secondary': 'شاهد أعمالنا',
    'hero.stats.projects.label': 'مشروع ناجح',
    'hero.stats.clients.label': 'عميل راضي',
    'hero.stats.experience.label': 'سنوات خبرة',
    
    // Services Section
    'services.badge': '⚡ خدماتنا المتميزة',
    'services.title': 'خدمات شاملة لنجاح تسويقك الرقمي',
    'services.description': 'نقدم مجموعة متكاملة من الخدمات التسويقية المبتكرة التي تساعد علامتك التجارية على التميز والنمو في السوق الرقمي',
    'services.seo.title': 'تحسين محركات البحث (SEO)',
    'services.seo.description': 'نحسن ترتيب موقعك في نتائج البحث ونزيد حركة الزوار بشكل طبيعي ومستدام',
    'services.ppc.title': 'إعلانات مدفوعة (PPC)',
    'services.ppc.description': 'نصمم حملات إعلانية مستهدفة على جوجل وفيسبوك لتحقيق أعلى عائد استثماري',
    'services.social.title': 'إدارة وسائل التواصل الاجتماعي',
    'services.social.description': 'نبني وندير حضورك على منصات التواصل الاجتماعي بمحتوى جذاب وتفاعلي',
    'services.content.title': 'إنتاج المحتوى الإبداعي',
    'services.content.description': 'فريق مبدع لإنتاج محتوى بصري ومكتوب يجذب جمهورك ويعزز هويتك التجارية',
    'services.analytics.title': 'التحليل والإحصائيات',
    'services.analytics.description': 'نحلل أداء حملاتك ونقدم تقارير مفصلة لقياس النجاح وتحسين النتائج',
    'services.web.title': 'تطوير المواقع الإلكترونية',
    'services.web.description': 'نصمم ونطور مواقع إلكترونية عصرية ومتجاوبة تعكس هوية علامتك التجارية',
    'services.order': 'اطلب الخدمة',
    'services.cta.text': 'هل تحتاج خدمة مخصصة؟',
    'services.cta.button': 'تحدث معنا الآن',
    
    // Features
    'features.seo.1': 'تحسين الكلمات المفتاحية',
    'features.seo.2': 'تحسين المحتوى',
    'features.seo.3': 'بناء الروابط الخارجية',
    'features.ppc.1': 'إعلانات جوجل',
    'features.ppc.2': 'إعلانات فيسبوك',
    'features.ppc.3': 'إعلانات سناب شات',
    'features.social.1': 'إنستغرام وتيك توك',
    'features.social.2': 'تويتر ولينكد إن',
    'features.social.3': 'يوتيوب وسناب شات',
    'features.content.1': 'التصميم الجرافيكي',
    'features.content.2': 'إنتاج الفيديو',
    'features.content.3': 'كتابة المحتوى',
    'features.analytics.1': 'تحليل البيانات',
    'features.analytics.2': 'تقارير مفصلة',
    'features.analytics.3': 'قياس الأداء',
    'features.web.1': 'تصميم متجاوب',
    'features.web.2': 'تجربة مستخدم مثلى',
    'features.web.3': 'تحسين السرعة',
    
    // Pricing Section
    'pricing.badge': '💎 باقات الأسعار',
    'pricing.title': 'اختر الباقة المناسبة لأهدافك',
    'pricing.description': 'باقات مرنة ومصممة خصيصاً لتناسب جميع أحجام الأعمال، من الشركات الناشئة إلى المؤسسات الكبرى',
    'pricing.currency': 'ريال',
    'pricing.monthly': 'شهرياً',
    'pricing.popular': 'الأكثر شعبية',
    'pricing.choose': 'اختر هذه الباقة',
    
    // Packages
    'package.basic.name': 'أساسي',
    'package.basic.desc': 'مثالي للشركات الناشئة والأعمال الصغيرة',
    'package.basic.feature.1': 'إدارة منصة واحدة من وسائل التواصل',
    'package.basic.feature.2': '10 منشورات شهرياً',
    'package.basic.feature.3': 'تصاميم جرافيكية أساسية',
    'package.basic.feature.4': 'تقرير شهري مبسط',
    'package.basic.feature.5': 'دعم فني عبر الواتساب',
    
    'package.flexible.name': 'مرن',
    'package.flexible.desc': 'للشركات التي تحتاج مرونة أكثر',
    'package.flexible.feature.1': 'إدارة منصتين من وسائل التواصل',
    'package.flexible.feature.2': '20 منشور شهرياً',
    'package.flexible.feature.3': 'تصاميم جرافيكية متقدمة',
    'package.flexible.feature.4': 'حملة إعلانية واحدة شهرياً',
    'package.flexible.feature.5': 'تقرير أداء شهري',
    'package.flexible.feature.6': 'دعم فني على مدار الساعة',
    
    'package.silver.name': 'فضي',
    'package.silver.desc': 'الخيار الأمثل للشركات المتوسطة',
    'package.silver.feature.1': 'إدارة 3 منصات من وسائل التواصل',
    'package.silver.feature.2': '30 منشور شهرياً',
    'package.silver.feature.3': 'إنتاج فيديوهات قصيرة (5 شهرياً)',
    'package.silver.feature.4': 'حملتان إعلانيتان شهرياً',
    'package.silver.feature.5': 'تحسين محركات البحث الأساسي',
    'package.silver.feature.6': 'تقارير أداء مفصلة',
    'package.silver.feature.7': 'استشارات تسويقية شهرية',
    
    'package.gold.name': 'ذهبي',
    'package.gold.desc': 'الباقة الأكثر شعبية للشركات الطموحة',
    'package.gold.feature.1': 'إدارة جميع منصات التواصل الاجتماعي',
    'package.gold.feature.2': '50 منشور شهرياً عالي الجودة',
    'package.gold.feature.3': 'إنتاج فيديوهات احترافية (10 شهرياً)',
    'package.gold.feature.4': '4 حملات إعلانية مستهدفة',
    'package.gold.feature.5': 'تحسين محركات البحث المتقدم',
    'package.gold.feature.6': 'تطوير استراتيجية تسويقية شاملة',
    'package.gold.feature.7': 'مدير حساب مخصص',
    'package.gold.feature.8': 'تقارير أداء أسبوعية مفصلة',
    
    'package.platinum.name': 'بلاتيني',
    'package.platinum.desc': 'الحل الشامل للمؤسسات الكبرى',
    'package.platinum.feature.1': 'حلول تسويقية شاملة ومخصصة',
    'package.platinum.feature.2': 'محتوى غير محدود عالي الجودة',
    'package.platinum.feature.3': 'إنتاج فيديوهات سينمائية',
    'package.platinum.feature.4': 'حملات إعلانية متقدمة ومتعددة المنصات',
    'package.platinum.feature.5': 'تطوير وإدارة موقع إلكتروني',
    'package.platinum.feature.6': 'تحسين محركات البحث الاحترافي',
    'package.platinum.feature.7': 'فريق مخصص بالكامل',
    'package.platinum.feature.8': 'تقارير وتحليلات يومية',
    'package.platinum.feature.9': 'استشارات استراتيجية أسبوعية',
    
    // Portfolio Section
    'portfolio.badge': '🎯 معرض أعمالنا',
    'portfolio.title': 'قصص نجاح حقيقية لعملائنا',
    'portfolio.description': 'اكتشف كيف ساعدنا عملاءنا على تحقيق أهدافهم وتجاوز توقعاتهم من خلال حلولنا التسويقية المبتكرة',
    
    // Blog Section
    'blog.badge': '📝 مدونة أثر',
    'blog.title': 'أحدث المقالات والنصائح التسويقية',
    'blog.description': 'اكتشف أحدث اتجاهات التسويق الرقمي ونصائح الخبراء لتطوير أعمالك وتحقيق النمو المستدام',
    
    // Contact Section
    'contact.badge': '📞 تواصل معنا',
    'contact.title': 'هل أنت مستعد لبدء رحلة نجاحك؟',
    'contact.description': 'تواصل معنا اليوم واحصل على استشارة مجانية لتطوير استراتيجية تسويقية فعالة تحقق أهدافك',
    'contact.form.title': 'أرسل لنا رسالة',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.company': 'اسم الشركة',
    'contact.form.service': 'الخدمة المطلوبة',
    'contact.form.message': 'رسالتك',
    'contact.form.send': 'إرسال الرسالة',
    'contact.form.success': 'تم الإرسال بنجاح!',
    'contact.form.successMessage': 'سنتواصل معك في أقرب وقت ممكن',
    
    // Services List
    'service.seo.name': 'تحسين محركات البحث (SEO)',
    'service.ppc.name': 'إعلانات مدفوعة (PPC)',
    'service.social.name': 'إدارة وسائل التواصل الاجتماعي',
    'service.content.name': 'إنتاج المحتوى الإبداعي',
    'service.analytics.name': 'التحليل والإحصائيات',
    'service.web.name': 'تطوير المواقع الإلكترونية',
    'service.consulting.name': 'استشارة تسويقية',
    'service.other.name': 'أخرى',
    
    // Language
    'language.arabic': 'العربية',
    'language.english': 'English',
  },
  en: {
    // Loading
    'loading.text': 'Loading...',
    
    // Header
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.portfolio': 'Portfolio',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.cta': 'Get Free Consultation',
    
    // Hero Section
    'hero.badge': '🚀 Your Perfect Digital Growth Partner',
    'hero.title': 'We Create',
    'hero.title.highlight': 'Impact',
    'hero.title.suffix': 'in Digital Marketing',
    'hero.description': 'A specialized company in digital marketing and innovative technical solutions. We help your brand reach its goals and achieve exceptional growth in the Saudi and Gulf markets',
    'hero.cta.primary': 'Start Your Project Now',
    'hero.cta.secondary': 'View Our Work',
    'hero.stats.projects.label': 'Successful Projects',
    'hero.stats.clients.label': 'Satisfied Clients',
    'hero.stats.experience.label': 'Years Experience',
    
    // Services Section
    'services.badge': '⚡ Our Distinguished Services',
    'services.title': 'Comprehensive Services for Your Digital Marketing Success',
    'services.description': 'We offer an integrated range of innovative marketing services that help your brand excel and grow in the digital market',
    'services.seo.title': 'Search Engine Optimization (SEO)',
    'services.seo.description': 'We improve your website ranking in search results and increase visitor traffic naturally and sustainably',
    'services.ppc.title': 'Pay-Per-Click Advertising (PPC)',
    'services.ppc.description': 'We design targeted advertising campaigns on Google and Facebook to achieve the highest return on investment',
    'services.social.title': 'Social Media Management',
    'services.social.description': 'We build and manage your presence on social media platforms with engaging and interactive content',
    'services.content.title': 'Creative Content Production',
    'services.content.description': 'A creative team to produce visual and written content that attracts your audience and enhances your brand identity',
    'services.analytics.title': 'Analytics & Statistics',
    'services.analytics.description': 'We analyze your campaign performance and provide detailed reports to measure success and improve results',
    'services.web.title': 'Website Development',
    'services.web.description': 'We design and develop modern and responsive websites that reflect your brand identity',
    'services.order': 'Order Service',
    'services.cta.text': 'Need a custom service?',
    'services.cta.button': 'Talk to us now',
    
    // Features
    'features.seo.1': 'Keyword Optimization',
    'features.seo.2': 'Content Optimization',
    'features.seo.3': 'Link Building',
    'features.ppc.1': 'Google Ads',
    'features.ppc.2': 'Facebook Ads',
    'features.ppc.3': 'Snapchat Ads',
    'features.social.1': 'Instagram & TikTok',
    'features.social.2': 'Twitter & LinkedIn',
    'features.social.3': 'YouTube & Snapchat',
    'features.content.1': 'Graphic Design',
    'features.content.2': 'Video Production',
    'features.content.3': 'Content Writing',
    'features.analytics.1': 'Data Analysis',
    'features.analytics.2': 'Detailed Reports',
    'features.analytics.3': 'Performance Measurement',
    'features.web.1': 'Responsive Design',
    'features.web.2': 'Optimal User Experience',
    'features.web.3': 'Speed Optimization',
    
    // Pricing Section
    'pricing.badge': '💎 Pricing Packages',
    'pricing.title': 'Choose the Right Package for Your Goals',
    'pricing.description': 'Flexible packages designed specifically to suit all business sizes, from startups to large enterprises',
    'pricing.currency': 'SAR',
    'pricing.monthly': 'monthly',
    'pricing.popular': 'Most Popular',
    'pricing.choose': 'Choose This Package',
    
    // Packages
    'package.basic.name': 'Basic',
    'package.basic.desc': 'Perfect for startups and small businesses',
    'package.basic.feature.1': 'Management of one social media platform',
    'package.basic.feature.2': '10 posts per month',
    'package.basic.feature.3': 'Basic graphic designs',
    'package.basic.feature.4': 'Simple monthly report',
    'package.basic.feature.5': 'WhatsApp technical support',
    
    'package.flexible.name': 'Flexible',
    'package.flexible.desc': 'For companies that need more flexibility',
    'package.flexible.feature.1': 'Management of two social media platforms',
    'package.flexible.feature.2': '20 posts per month',
    'package.flexible.feature.3': 'Advanced graphic designs',
    'package.flexible.feature.4': 'One advertising campaign per month',
    'package.flexible.feature.5': 'Monthly performance report',
    'package.flexible.feature.6': '24/7 technical support',
    
    'package.silver.name': 'Silver',
    'package.silver.desc': 'The optimal choice for medium-sized companies',
    'package.silver.feature.1': 'Management of 3 social media platforms',
    'package.silver.feature.2': '30 posts per month',
    'package.silver.feature.3': 'Short video production (5 monthly)',
    'package.silver.feature.4': 'Two advertising campaigns per month',
    'package.silver.feature.5': 'Basic search engine optimization',
    'package.silver.feature.6': 'Detailed performance reports',
    'package.silver.feature.7': 'Monthly marketing consultations',
    
    'package.gold.name': 'Gold',
    'package.gold.desc': 'The most popular package for ambitious companies',
    'package.gold.feature.1': 'Management of all social media platforms',
    'package.gold.feature.2': '50 high-quality posts per month',
    'package.gold.feature.3': 'Professional video production (10 monthly)',
    'package.gold.feature.4': '4 targeted advertising campaigns',
    'package.gold.feature.5': 'Advanced search engine optimization',
    'package.gold.feature.6': 'Comprehensive marketing strategy development',
    'package.gold.feature.7': 'Dedicated account manager',
    'package.gold.feature.8': 'Detailed weekly performance reports',
    
    'package.platinum.name': 'Platinum',
    'package.platinum.desc': 'The comprehensive solution for large enterprises',
    'package.platinum.feature.1': 'Comprehensive and customized marketing solutions',
    'package.platinum.feature.2': 'Unlimited high-quality content',
    'package.platinum.feature.3': 'Cinematic video production',
    'package.platinum.feature.4': 'Advanced multi-platform advertising campaigns',
    'package.platinum.feature.5': 'Website development and management',
    'package.platinum.feature.6': 'Professional search engine optimization',
    'package.platinum.feature.7': 'Fully dedicated team',
    'package.platinum.feature.8': 'Daily reports and analytics',
    'package.platinum.feature.9': 'Weekly strategic consultations',
    
    // Portfolio Section
    'portfolio.badge': '🎯 Our Portfolio',
    'portfolio.title': 'Real Success Stories of Our Clients',
    'portfolio.description': 'Discover how we helped our clients achieve their goals and exceed their expectations through our innovative marketing solutions',
    
    // Blog Section
    'blog.badge': '📝 Athar Blog',
    'blog.title': 'Latest Articles and Marketing Tips',
    'blog.description': 'Discover the latest digital marketing trends and expert tips to develop your business and achieve sustainable growth',
    
    // Contact Section
    'contact.badge': '📞 Contact Us',
    'contact.title': 'Are You Ready to Start Your Success Journey?',
    'contact.description': 'Contact us today and get a free consultation to develop an effective marketing strategy that achieves your goals',
    'contact.form.title': 'Send Us a Message',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.company': 'Company Name',
    'contact.form.service': 'Required Service',
    'contact.form.message': 'Your Message',
    'contact.form.send': 'Send Message',
    'contact.form.success': 'Successfully Sent!',
    'contact.form.successMessage': 'We will contact you as soon as possible',
    
    // Services List
    'service.seo.name': 'Search Engine Optimization (SEO)',
    'service.ppc.name': 'Pay-Per-Click Advertising (PPC)',
    'service.social.name': 'Social Media Management',
    'service.content.name': 'Creative Content Production',
    'service.analytics.name': 'Analytics & Statistics',
    'service.web.name': 'Website Development',
    'service.consulting.name': 'Marketing Consultation',
    'service.other.name': 'Other',
    
    // Language
    'language.arabic': 'العربية',
    'language.english': 'English',
  }
};

// ===== BLOG ARTICLES DATA =====
const blogArticles = {
  1: {
    title: 'أفضل استراتيجيات التسويق الرقمي لعام 2024',
    titleEn: 'Best Digital Marketing Strategies for 2024',
    excerpt: 'تعرف على أحدث الاستراتيجيات التي ستحدث فرقاً في نجاح عملك الرقمي',
    excerptEn: 'Learn about the latest strategies that will make a difference in your digital business success',
    category: 'استراتيجيات التسويق',
    categoryEn: 'Marketing Strategies',
    author: 'أحمد محمد',
    authorEn: 'Ahmed Mohammed',
    date: '15 يناير 2024',
    dateEn: 'January 15, 2024',
    readTime: '5 دقائق قراءة',
    readTimeEn: '5 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3l8ZW58MXx8fHwxNzU2OTE2Mjc3fDA&ixlib=rb-4.1.0&q=80&w=800',
    content: `
      <p>يشهد عالم التسويق الرقمي تطوراً مستمراً، ومع دخولنا عام 2024، هناك استراتيجيات جديدة ومبتكرة يجب على كل صاحب عمل معرفتها واستخدامها لضمان النجاح والتميز في السوق.</p>
      
      <h3>1. التسويق بالذكاء الاصطناعي</h3>
      <p>أصبح الذكاء الاصطناعي جزءاً لا يتجزأ من استراتيجيات التسويق الحديثة. يمكن استخدامه في تحليل سلوك العملاء، توقع احتياجاتهم، وتخصيص المحتوى بشكل أكثر دقة.</p>
      
      <h3>2. المحتوى التفاعلي</h3>
      <p>المحتوى التفاعلي مثل الاستطلاعات، الاختبارات، والألعاب يزيد من مشاركة الجمهور ويحسن من تجربة المستخدم بشكل كبير.</p>
      
      <h3>3. التسويق عبر الفيديو القصير</h3>
      <p>مع نجاح منصات مثل تيك توك وإنستغرام ريلز، أصبح الفيديو القصير وسيلة فعالة جداً للوصول للجمهور المستهدف.</p>
      
      <h3>4. التجارة الاجتماعية</h3>
      <p>دمج التسوق مع وسائل التواصل الاجتماعي يوفر تجربة شراء سلسة ومريحة للعملاء.</p>
      
      <h3>الخلاصة</h3>
      <p>النجاح في التسويق الرقمي يتطلب مواكبة أحدث الاتجاهات والتقنيات. في شركة أثر، نساعدك على تطبيق هذه الاستراتيجيات بشكل فعال لتحقيق أهدافك التسويقية.</p>
    `,
    contentEn: `
      <p>The digital marketing world is constantly evolving, and as we enter 2024, there are new and innovative strategies that every business owner should know and use to ensure success and excellence in the market.</p>
      
      <h3>1. AI-Powered Marketing</h3>
      <p>Artificial Intelligence has become an integral part of modern marketing strategies. It can be used to analyze customer behavior, predict their needs, and customize content more accurately.</p>
      
      <h3>2. Interactive Content</h3>
      <p>Interactive content such as polls, quizzes, and games increases audience engagement and significantly improves user experience.</p>
      
      <h3>3. Short-Form Video Marketing</h3>
      <p>With the success of platforms like TikTok and Instagram Reels, short-form video has become a very effective way to reach your target audience.</p>
      
      <h3>4. Social Commerce</h3>
      <p>Integrating shopping with social media provides a smooth and convenient shopping experience for customers.</p>
      
      <h3>Conclusion</h3>
      <p>Success in digital marketing requires keeping up with the latest trends and technologies. At Athar Company, we help you implement these strategies effectively to achieve your marketing goals.</p>
    `
  },
  2: {
    title: 'كيف تحسن من ترتيب موقعك في محركات البحث؟',
    titleEn: 'How to Improve Your Website Ranking in Search Engines?',
    excerpt: 'دليل شامل لتحسين SEO وزيادة ظهور موقعك في نتائج البحث',
    excerptEn: 'A comprehensive guide to improving SEO and increasing your website visibility in search results',
    category: 'تحسين محركات البحث',
    categoryEn: 'SEO',
    author: 'سارة أحمد',
    authorEn: 'Sara Ahmed',
    date: '10 يناير 2024',
    dateEn: 'January 10, 2024',
    readTime: '7 دقائق قراءة',
    readTimeEn: '7 min read',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8c2c0c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTRU8lMjBzZWFyY2glMjBlbmdpbmV8ZW58MXx8fHwxNzU2OTE2Mjg3fDA&ixlib=rb-4.1.0&q=80&w=800',
    content: `
      <p>تحسين محركات البحث (SEO) هو عملية معقدة تتطلب فهماً عميقاً لآليات عمل محركات البحث والعوامل التي تؤثر على ترتيب المواقع.</p>
      
      <h3>أهمية تحسين محركات البحث</h3>
      <p>تحسين محركات البحث يساعد في زيادة الزيارات المجانية لموقعك، مما يعني المزيد من العملاء المحتملين دون دفع تكاليف إعلانية.</p>
      
      <h3>العوامل الأساسية لتحسين SEO</h3>
      <ul>
        <li><strong>البحث عن الكلمات المفتاحية:</strong> اختيار الكلمات التي يبحث عنها جمهورك المستهدف</li>
        <li><strong>تحسين المحتوى:</strong> إنشاء محتوى عالي الجودة ومفيد للقراء</li>
        <li><strong>التحسين التقني:</strong> تحسين سرعة التحميل وتجربة المستخدم</li>
        <li><strong>بناء الروابط:</strong> الحصول على روابط خارجية من مواقع موثوقة</li>
      </ul>
      
      <h3>أدوات مفيدة لتحسين SEO</h3>
      <p>هناك العديد من الأدوات المفيدة مثل Google Analytics، Search Console، وأدوات البحث عن الكلمات المفتاحية.</p>
      
      <h3>النصائح العملية</h3>
      <p>ابدأ بتحليل موقعك الحالي، حدد نقاط القوة والضعف، ثم ضع خطة شاملة للتحسين المستمر.</p>
    `,
    contentEn: `
      <p>Search Engine Optimization (SEO) is a complex process that requires a deep understanding of how search engines work and the factors that affect website rankings.</p>
      
      <h3>Importance of SEO</h3>
      <p>SEO helps increase free traffic to your website, which means more potential customers without paying advertising costs.</p>
      
      <h3>Basic SEO Factors</h3>
      <ul>
        <li><strong>Keyword Research:</strong> Choose keywords that your target audience searches for</li>
        <li><strong>Content Optimization:</strong> Create high-quality and useful content for readers</li>
        <li><strong>Technical Optimization:</strong> Improve loading speed and user experience</li>
        <li><strong>Link Building:</strong> Get external links from trusted websites</li>
      </ul>
      
      <h3>Useful SEO Tools</h3>
      <p>There are many useful tools such as Google Analytics, Search Console, and keyword research tools.</p>
      
      <h3>Practical Tips</h3>
      <p>Start by analyzing your current website, identify strengths and weaknesses, then develop a comprehensive plan for continuous improvement.</p>
    `
  },
  3: {
    title: 'فن إدارة وسائل التواصل الاجتماعي للأعمال',
    titleEn: 'The Art of Social Media Management for Business',
    excerpt: 'كيف تبني حضوراً قوياً على منصات التواصل الاجتماعي وتزيد من التفاعل',
    excerptEn: 'How to build a strong presence on social media platforms and increase engagement',
    category: 'وسائل التواصل',
    categoryEn: 'Social Media',
    author: 'محمد علي',
    authorEn: 'Mohammed Ali',
    date: '5 يناير 2024',
    dateEn: 'January 5, 2024',
    readTime: '6 دقائق قراءة',
    readTimeEn: '6 min read',
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzU2OTE2Mjk2fDA&ixlib=rb-4.1.0&q=80&w=800',
    content: `
      <p>وسائل التواصل الاجتماعي أصبحت جزءاً أساسياً من استراتيجية التسويق لأي عمل تجاري. النجاح فيها يتطلب فهماً عميقاً لكل منصة وجمهورها.</p>
      
      <h3>اختيار المنصات المناسبة</h3>
      <p>ليس من الضروري أن تكون على كل المنصات. ركز على المنصات التي يتواجد عليها جمهورك المستهدف بكثرة.</p>
      
      <h3>استراتيجية المحتوى</h3>
      <p>المحتوى هو الملك في وسائل التواصل الاجتماعي. يجب أن يكون محتواك:</p>
      <ul>
        <li>مفيداً ومعلوماتياً</li>
        <li>ترفيهياً وجذاباً</li>
        <li>متنوعاً (نصوص، صور، فيديوهات)</li>
        <li>منتظماً ومستمراً</li>
      </ul>
      
      <h3>التفاعل مع الجمهور</h3>
      <p>لا تكتفِ بنشر المحتوى فقط. تفاعل مع تعليقات متابعيك، أجب على أسئلتهم، وكن جزءاً من المحادثة.</p>
      
      <h3>قياس الأداء</h3>
      <p>استخدم أدوات التحليل لقياس أداء منشوراتك ومعرفة ما يعمل وما لا يعمل، ثم طور استراتيجيتك بناءً على البيانات.</p>
    `,
    contentEn: `
      <p>Social media has become an essential part of the marketing strategy for any business. Success requires a deep understanding of each platform and its audience.</p>
      
      <h3>Choosing the Right Platforms</h3>
      <p>You don't need to be on every platform. Focus on platforms where your target audience is most active.</p>
      
      <h3>Content Strategy</h3>
      <p>Content is king in social media. Your content should be:</p>
      <ul>
        <li>Useful and informative</li>
        <li>Entertaining and engaging</li>
        <li>Varied (text, images, videos)</li>
        <li>Regular and consistent</li>
      </ul>
      
      <h3>Audience Engagement</h3>
      <p>Don't just post content. Engage with your followers' comments, answer their questions, and be part of the conversation.</p>
      
      <h3>Performance Measurement</h3>
      <p>Use analytics tools to measure your posts' performance and understand what works and what doesn't, then develop your strategy based on data.</p>
    `
  }
};

// ===== MAIN WEBSITE CLASS =====
class DigitalMarketingWebsite {
  constructor() {
    this.currentLanguage = this.getStoredLanguage() || 'ar';
    this.currentTheme = this.getStoredTheme() || 'light';
    this.selectedService = '';
    this.isVideoPlaying = false;
    this.isVideoMuted = true;
    this.scrollAnimationObserver = null;
    this.init();
  }

  init() {
    this.setupThemeSystem();
    this.setupLanguageSystem();
    this.setupMobileMenu();
    this.setupScrollEffects();
    this.setupVideoControls();
    this.setupContactForm();
    this.setupAnimations();
    this.setupFloatingActions();
    this.setupBlogSystem();
    this.setupPortfolio();
    this.setupCounters();
    this.checkSelectedService();
    this.hideLoadingScreen();
    
    console.log('🎯 Athar Digital Marketing Website initialized successfully!');
  }

  // ===== THEME SYSTEM =====
  getStoredTheme() {
    return localStorage.getItem('theme');
  }

  setStoredTheme(theme) {
    localStorage.setItem('theme', theme);
  }

  setupThemeSystem() {
    this.applyTheme();
    this.bindThemeEvents();
  }

  applyTheme() {
    document.body.className = `${this.currentTheme}-theme`;
    this.updateThemeIcons();
  }

  updateThemeIcons() {
    const themeIcon = document.getElementById('themeIcon');
    const themeIconMobile = document.getElementById('themeIconMobile');
    
    const iconClass = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    if (themeIcon) themeIcon.className = iconClass;
    if (themeIconMobile) themeIconMobile.className = iconClass;
  }

  bindThemeEvents() {
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');
    
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
    
    if (themeToggleMobile) {
      themeToggleMobile.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setStoredTheme(this.currentTheme);
    this.applyTheme();
  }

  // ===== LANGUAGE SYSTEM =====
  getStoredLanguage() {
    return localStorage.getItem('language');
  }

  setStoredLanguage(lang) {
    localStorage.setItem('language', lang);
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  translate(key) {
    return translations[this.currentLanguage][key] || key;
  }

  setupLanguageSystem() {
    this.updateDocumentDirection();
    this.updateLanguageToggle();
    this.translatePage();
    this.bindLanguageEvents();
  }

  updateDocumentDirection() {
    const html = document.documentElement;
    html.setAttribute('dir', this.currentLanguage === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', this.currentLanguage);
  }

  updateLanguageToggle() {
    const langText = document.getElementById('currentLang');
    if (langText) {
      langText.textContent = this.currentLanguage === 'ar' ? 'العربية' : 'English';
    }
  }

  translatePage() {
    // Translate all elements with data-translate attribute
    const translatableElements = document.querySelectorAll('[data-translate]');
    translatableElements.forEach(element => {
      const key = element.getAttribute('data-translate');
      const translation = this.translate(key);
      if (translation !== key) {
        element.textContent = translation;
      }
    });

    // Update specific elements
    this.updateNavigationTexts();
    this.updateFormPlaceholders();
    this.updateServiceSelect();
  }

  updateNavigationTexts() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const navItems = ['nav.home', 'nav.services', 'nav.pricing', 'nav.portfolio', 'nav.blog', 'nav.contact'];
    
    navLinks.forEach((link, index) => {
      if (navItems[index % navItems.length]) {
        link.textContent = this.translate(navItems[index % navItems.length]);
      }
    });
  }

  updateFormPlaceholders() {
    const nameInput = document.getElementById('name');
    if (nameInput) nameInput.placeholder = this.translate('contact.form.name');
    
    const emailInput = document.getElementById('email');
    if (emailInput) emailInput.placeholder = this.translate('contact.form.email');
    
    const phoneInput = document.getElementById('phone');
    if (phoneInput) phoneInput.placeholder = this.translate('contact.form.phone');
    
    const companyInput = document.getElementById('company');
    if (companyInput) companyInput.placeholder = this.translate('contact.form.company');
    
    const messageInput = document.getElementById('message');
    if (messageInput) messageInput.placeholder = this.translate('contact.form.message');
  }

  updateServiceSelect() {
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
      const options = serviceSelect.querySelectorAll('option');
      const serviceKeys = ['', 'service.seo.name', 'service.ppc.name', 'service.social.name', 'service.content.name', 'service.analytics.name', 'service.web.name', 'service.consulting.name', 'service.other.name'];
      
      options.forEach((option, index) => {
        if (serviceKeys[index]) {
          option.textContent = serviceKeys[index] === '' ? 
            (this.currentLanguage === 'ar' ? 'اختر الخدمة المطلوبة' : 'Choose required service') : 
            this.translate(serviceKeys[index]);
        }
      });
    }
  }

  bindLanguageEvents() {
    const langToggle = document.getElementById('languageToggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        this.toggleLanguage();
      });
    }
    
    const langToggleMobile = document.getElementById('languageToggleMobile');
    if (langToggleMobile) {
      langToggleMobile.addEventListener('click', () => {
        this.toggleLanguage();
      });
    }
  }

  toggleLanguage() {
    const newLang = this.currentLanguage === 'ar' ? 'en' : 'ar';
    this.setLanguage(newLang);
  }

  setLanguage(lang) {
    this.currentLanguage = lang;
    this.setStoredLanguage(lang);
    this.updateDocumentDirection();
    this.updateLanguageToggle();
    this.translatePage();
  }

  // ===== MOBILE MENU =====
  setupMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        this.toggleMobileMenu();
      });
      
      // Close menu when clicking on nav links
      const navLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-button');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
          this.closeMobileMenu();
        }
      });
    }
  }

  toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('mobileMenuToggle');
    
    if (mobileMenu && menuToggle) {
      if (mobileMenu.classList.contains('active')) {
        this.closeMobileMenu();
      } else {
        this.openMobileMenu();
      }
    }
  }

  openMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('mobileMenuToggle');
    
    if (mobileMenu && menuToggle) {
      mobileMenu.classList.add('active');
      menuToggle.innerHTML = '<i class="fas fa-times"></i>';
      document.body.style.overflow = 'hidden';
    }
  }

  closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('mobileMenuToggle');
    
    if (mobileMenu && menuToggle) {
      mobileMenu.classList.remove('active');
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      document.body.style.overflow = 'auto';
    }
  }

  // ===== SCROLL EFFECTS =====
  setupScrollEffects() {
    this.setupHeaderScroll();
    this.setupBackToTop();
  }

  setupHeaderScroll() {
    const header = document.querySelector('.header');
    if (header) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });
    }
  }

  setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        this.scrollToTop();
      });
      
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          backToTopBtn.style.opacity = '1';
          backToTopBtn.style.visibility = 'visible';
        } else {
          backToTopBtn.style.opacity = '0';
          backToTopBtn.style.visibility = 'hidden';
        }
      });
    }
  }

  scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      this.closeMobileMenu();
    }
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // ===== VIDEO CONTROLS =====
  setupVideoControls() {
    const video = document.querySelector('.hero-video-element');
    const playButton = document.querySelector('.play-button');
    const volumeButton = document.querySelector('.volume-button');
    const playIcon = document.getElementById('playIcon');
    const volumeIcon = document.getElementById('volumeIcon');
    
    if (video) {
      // Auto-play video on load
      video.play().catch(() => {
        // Auto-play was prevented
        this.isVideoPlaying = false;
      });
      
      if (playButton && playIcon) {
        playButton.addEventListener('click', () => {
          this.toggleVideo();
        });
      }
      
      if (volumeButton && volumeIcon) {
        volumeButton.addEventListener('click', () => {
          this.toggleMute();
        });
      }
      
      // Update play icon based on video state
      video.addEventListener('play', () => {
        this.isVideoPlaying = true;
        if (playIcon) playIcon.className = 'fas fa-pause';
      });
      
      video.addEventListener('pause', () => {
        this.isVideoPlaying = false;
        if (playIcon) playIcon.className = 'fas fa-play';
      });
    }
  }

  toggleVideo() {
    const video = document.querySelector('.hero-video-element');
    if (video) {
      if (this.isVideoPlaying) {
        video.pause();
      } else {
        video.play();
      }
    }
  }

  toggleMute() {
    const video = document.querySelector('.hero-video-element');
    const volumeIcon = document.getElementById('volumeIcon');
    
    if (video && volumeIcon) {
      if (this.isVideoMuted) {
        video.muted = false;
        this.isVideoMuted = false;
        volumeIcon.className = 'fas fa-volume-up';
      } else {
        video.muted = true;
        this.isVideoMuted = true;
        volumeIcon.className = 'fas fa-volume-mute';
      }
    }
  }

  // ===== CONTACT FORM =====
  setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        this.handleFormSubmit(e);
      });
    }
  }

  handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      company: formData.get('company'),
      service: formData.get('service'),
      message: formData.get('message')
    };
    
    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      this.showNotification(
        this.currentLanguage === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields',
        'error'
      );
      return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      this.showNotification(
        this.currentLanguage === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address',
        'error'
      );
      return;
    }
    
    this.showFormLoading(form);
    
    // Simulate form submission
    setTimeout(() => {
      this.showFormSuccess(form);
      form.reset();
      this.hideSelectedService();
    }, 2000);
  }

  showFormLoading(form) {
    const submitBtn = form.querySelector('.form-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>' + (this.currentLanguage === 'ar' ? 'جاري الإرسال...' : 'Sending...') + '</span><i class="fas fa-spinner fa-spin"></i>';
    }
  }

  showFormSuccess(form) {
    const successMessage = document.getElementById('formSuccess');
    if (successMessage) {
      form.style.display = 'none';
      successMessage.style.display = 'block';
      
      // Reset form after 5 seconds
      setTimeout(() => {
        form.style.display = 'flex';
        successMessage.style.display = 'none';
        const submitBtn = form.querySelector('.form-submit-btn');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>' + this.translate('contact.form.send') + '</span><i class="fas fa-paper-plane"></i>';
        }
      }, 5000);
    }
    
    this.showNotification(
      this.translate('contact.form.successMessage'),
      'success'
    );
  }

  checkSelectedService() {
    const service = sessionStorage.getItem('selectedService');
    if (service) {
      this.setSelectedService(service);
      sessionStorage.removeItem('selectedService');
    }
  }
  
  setSelectedService(service) {
    this.selectedService = service;
    const serviceSelect = document.getElementById('service');
    const selectedServiceDisplay = document.getElementById('selectedServiceDisplay');
    const selectedServiceText = document.getElementById('selectedServiceText');
    
    if (serviceSelect) {
      serviceSelect.value = service;
    }
    
    if (selectedServiceDisplay && selectedServiceText) {
      const serviceName = this.getServiceName(service);
      selectedServiceText.textContent = serviceName;
      selectedServiceDisplay.style.display = 'block';
    }
  }
  
  hideSelectedService() {
    const selectedServiceDisplay = document.getElementById('selectedServiceDisplay');
    if (selectedServiceDisplay) {
      selectedServiceDisplay.style.display = 'none';
    }
    this.selectedService = '';
  }
  
  getServiceName(serviceKey) {
    const serviceNames = {
      'seo': this.translate('service.seo.name'),
      'ppc': this.translate('service.ppc.name'),
      'social': this.translate('service.social.name'),
      'content': this.translate('service.content.name'),
      'analytics': this.translate('service.analytics.name'),
      'web': this.translate('service.web.name'),
      'consulting': this.translate('service.consulting.name'),
      'other': this.translate('service.other.name')
    };
    
    return serviceNames[serviceKey] || serviceKey;
  }
  
  openContactForm(serviceType) {
    // Store the selected service
    sessionStorage.setItem('selectedService', serviceType);
    
    // Navigate to contact section
    this.scrollToSection('contact');
    
    // Set the service after a delay to ensure the section is visible
    setTimeout(() => {
      this.setSelectedService(serviceType);
    }, 1000);
  }
  
  selectPackage(packageType) {
    this.scrollToSection('contact');
    
    setTimeout(() => {
      const messageTextarea = document.getElementById('message');
      if (messageTextarea) {
        const packageNames = {
          'basic': this.translate('package.basic.name'),
          'flexible': this.translate('package.flexible.name'),
          'silver': this.translate('package.silver.name'),
          'gold': this.translate('package.gold.name'),
          'platinum': this.translate('package.platinum.name')
        };
        
        const packageName = packageNames[packageType] || packageType;
        const message = this.currentLanguage === 'ar' 
          ? `أود الاستفسار عن باقة ${packageName}`
          : `I would like to inquire about the ${packageName} package`;
        messageTextarea.value = message;
      }
    }, 1000);
  }

  // ===== ANIMATIONS =====
  setupAnimations() {
    this.setupScrollAnimations();
    this.setupCounters();
  }

  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.scrollAnimationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Trigger counter animation if element has counter class
          const counter = entry.target.querySelector('.counter');
          if (counter && !counter.hasAttribute('data-animated')) {
            this.animateCounter(counter);
            counter.setAttribute('data-animated', 'true');
          }
        }
      });
    }, observerOptions);

    // Observe elements that should animate on scroll
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(element => {
      this.scrollAnimationObserver.observe(element);
    });
  }

  setupCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !counter.hasAttribute('data-animated')) {
            this.animateCounter(counter);
            counter.setAttribute('data-animated', 'true');
            observer.unobserve(counter);
          }
        });
      });
      observer.observe(counter);
    });
  }

  animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target')) || parseInt(counter.textContent.replace(/[^0-9]/g, ''));
    const duration = 2000;
    const start = performance.now();
    const startValue = 0;

    const animate = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(startValue + (target - startValue) * easeOutQuart);
      
      // Update the counter text while preserving non-numeric parts
      const originalText = counter.textContent;
      const newText = originalText.replace(/\d+/, current);
      counter.textContent = newText;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Ensure final value is exact
        counter.textContent = originalText.replace(/\d+/, target);
      }
    };

    requestAnimationFrame(animate);
  }

  // ===== FLOATING ACTIONS =====
  setupFloatingActions() {
    const whatsappBtn = document.querySelector('.floating-whatsapp');
    const phoneBtn = document.querySelector('.floating-phone');
    
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => {
        const phoneNumber = '966103325863';
        const message = this.currentLanguage === 'ar' 
          ? 'مرحباً، أود الاستفسار عن خدماتكم التسويقية'
          : 'Hello, I would like to inquire about your marketing services';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
      });
    }
    
    if (phoneBtn) {
      phoneBtn.addEventListener('click', () => {
        window.location.href = 'tel:+966103325863';
      });
    }
  }

  // ===== BLOG FUNCTIONALITY =====
  setupBlogSystem() {
    // Blog article modal handlers
    const blogModal = document.getElementById('articleModal');
    const blogManagementModal = document.getElementById('blogManagementModal');
    
    if (blogModal) {
      const closeBtn = blogModal.querySelector('.modal-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.closeArticleModal();
        });
      }
      
      blogModal.addEventListener('click', (e) => {
        if (e.target === blogModal) {
          this.closeArticleModal();
        }
      });
    }
    
    if (blogManagementModal) {
      const closeBtn = blogManagementModal.querySelector('.modal-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.closeBlogManagement();
        });
      }
      
      blogManagementModal.addEventListener('click', (e) => {
        if (e.target === blogManagementModal) {
          this.closeBlogManagement();
        }
      });
    }

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
          this.showNotification(
            this.currentLanguage === 'ar' ? 'تم الاشتراك بنجاح في النشرة الإخبارية!' : 'Successfully subscribed to newsletter!',
            'success'
          );
          newsletterForm.reset();
        }
      });
    }
  }
  
  openArticle(articleId) {
    const article = blogArticles[articleId];
    if (!article) return;
    
    const modal = document.getElementById('articleModal');
    const content = document.getElementById('articleContent');
    
    if (modal && content) {
      const isArabic = this.currentLanguage === 'ar';
      
      content.innerHTML = `
        <div class="article-header" style="position: relative; margin-bottom: 2rem;">
          <img src="${article.image}" alt="${isArabic ? article.title : article.titleEn}" 
               style="width: 100%; height: 250px; object-fit: cover; border-radius: 1rem;">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.7)); padding: 2rem; color: white;">
            <div style="background: var(--primary-gradient); color: white; padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.875rem; margin-bottom: 1rem; display: inline-block;">
              ${isArabic ? article.category : article.categoryEn}
            </div>
            <h1 style="font-size: 2rem; margin-bottom: 1rem; color: white;">${isArabic ? article.title : article.titleEn}</h1>
            <div style="display: flex; align-items: center; gap: 1rem; font-size: 0.875rem; opacity: 0.9;">
              <span><i class="fas fa-user" style="margin-right: 0.25rem;"></i> ${isArabic ? article.author : article.authorEn}</span>
              <span><i class="fas fa-calendar" style="margin-right: 0.25rem;"></i> ${isArabic ? article.date : article.dateEn}</span>
              <span><i class="fas fa-clock" style="margin-right: 0.25rem;"></i> ${isArabic ? article.readTime : article.readTimeEn}</span>
            </div>
          </div>
        </div>
        <div class="article-body" style="padding: 0 2rem 2rem; line-height: 1.8; color: var(--text-primary);">
          ${isArabic ? article.content : article.contentEn}
        </div>
      `;
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
  
  closeArticleModal() {
    const modal = document.getElementById('articleModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }
  
  openBlogManagement() {
    const modal = document.getElementById('blogManagementModal');
    const content = modal?.querySelector('.blog-management-content');
    
    if (modal && content) {
      content.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
          <div style="width: 4rem; height: 4rem; background: var(--primary-gradient); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: white; font-size: 1.5rem;">
            <i class="fas fa-cog"></i>
          </div>
          <h3 style="margin-bottom: 1rem; color: var(--text-primary);">${this.currentLanguage === 'ar' ? 'نظام إدارة المحتوى' : 'Content Management System'}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 2rem;">${this.currentLanguage === 'ar' ? 'يمكنك إدارة مقالات المدونة وإضافة محتوى جديد من خلال هذا النظام' : 'You can manage blog articles and add new content through this system'}</p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button style="background: var(--primary-gradient); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer;">
              <i class="fas fa-plus" style="margin-right: 0.5rem;"></i>
              ${this.currentLanguage === 'ar' ? 'إضافة مقال جديد' : 'Add New Article'}
            </button>
            <button style="background: white; color: var(--primary-color); border: 1px solid var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer;">
              <i class="fas fa-edit" style="margin-right: 0.5rem;"></i>
              ${this.currentLanguage === 'ar' ? 'تحرير المقالات' : 'Edit Articles'}
            </button>
            <button style="background: white; color: var(--primary-color); border: 1px solid var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer;">
              <i class="fas fa-chart-bar" style="margin-right: 0.5rem;"></i>
              ${this.currentLanguage === 'ar' ? 'إحصائيات المدونة' : 'Blog Statistics'}
            </button>
          </div>
        </div>
      `;
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
  
  closeBlogManagement() {
    const modal = document.getElementById('blogManagementModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }
  
  // ===== PORTFOLIO FUNCTIONALITY =====
  setupPortfolio() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
      const viewButton = item.querySelector('.portfolio-view');
      if (viewButton) {
        viewButton.addEventListener('click', () => {
          const projectId = item.getAttribute('data-project-id');
          this.viewProject(projectId);
        });
      }
    });
  }
  
  viewProject(projectId) {
    this.showNotification(
      this.currentLanguage === 'ar' ? 'سيتم فتح المشروع في نافذة جديدة' : 'Project will open in a new window',
      'info'
    );
  }

  // ===== LOADING SCREEN =====
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 500);
      }, 1500);
    }
  }
  
  // ===== NOTIFICATIONS =====
  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
      position: fixed;
      top: 2rem;
      right: 2rem;
      background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--info-color)'};
      color: white;
      padding: 1rem 2rem;
      border-radius: 0.75rem;
      box-shadow: var(--shadow-xl);
      z-index: 3000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 300px;
      word-wrap: break-word;
      font-size: 0.875rem;
    `;
    
    notification.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  }
  
  // ===== UTILITY METHODS =====
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }
}

// ===== GLOBAL FUNCTIONS FOR HTML ONCLICK EVENTS =====
function scrollToSection(sectionId) {
  if (window.website) {
    window.website.scrollToSection(sectionId);
  }
}

function scrollToTop() {
  if (window.website) {
    window.website.scrollToTop();
  }
}

function toggleVideo() {
  if (window.website) {
    window.website.toggleVideo();
  }
}

function toggleMute() {
  if (window.website) {
    window.website.toggleMute();
  }
}

function openContactForm(serviceType) {
  if (window.website) {
    window.website.openContactForm(serviceType);
  }
}

function selectPackage(packageType) {
  if (window.website) {
    window.website.selectPackage(packageType);
  }
}

function openArticle(articleId) {
  if (window.website) {
    window.website.openArticle(articleId);
  }
}

function closeArticleModal() {
  if (window.website) {
    window.website.closeArticleModal();
  }
}

function closeBlogManagement() {
  if (window.website) {
    window.website.closeBlogManagement();
  }
}

function viewProject(projectId) {
  if (window.website) {
    window.website.viewProject(projectId);
  }
}

// ===== INITIALIZE APPLICATION =====
document.addEventListener('DOMContentLoaded', function() {
  // Initialize the main website application
  window.website = new DigitalMarketingWebsite();
  
  // Add global error handling
  window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
  });
  
  // Add performance monitoring
  if ('performance' in window) {
    window.addEventListener('load', () => {
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      console.log(`Page loaded in ${loadTime}ms`);
    });
  }
  
  // Progressive enhancement for older browsers
  if (!window.IntersectionObserver) {
    // Fallback for browsers without IntersectionObserver
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => el.classList.add('visible'));
  }
  
  // Add touch support detection
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.body.classList.add('touch-device');
  }
  
  // Keyboard navigation support
  document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu and modals
    if (e.key === 'Escape') {
      if (window.website) {
        window.website.closeMobileMenu();
        window.website.closeArticleModal();
        window.website.closeBlogManagement();
      }
    }
  });
  
  console.log('🎯 Athar Digital Marketing Website initialized successfully!');
});

// ===== SERVICE WORKER REGISTRATION (OPTIONAL) =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Service worker can be registered here for PWA functionality
    // This is commented out as it's not needed for basic functionality
    /*
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
    */
  });
}