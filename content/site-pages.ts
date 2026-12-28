import type { Localized } from "@/lib/i18n";

export type FaqItem = { q: Localized<string>; a: Localized<string> };

export type CatalogLink = {
  label: Localized<string>;
  href: string;
};

export const faqItems: FaqItem[] = [
  {
    q: {
      fa: "گوهران گستر چه نوع محصولاتی تولید می‌کند؟",
      en: "What kind of products does Goharan Gostar produce?",
    },
    a: {
      fa: "فیلترهای متخلخل مختلف از ۱ تا ۲۰۰ میکرون در اندازه و اشکال مختلف.",
      en: "Various porous filters in different sizes and shapes ranging from 1 to 200 microns.",
    },
  },
  {
    q: {
      fa: "فیلترهای متخلخل گوهران گستر چه کاربردی دارند؟",
      en: "What are Goharan Gostar porous filters used for?",
    },
    a: {
      fa: "هرجا که نیاز به جداسازی مایع از مایع، مایع از جامد، مایع از گاز، یا جامد از گاز باشد می‌توان از فیلترهای متخلخل گوهران گستر استفاده کرد.",
      en: "They can be used wherever separation of liquid from liquid, liquid from solid, liquid from gas, or solid from gas is needed.",
    },
  },
  {
    q: {
      fa: "فیلترهای متخلخل گوهران گستر در چه صنایعی کاربرد دارد؟",
      en: "What industries use Goharan Gostar porous filters?",
    },
    a: {
      fa: "تقریباً در بیشتر صنایع از این فیلترها استفاده می‌شود؛ از جمله تجهیزات پزشکی، داروسازی، نفت و گاز، تصفیه آب، لبنیات و صنایع شیمیایی.",
      en: "These filters are used in almost all industries, including medical equipment, pharmaceuticals, oil and gas, water purification, dairy products, and the chemical industry.",
    },
  },
];

/** Rewritten FAQ for review (GC-19). Shown only on /preview/faq/; live /faq/ still uses faqItems. */
export const faqPreviewItems: FaqItem[] = [
  {
    q: {
      fa: "گوهران گستر چه نوع محصولاتی تولید می‌کند؟",
      en: "What kind of products does Goharan Gostar produce?",
    },
    a: {
      fa: "گوهران گستر نادین با برند GXPORE محصولات خود را در دو دپارتمان ارائه می‌کند: محصولات زیست‌تخریب‌پذیر بر پایه پلی‌وینیل الکل (PVA)، شامل کامپاندها و فیلم‌ها و نوارهای محلول در آب، و غشاهای صنعتی، شامل غشاها، فیلترها و قطعات متخلخل پلیمری. این دو دپارتمان در مجموع ۳۲ محصول دارند: ۷ محصول زیست‌تخریب‌پذیر و ۲۵ محصول در غشاهای صنعتی.",
      en: "Goharan Gostar Nadin, under the GXPORE brand, offers its products in two departments: biodegradable products based on polyvinyl alcohol (PVA), including compounds and water-soluble films and tapes, and industrial membranes, including membranes, filters, and porous polymer parts. Together the two departments cover 32 products: 7 biodegradable products and 25 industrial membrane products.",
    },
  },
  {
    q: {
      fa: "محصولات زیست‌تخریب‌پذیر GXPORE شامل چه محصولاتی است؟",
      en: "Which products are in the GXPORE biodegradable range?",
    },
    a: {
      fa: "این دپارتمان دو خانواده بر پایه پلی‌وینیل الکل دارد. خانواده نخست گرانول‌های PVA برای فیلم دمشی و برای اکستروژن است. خانواده دوم فیلم‌ها و نوارهای محلول در آب است: فیلم بسته‌بندی شوینده، فیلم بسته‌بندی کشاورزی، فیلم شرینک رب گوجه‌فرنگی، نوار بذر محلول و فیلم محلول گلدوزی. ضخامت، دما و سرعت انحلال این فیلم‌ها متناسب با نیاز هر کاربرد تنظیم می‌شود.",
      en: "This department has two families based on polyvinyl alcohol. The first is PVA granules for blown film and for extrusion. The second is water-soluble films and tapes: detergent packaging film, agricultural packaging film, tomato-paste shrink-wrap film, soluble seed tape, and soluble embroidery film. The thickness, temperature, and dissolution speed of these films are tuned to the needs of each application.",
    },
  },
  {
    q: {
      fa: "غشاهای صنعتی GXPORE در چه حوزه‌هایی ارائه می‌شوند؟",
      en: "In which areas are GXPORE industrial membranes offered?",
    },
    a: {
      fa: "محصولات دپارتمان غشاهای صنعتی در هشت حوزه کاربردی ارائه می‌شوند: تجهیزات پزشکی، فیلترهای آزمایشگاهی، مراقبت از هوا، صنعتی، فیلترهای آب، نفت و گاز، لوازم‌التحریر، و غذا و نوشیدنی. این مجموعه برای جداسازی ذرات، کنترل جریان، انتقال مایع یا پخش گاز به کار می‌رود و محصولاتی مانند هالوفایبر و فیلتر دیالیز، فیلتر سرسمپلر و فیلتر سرنگ، فتیله عطر و حشره‌کش، صداگیر پنوماتیک، فیلتر کربن بلاک، کارتریج و دیسک فیلتر سینترشده، نوک هایلایتر و فیلتراسیون نوشیدنی و آبمیوه را در بر می‌گیرد.",
      en: "Products in the industrial membranes department are offered in eight application areas: medical equipment, laboratory filters, air care, industrial, water filters, oil and gas, stationery, and food and beverage. They are used for particle separation, flow control, liquid transfer, or gas dispersion, and include products such as dialysis hollow fiber and dialyzers, pipette-tip and syringe filters, fragrance and insecticide wicks, pneumatic silencers, carbon block filters, sintered filter cartridges and discs, highlighter nibs, and beverage and juice filtration.",
    },
  },
  {
    q: {
      fa: "قطعات و فیلترهای متخلخل گوهران گستر چه کاربردی دارند؟",
      en: "What are Goharan Gostar porous parts and filters used for?",
    },
    a: {
      fa: "کاربرد این قطعات فقط فیلتراسیون نیست. قطعات متخلخل برای جداسازی ناخالصی از جریان سیال، تخلیه گاز تجمع‌یافته در مخازن و جلوگیری از ورود جرقه و ناخالصی، قطع جریان هوا هنگام تماس با مایع (مانند فیلتر کیسه ساکشن)، نگهداری و رهاسازی کنترل‌شده مایع (مانند نوک ماژیک)، جذب مایع و انتشار آن با نرخ ثابت در هوا (مانند خوشبوکننده و حشره‌کش)، و تزریق کنترل‌شده گاز به مایع به‌صورت حباب‌های ریز به کار می‌روند.",
      en: "Filtration is only one of their uses. Porous parts separate impurities from fluid flows, vent gas that builds up in tanks while blocking sparks and contaminants, stop airflow on contact with liquid (as in suction-bag filters), hold and release liquid at a controlled rate (as in marker tips), wick liquid and release it into air at a steady rate (as in air fresheners and insecticides), and inject gas into liquids as fine bubbles in a controlled way.",
    },
  },
  {
    q: {
      fa: "محصولات گوهران گستر در چه صنایعی کاربرد دارند؟",
      en: "Which industries use Goharan Gostar products?",
    },
    a: {
      fa: "محصولات GXPORE برای کاربردهای متنوع در تجهیزات پزشکی، نفت و گاز، غذا و نوشیدنی، تجهیزات آزمایشگاهی، سامانه‌های صنعتی، نساجی و محصولات آرایشی و بهداشتی طراحی و تولید می‌شوند. قطعات متخلخل همچنین در تصفیه آب، هوای فشرده، الکترونیک و نوشت‌افزار کاربرد دارند. فیلم‌ها و نوارهای محلول در آب PVA نیز برای بسته‌بندی شوینده، کشاورزی، نساجی و گلدوزی استفاده می‌شوند.",
      en: "GXPORE products are designed and manufactured for diverse applications in medical equipment, oil and gas, food and beverage, laboratory equipment, industrial systems, textiles, and cosmetic and hygiene products. Porous parts are also used in water treatment, compressed air, electronics, and stationery. Water-soluble PVA films and tapes are used for detergent packaging, agriculture, textiles, and embroidery.",
    },
  },
  {
    q: {
      fa: "اندازه حفره‌های قطعات متخلخل در چه بازه‌ای است؟",
      en: "What pore-size range do the porous parts cover?",
    },
    a: {
      fa: "در قطعات متخلخل، اندازه حفره‌ها در بازه ۱ تا ۲۰۰ میکرون مهندسی می‌شود. این بازه و توزیع یکنواخت حفره‌ها امکان عبور انتخابی و جداسازی ناخالصی‌ها را متناسب با کاربرد و اندازه ناخالصی‌ها فراهم می‌کند.",
      en: "In porous parts, the pore size is engineered in the range of 1 to 200 microns. This range, together with a uniform pore distribution, enables selective passage and the separation of impurities according to the application and the size of the impurities.",
    },
  },
  {
    q: {
      fa: "GXPORE از چه فناوری‌هایی برای تولید استفاده می‌کند؟",
      en: "Which technologies does GXPORE use in production?",
    },
    a: {
      fa: "دانش فنی GXPORE شامل سینترینگ برای تولید قطعات پلیمری متخلخل با ساختار و اندازه حفره متناسب با کاربرد، کستینگ برای تولید فیلم‌های محلول در آب با ضخامت کنترل‌شده، کامپاندینگ برای ترکیب پلیمرها و افزودنی‌ها، و فرمولاسیون برای تنظیم ویژگی‌هایی مانند عبورپذیری قطعات متخلخل و سرعت انحلال فیلم‌های PVA است.",
      en: "GXPORE’s know-how includes sintering to produce porous polymer parts with a structure and pore size matched to the application, casting to produce water-soluble films with controlled thickness, compounding to combine polymers and additives, and formulation to adjust properties such as the permeability of porous parts and the dissolution speed of PVA films.",
    },
  },
  {
    q: {
      fa: "فیلترهای متخلخل پلیمری از چه موادی ساخته می‌شوند؟",
      en: "What materials are porous polymer filters made from?",
    },
    a: {
      fa: "جنس فیلتر بر اساس شرایط واقعی کارکرد انتخاب می‌شود؛ مقاومت شیمیایی، محدوده دمای کاری، خواص مکانیکی و نیاز کاربرد از معیارهای اصلی این انتخاب هستند. پلی‌تترافلوئورواتیلن (PTFE)، پلی‌اتیلن (PE) و پلی‌پروپیلن (PP) از گزینه‌های اصلی ساخت فیلترهای متخلخل هستند و پلی‌اتیلن با وزن مولکولی فوق‌العاده بالا (UHMWPE) نیز از مواد شناخته‌شده در تولید قطعات متخلخل سینترشده است. مشخصات هر محصول در صفحه همان محصول آمده است.",
      en: "The filter material is chosen for the real operating conditions; chemical resistance, the working temperature range, mechanical properties, and the needs of the application are the main criteria. Polytetrafluoroethylene (PTFE), polyethylene (PE), and polypropylene (PP) are among the main options for porous filters, and ultra-high-molecular-weight polyethylene (UHMWPE) is a well-known material for sintered porous parts. The specifications of each product are given on its product page.",
    },
  },
  {
    q: {
      fa: "گوهران گستر نادین چه شرکتی است؟",
      en: "Who is Goharan Gostar Nadin?",
    },
    a: {
      fa: "شرکت دانش‌بنیان گوهران گستر نادین با برند بین‌المللی GXPORE، نخستین تولیدکننده تخصصی فیلترهای پلیمری متخلخل و فیلم‌های محلول در آب پلی‌وینیل الکل (PVA) در غرب آسیاست. با دستیابی به دانش فنی ساخت این دسته از فیلترهای پلیمری متخلخل، ایران به چهارمین کشور تولیدکننده این محصولات در جهان تبدیل شده است.",
      en: "Goharan Gostar Nadin, a knowledge-based company with the international GXPORE brand, is the first specialized producer of porous polymer filters and water-soluble polyvinyl alcohol (PVA) films in West Asia. By achieving the technical know-how to manufacture this class of porous polymer filters, Iran has become the fourth country in the world to produce these products.",
    },
  },
  {
    q: {
      fa: "آیا محصولات متناسب با نیاز کاربرد طراحی می‌شوند؟",
      en: "Are products designed to suit the needs of the application?",
    },
    a: {
      fa: "بله. GXPORE هر محصول را متناسب با شرایط کاربرد آن طراحی می‌کند. تیم از تحلیل نیاز مشتری و انتخاب مواد تا نمونه‌سازی، ارزیابی عملکرد در شرایط واقعی و تولید صنعتی در کنار مشتری می‌ماند. برای بررسی نیاز خود، کاربرد و شرایط کار محصول را از طریق تلفن یا ایمیل با ما در میان بگذارید.",
      en: "Yes. GXPORE designs each product to suit the conditions of its application. The team works alongside the customer from analyzing needs and selecting materials to prototyping, evaluating performance in real conditions, and industrial production. To discuss a requirement, describe the application and operating conditions to us by phone or email.",
    },
  },
  {
    q: {
      fa: "چگونه می‌توان کاتالوگ و مشخصات محصولات را دید؟",
      en: "Where can I find the catalog and product specifications?",
    },
    a: {
      fa: "کاتالوگ فارسی گوهران گستر در صفحه کاتالوگ‌ها برای دانلود قرار دارد. معرفی، کاربرد و اطلاعات فنی هر محصول نیز در صفحه همان محصول، در دپارتمان محصولات زیست‌تخریب‌پذیر یا دپارتمان غشاهای صنعتی، آمده است.",
      en: "The Persian Goharan Gostar catalog is available for download on the catalogs page. The introduction, application, and technical data of each product are also given on its product page, in the biodegradable products department or the industrial membranes department.",
    },
  },
  {
    q: {
      fa: "چگونه می‌توان با گوهران گستر تماس گرفت؟",
      en: "How can I contact Goharan Gostar?",
    },
    a: {
      fa: "از طریق صفحه تماس با ما، با شماره تلفن 02122218910 یا با ایمیل info@goharangostar.com می‌توانید با ما در ارتباط باشید. دفتر مرکزی در قیطریه، بلوار اندرزگو، پلاک ۱۰۴، واحد ۲ و کارخانه در شهرک صنعتی شمس‌آباد، بلوار خیام، کنارگذر اتوماتیک یاران، خیابان اول، پلاک ۱۵ قرار دارد. دفتر ترکیه نیز در استانبول است.",
      en: "You can reach us through the contact page, by phone at +982122218910, or by email at info@goharangostar.com. The head office is at Gheytarieh, Andarzgoo Blvd., No. 104, Unit 2, and the factory is at Shamsabad Industrial Town, Khayyam Blvd., Yaran Automatic Bypass, 1st Street, No. 15. The Turkey office is in Istanbul.",
    },
  },
];

export const aboutParagraphs: Localized<string[]> = {
  fa: [
    "شرکت گوهران گستر نادین مجموعه‌ای از مهندسان متخصص در حوزه غشا و فیلتر است که با دانش روز و فناوری‌های نوین، بهترین راه‌حل‌ها و تجربه را برای مشتریان می‌سازد.",
    "تمرکز ما همیشه بر خلق ارزش و بهبود مستمر محصولات است. کارشناسان گوهران فرایندها و بازخوردها را بررسی می‌کنند تا نیازهای مشتری را تحلیل کرده و مؤثرترین راه‌حل را انتخاب کنند.",
    "رضایت حداکثری مشتریان و روابط بلندمدت، افتخار و هدف نهایی ماست.",
  ],
  en: [
    "Goharan Gostar Nadin Company is a group of specialized engineers in the field of membranes and filters that constantly strive to provide the most effective solutions, achieve the most efficient results, and create the best experience for their customers by utilizing up-to-date knowledge and innovative technologies because they are our most valuable asset and highest priority.",
    "Our focus is always on value creation and continuous improvement of our products. To this end, Goharan experts carefully examine all processes and feedback to identify customers' challenges, problems, and needs and choose the best and most effective solutions through proper analysis and planning.",
    "Our ultimate goal and honor are maximum customer satisfaction and long-term relationships.",
  ],
};

export const responsibilityNote: Localized<string> = {
  fa: "محتوای صفحهٔ مسئولیت اجتماعی در نسخهٔ فارسی وب‌سایت رسمی در حال حاضر خالی است. [TODO: تکمیل از سمت کارفرما]",
  en: "The official Our Responsibility page currently has no body copy on the source site. [TODO: client content]",
};

export const careerNote: Localized<string> = {
  fa: "فرصت‌های شغلی: رزومهٔ خود را به‌صورت PDF به info@goharangostar.com ارسال کنید یا از طریق صفحه تماس با ما در ارتباط باشید.",
  en: "Career opportunities: send your resume as a PDF to info@goharangostar.com or reach us through the contact page.",
};

export const catalogIntro: Localized<string> = {
  fa: "برای اطلاعات بیشتر کاتالوگ‌های زیر را دانلود کنید.",
  en: "For more information please download the following catalogs.",
};

export const catalogs: CatalogLink[] = [
  {
    label: {
      fa: "کاتالوگ گوهران گستر (فارسی)",
      en: "Goharan Gostar Catalog (Persian)",
    },
    href: "https://goharangostar.com/wp-content/uploads/2024/01/Goharan-Gostar-Catalog-FA.pdf",
  },
];

/** EN-only on source site — FA copy TODO when WPML page is published. */
export const porousPlasticSections: {
  title: Localized<string>;
  body: Localized<string>;
}[] = [
  {
    title: { fa: "معرفی", en: "Introduction"},
    body: {
      fa: "مواد پلیمری متخلخل با ساختار منافذ به‌هم‌پیوسته، در فیلتراسیون، تجهیزات پزشکی و سامانه‌های صنعتی کاربرد گسترده دارند.",
      en: "Porous plastic, a remarkable class of materials, have garnered attention for their distinctive characteristics and multifaceted applications. Engineered with a porous structure comprising interconnected voids, these materials possess properties that render them invaluable across diverse industries.",
    },
  },
  {
    title: { fa: "تخلخل و منافذ", en: "Porosity and pores"},
    body: {
      fa: "اندازه، توزیع و هندسهٔ منافذ عملکرد نهایی ماده را تعیین می‌کند؛ تخلخل درصد فضای خالی است و اندازه و پراکندگی حفره‌ها مشخص می‌کند چه چیزی از ماده عبور کند.",
      en: "Porosity denotes the volume percentage of void spaces within the material. Pore size dictates what can permeate the material; pore distribution affects uniformity in fluid flow.",
    },
  },
];