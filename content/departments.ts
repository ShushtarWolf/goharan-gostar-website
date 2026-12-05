import type { Localized } from "@/lib/i18n";

/**
 * Departments and products from docs/departments-brief-fa.txt.
 * Persian strings are the brief, with photo notes, citation markers, and the
 * reference list omitted. Set `datasheetUrl` on a product to a public path
 * (`/datasheets/example.pdf`) or an absolute https URL; while it is omitted,
 * the download button links to the contact page.
 */

function L(fa: string, en: string): Localized<string> {
  return { fa, en };
}

function Ls(fa: string[], en: string[]): Localized<string[]> {
  return { fa, en };
}

export type DepartmentImageRef = {
  /** Key in product-hq-images.json, or the existing catalog slug. */
  slug: string;
  /** Index in the merged gallery. 0 is the primary frame. */
  mediaIndex?: number;
  /** Catalog files used when the slug has no HQ entry. */
  baseImages?: string[];
};

export type DeptProduct = {
  slug: string;
  name: Localized<string>;
  intro: Localized<string>;
  application: Localized<string>;
  types: Localized<string>;
  sizes: Localized<string>;
  /** Datasheet parameters, one table row each. */
  specs: Localized<string[]>;
  /**
   * Public datasheet file. Omit to send «دانلود دیتاشیت» to the contact page.
   * Use a site path (`/datasheets/file.pdf`) or an absolute http(s) URL.
   */
  datasheetUrl?: string;
  image?: DepartmentImageRef;
};

export type DeptGroup = {
  id: string;
  title: Localized<string>;
  /** Shown when this group is selected on the biodegradable department page. */
  intro?: Localized<string>;
  products: DeptProduct[];
};

export type Department = {
  id: "biodegradable" | "industrial-membranes";
  title: Localized<string>;
  hero: Localized<string>;
  groups: DeptGroup[];
};

export const departmentUi = {
  intro: L("معرفی", "Introduction"),
  application: L("کاربرد", "Application"),
  types: L("انواع", "Types"),
  sizes: L("سایز", "Sizes"),
  specs: L("اطلاعات فنی", "Technical data"),
  specColumn: L("مشخصه", "Parameter"),
  download: L("دانلود دیتاشیت", "Download datasheet"),
  backTo: L("بازگشت به", "Back to"),
} as const;

export const departmentsPage = {
  title: L("دپارتمان‌ها", "Departments"),
  intro: L(
    "محصولات GXPORE در دو دپارتمان ارائه می‌شوند. دپارتمان محصولات زیست‌تخریب‌پذیر، کامپاندهای بر پایه پلی‌وینیل الکل و فیلم‌های محلول در آب را معرفی می‌کند. در دپارتمان غشاهای صنعتی، فیلترها و قطعات متخلخل بر اساس کاربرد، از تجهیزات پزشکی و آزمایشگاهی تا تصفیه آب، نفت و گاز و صنایع غذایی، قابل مشاهده‌اند.",
    "GXPORE products are offered in two departments. The biodegradable products department introduces polyvinyl alcohol compounds and water-soluble films. In the industrial membranes department, filters and porous components are organized by application, from medical and laboratory equipment to water treatment, oil and gas, and the food industry.",
  ),
};

const biodegradable: Department = {
  id: "biodegradable",
  title: L("محصولات زیست‌تخریب‌پذیر", "Biodegradable products"),
  hero: L(
    "دپارتمان محصولات زیست‌تخریب‌پذیر GXPORE دو خانواده بر پایه پلی‌وینیل الکل را در بر می‌گیرد. خانواده نخست شامل کامپاندهای مناسب فیلم دمشی و اکستروژن است. خانواده دوم فیلم‌ها و نوارهای محلول در آب را برای بسته‌بندی، کشاورزی و گلدوزی معرفی می‌کند.",
    "GXPORE’s biodegradable products department covers two families based on polyvinyl alcohol. The first family includes compounds suited to blown film and extrusion. The second introduces water-soluble films and tapes for packaging, agriculture, and embroidery.",
  ),
  groups: [
    {
      id: "pva-compound",
      title: L(
        "کامپاند زیست‌تخریب‌پذیر بر پایه پلی‌وینل الکل",
        "Biodegradable compound based on polyvinyl alcohol",
      ),
      intro: L(
        "کامپاندهای بر پایه پلی‌وینیل الکل به شکل گرانول برای فرآیندهای مختلف تولید معرفی می‌شوند. برای بررسی گرید و مشخصات فرآیندی، محصول متناسب با خط فیلم دمشی یا اکستروژن را انتخاب کنید.",
        "Polyvinyl alcohol compounds are offered as granules for different production processes. To review grade and processing data, choose the product that matches a blown-film line or an extrusion line.",
      ),
      products: [
        {
          slug: "pva-film-blowing-granules",
          image: { slug: "pva-film-blowing-granules" },
          name: L("گرانول PVA برای فیلم دمشی", "PVA granules for blown film"),
          intro: L(
            "کامپاند بر پایه پلی‌وینیل الکل برای تولید فیلم به روش دمشی است. انتخاب گرید به پایداری حباب، ضخامت هدف و شرایط انحلال فیلم نهایی بستگی دارد.",
            "A polyvinyl alcohol compound for producing film by the blown-film method. Grade selection depends on bubble stability, the target thickness, and the dissolution conditions of the finished film.",
          ),
          application: L(
            "تولید فیلم لوله‌ای، رول فیلم و کیسه محلول در آب در خطوط فیلم دمشی.",
            "Production of tubular film, film roll, and water-soluble bags on blown-film lines.",
          ),
          types: L(
            "گریدها بر اساس ویسکوزیته مذاب، بازه ضخامت هدف و دمای انحلال فیلم دسته‌بندی شوند.",
            "Grades are grouped by melt viscosity, the target thickness range, and the film’s dissolution temperature.",
          ),
          sizes: L(
            "قطر و طول گرانول به میلی‌متر و وزن خالص بسته به کیلوگرم.",
            "Granule diameter and length in millimetres, and net pack weight in kilograms.",
          ),
          specs: Ls(
            [
              "رطوبت گرانول",
              "شرایط خشک‌کردن",
              "شاخص جریان مذاب با دما و بار آزمون",
              "پنجره دمایی فرآیند",
              "خواص فیلم حاصل",
            ],
            [
              "Granule moisture",
              "Drying conditions",
              "Melt flow index, with test temperature and load",
              "Processing temperature window",
              "Properties of the resulting film",
            ],
          ),
        },
        {
          slug: "pva-extrusion-granules",
          image: { slug: "pva-extrusion-granules" },
          name: L("گرانول PVA برای اکستروژن", "PVA granules for extrusion"),
          intro: L(
            "گرانول فرآیندپذیر برای خطوط اکستروژن است. گرید با توجه به توان اختلاط خط، قالب و شکل خروجی انتخاب می‌شود.",
            "A processable granule for extrusion lines. The grade is chosen for the line’s mixing capacity, the die, and the shape of the output.",
          ),
          application: L(
            "اکستروژن فیلم تخت یا سایر خروجی‌های اکسترودشده، بسته به گرید و خط.",
            "Extrusion of flat film or other extruded outputs, depending on the grade and the line.",
          ),
          types: L(
            "گرید فیلم تخت و گرید ویژه هر خط یا خروجی، پس از تطبیق با فرایند تولید.",
            "A flat-film grade, and a grade specific to each line or output, after it is matched to the production process.",
          ),
          sizes: L(
            "قطر و طول گرانول به میلی‌متر و وزن بسته به کیلوگرم.",
            "Granule diameter and length in millimetres, and pack weight in kilograms.",
          ),
          specs: Ls(
            [
              "رطوبت",
              "چگالی",
              "شاخص جریان مذاب",
              "شرایط خوراک‌دهی و دمای هر ناحیه",
              "خواص محصول نهایی",
            ],
            [
              "Moisture",
              "Density",
              "Melt flow index",
              "Feed conditions and the temperature of each zone",
              "Properties of the finished product",
            ],
          ),
        },
      ],
    },
    {
      id: "water-soluble-films",
      title: L(
        "فیلم‌های محلول در آب بر پایه پلی‌وینل الکل",
        "Water-soluble films based on polyvinyl alcohol",
      ),
      intro: L(
        "این خانواده شامل فیلم‌ها و نوارهای محلول در آب است. نوع محصول با توجه به کاربرد نهایی انتخاب می‌شود و مشخصاتی مانند ضخامت، ابعاد رول و شرایط انحلال برای هر مدل در صفحه محصول درج می‌شود.",
        "This family includes water-soluble films and tapes. The product is chosen for the end use, and details such as thickness, roll dimensions, and dissolution conditions are given on each product page.",
      ),
      products: [
        {
          slug: "detergent-packaging-pva-film",
          image: { slug: "detergent-packaging-pva-film" },
          name: L("فیلم بسته‌بندی شوینده", "Detergent packaging film"),
          intro: L(
            "فیلم محلول در آب برای بسته‌بندی دوز مشخص شوینده است. فرمول فیلم بر اساس ترکیب شوینده و شرایط شست‌وشو انتخاب می‌شود.",
            "A water-soluble film for packing a set dose of detergent. The film formula is chosen for the detergent composition and the wash conditions.",
          ),
          application: L(
            "بسته‌بندی تک‌دوز شوینده پودری یا مایع سازگار، با آزمون فرمول واقعی.",
            "Unit-dose packing of a compatible powder or liquid detergent, tested with the real formula.",
          ),
          types: L(
            "گرید شوینده پودری یا مایع، گرید دوخت حرارتی یا فرم‌دهی متناسب با خط.",
            "A grade for powder or liquid detergent, and a heat-seal or forming grade matched to the line.",
          ),
          sizes: L(
            "ضخامت به میکرون، عرض و طول رول، قطر بوبین و تلرانس عرض.",
            "Thickness in microns, roll width and length, core diameter, and width tolerance.",
          ),
          specs: Ls(
            [
              "زمان انحلال در دما و حجم آب مشخص",
              "استحکام دوخت",
              "کشش و ازدیاد طول",
              "پایداری تماس با شوینده",
              "رطوبت انبار",
            ],
            [
              "Dissolution time at a stated water temperature and volume",
              "Seal strength",
              "Tensile strength and elongation",
              "Stability in contact with the detergent",
              "Warehouse humidity",
            ],
          ),
        },
        {
          slug: "agricultural-pva-packaging-film",
          name: L("فیلم بسته‌بندی کشاورزی", "Agricultural packaging film"),
          intro: L(
            "فیلم محلول در آب برای آماده‌سازی بسته‌های دوزبندی‌شده مواد کشاورزی است. جنس فیلم و دوخت با فرمول ماده داخل بسته تطبیق داده می‌شود.",
            "A water-soluble film for preparing measured packs of agricultural materials. Film material and the seal are matched to the formula inside the pack.",
          ),
          application: L(
            "بسته‌بندی محصولات کشاورزی سازگار که برای مصرف در آب آماده می‌شوند.",
            "Packing compatible agricultural products that are prepared for use in water.",
          ),
          types: L(
            "گرید مواد خشک و گرید فرمول‌های مایع سازگار، با انتخاب بر اساس سازگاری و شرایط مصرف.",
            "A grade for dry materials and a grade for compatible liquid formulas, chosen for compatibility and the conditions of use.",
          ),
          sizes: L(
            "ضخامت فیلم، عرض و طول رول و ابعاد بسته نهایی. نمونه مرجع فیلم بسته‌بندی Arrow، ۲۵ تا ۸۰ میکرون.",
            "Film thickness, roll width and length, and the dimensions of the finished pack. A reference agricultural packaging film (Arrow) is 25 to 80 microns.",
          ),
          specs: Ls(
            [
              "سازگاری با محتوا",
              "نرخ انحلال با دما و سختی مشخص آب",
              "مقاومت سوراخ‌شدن",
              "استحکام دوخت",
              "نفوذپذیری رطوبت",
            ],
            [
              "Compatibility with the contents",
              "Dissolution rate at a stated water temperature and hardness",
              "Puncture resistance",
              "Seal strength",
              "Moisture permeability",
            ],
          ),
        },
        {
          slug: "pva-shrink-wrap-film",
          image: { slug: "pva-shrink-wrap-film" },
          name: L("فیلم شرینک‌رپ", "Shrink-wrap film"),
          intro: L(
            "فیلم شرینک‌رپ پس از اعمال گرما دور محصول جمع می‌شود. در این خانواده، انتخاب فیلم با شرایط جمع‌شوندگی و انحلال موردنیاز هماهنگ می‌شود.",
            "Shrink-wrap film contracts around the product once heat is applied. In this family, the film is chosen to match the required shrinkage and dissolution.",
          ),
          application: L(
            "بسته‌بندی جمع‌شونده برای قطعات یا بسته‌های سازگار با دمای تونل.",
            "Shrink packaging for parts or packs that can tolerate the tunnel temperature.",
          ),
          types: L(
            "فیلم تخت، نیم‌تا یا لوله‌ای به‌عنوان قالب عرضه قابل بررسی.",
            "Flat, center-folded, or tubular film can be considered as the supply form.",
          ),
          sizes: L(
            "ضخامت به میکرون، عرض فیلم، طول رول و قطر بوبین.",
            "Thickness in microns, film width, roll length, and core diameter.",
          ),
          specs: Ls(
            [
              "درصد جمع‌شوندگی در جهت طولی و عرضی با ذکر دما و زمان",
              "بازه دمایی فرایند",
              "استحکام دوخت",
              "آزمون انحلال",
            ],
            [
              "Shrinkage percentage in the machine and transverse directions, with temperature and time",
              "Process temperature range",
              "Seal strength",
              "Dissolution test",
            ],
          ),
        },
        {
          slug: "soluble-seed-tape",
          image: { slug: "soluble-seed-tape" },
          name: L("نوار بذر محلول", "Soluble seed tape"),
          intro: L(
            "نوار محلول در آب، بذرها را در فاصله‌های مشخص نگه می‌دارد و قرارگیری آن‌ها را در مسیر کاشت ساده‌تر می‌کند.",
            "Water-soluble tape holds seeds at set spacing and makes it easier to place them along the sowing path.",
          ),
          application: L(
            "کاشت خطی بذر در بسترهای کشت، با فاصله متناسب با گونه و شیوه کاشت.",
            "In-line sowing in growing beds, with spacing suited to the species and the planting method.",
          ),
          types: L(
            "نوار تک‌ردیفه یا چندردیفه و مدل‌های با فاصله‌های مختلف بذر، در صورت عرضه.",
            "Single-row or multi-row tape, and models with different seed spacing, where offered.",
          ),
          sizes: L(
            "عرض نوار، طول رول و گام بذر. نمونه مرجع CiYu با عرض ۲۵ میلی‌متر و ضخامت ۲۰ میکرون.",
            "Tape width, roll length, and seed pitch. A CiYu reference is 25 mm wide and 20 microns thick.",
          ),
          specs: Ls(
            [
              "استحکام نوار خشک",
              "تغییر رفتار در رطوبت",
              "زمان بازشدن در شرایط آزمون",
              "سازگاری با بذر",
              "آزمون جوانه‌زنی",
            ],
            [
              "Dry tape strength",
              "Change in behavior with humidity",
              "Opening time under the test conditions",
              "Compatibility with the seed",
              "Germination test",
            ],
          ),
        },
        {
          slug: "embroidery-soluble-film",
          image: { slug: "embroidery-soluble-film" },
          name: L("فیلم‌های محلول گلدوزی", "Soluble embroidery films"),
          intro: L(
            "فیلم محلول در آب به‌عنوان لایه موقت روی پارچه یا پشت آن قرار می‌گیرد تا هنگام دوخت، طرح و سطح کار پایدارتر بمانند.",
            "Water-soluble film is placed as a temporary layer on the fabric or behind it so the design and the work surface stay steadier during stitching.",
          ),
          application: L(
            "گلدوزی ماشینی روی پارچه‌های پرزدار، کشسان یا ظریف و اجرای برخی طرح‌های توری.",
            "Machine embroidery on napped, stretch, or delicate fabrics, and some lace designs.",
          ),
          types: L(
            "فیلم رویه، فیلم پشت‌کار و مدل‌های سبک یا تقویت‌شده.",
            "Topping film, backing film, and lightweight or reinforced grades.",
          ),
          sizes: L(
            "ضخامت، عرض و طول رول. نمونه‌های مرجع Madeira با ضخامت ۲۰، ۳۵ و ۹۰ میکرون.",
            "Thickness, roll width, and roll length. Madeira reference films are 20, 35, and 90 microns thick.",
          ),
          specs: Ls(
            [
              "زمان حذف در آب با دمای مشخص",
              "باقی‌مانده پس از شست‌وشو",
              "کشش",
              "مقاومت پارگی",
              "شرایط انبارش",
            ],
            [
              "Removal time in water at a stated temperature",
              "Residue after washing",
              "Tensile strength",
              "Tear resistance",
              "Storage conditions",
            ],
          ),
        },
      ],
    },
  ],
};

const membranes: Department = {
  id: "industrial-membranes",
  title: L("غشاهای صنعتی", "Industrial membranes"),
  hero: L(
    "دپارتمان غشاهای صنعتی GXPORE مجموعه‌ای از غشاها، فیلترها و قطعات تخصصی را برای جداسازی ذرات، کنترل جریان، انتقال مایع یا پخش گاز در بر می‌گیرد. محصولات این دپارتمان در هشت حوزه کاربردی ارائه می‌شوند. برای بررسی محصولات، حوزه موردنظر را انتخاب کنید.",
    "GXPORE’s industrial membranes department brings together membranes, filters, and specialized components for particle separation, flow control, liquid transfer, or gas dispersion. Products in this department are offered in eight application areas. Choose an area to review its products.",
  ),
  groups: [
    {
      id: "medical-equipment",
      title: L("تجهیزات پزشکی", "Medical equipment"),
      products: [
        {
          slug: "dialysis-hollow-fiber",
          image: { slug: "dialysis-filter", mediaIndex: 1 },
          name: L("هالوفایبر دیالیز", "Dialysis hollow fiber"),
          intro: L(
            "هالوفایبر یک رشته غشایی توخالی است که به‌عنوان جزء داخلی دیالایزر به کار می‌رود. مشخصات رشته در کنار طراحی کل ماژول، بر انتقال آب و مواد محلول اثر می‌گذارد.",
            "Hollow fiber is a tubular membrane strand used as an internal component of a dialyzer. Together with the design of the whole module, the strand’s specification affects the transfer of water and solutes.",
          ),
          application: L(
            "توسعه و ساخت دسته الیاف غشایی برای ماژول دیالیز.",
            "Development and manufacture of a membrane-fiber bundle for a dialysis module.",
          ),
          types: L(
            "گریدها بر اساس جنس غشا، قطر و نفوذپذیری الیاف در ماژول نهایی.",
            "Grades follow the membrane material, the fiber diameter, and the permeability in the finished module.",
          ),
          sizes: L(
            "قطر داخلی، قطر خارجی، ضخامت دیواره به میکرون و طول برش به میلی‌متر. نمونه مرجع پژوهشی ۱۸۵ و ۲۱۰ میکرون قطر داخلی.",
            "Inner diameter, outer diameter, wall thickness in microns, and cut length in millimetres. A research reference cites inner diameters of 185 and 210 microns.",
          ),
          specs: Ls(
            [
              "جنس",
              "نفوذپذیری هیدرولیکی و ضرایب عبور با ذکر شرایط آزمون",
              "یکپارچگی الیاف",
              "پایداری مکانیکی",
            ],
            [
              "Material",
              "Hydraulic permeability and sieving coefficients, with the test conditions",
              "Fiber integrity",
              "Mechanical stability",
            ],
          ),
        },
        {
          slug: "oxygen-humidifier-bottle-filter",
          image: { slug: "oxygen-humidifier-bottle-filter" },
          name: L("فیلتر همودیفایر", "Humidifier filter"),
          intro: L(
            "قطعه‌ای متخلخل برای مجموعه مرطوب‌کننده است. محل نصب و نقش قطعه، مانند پخش جریان هوا یا فیلتراسیون ورودی، تابع طراحی دستگاه است.",
            "A porous part for a humidifier assembly. Where it is fitted, and its role — such as spreading the airflow or filtering the inlet — follows the design of the device.",
          ),
          application: L(
            "مونتاژ در مجموعه مرطوب‌کننده متناسب با نقشه و مسیر جریان دستگاه.",
            "Assembly into the humidifier unit, following the device drawing and flow path.",
          ),
          types: L(
            "قطعات دیسکی یا استوانه‌ای و مدل‌های متناسب با محل نصب و نوع عملکرد.",
            "Disc or cylindrical parts, and models matched to the mounting position and the function.",
          ),
          sizes: L(
            "قطر، ضخامت یا طول قطعه، قطر قسمت اتصال و تلرانس نصب.",
            "Diameter, thickness or length of the part, connection diameter, and fitting tolerance.",
          ),
          specs: Ls(
            [
              "جنس",
              "دبی و افت فشار",
              "رفتار در محیط مرطوب و در صورت نقش دیفیوزر، یکنواختی حباب",
              "مشخصات سازگاری دستگاه از نقشه محصول",
            ],
            [
              "Material",
              "Flow rate and pressure drop",
              "Behavior in a humid environment and, where it acts as a diffuser, bubble uniformity",
              "Device-compatibility data from the product drawing",
            ],
          ),
        },
        {
          slug: "dialysis-filter",
          image: { slug: "dialysis-filter" },
          name: L("فیلتر دیالیز", "Dialysis filter"),
          intro: L(
            "واحد فیلتراسیون مورد استفاده در سامانه دیالیز است. شرح عملکرد هر مدل بر اساس نوع مسیر سیال، محل نصب و نقش فیلتر در سامانه نوشته می‌شود.",
            "A filtration unit used in a dialysis system. Each model’s function is described from the fluid path, the mounting position, and the filter’s role in the system.",
          ),
          application: L(
            "مونتاژ در بخش تعریف‌شده دستگاه دیالیز، مطابق مشخصات همان مدل.",
            "Assembly into the defined section of the dialysis device, according to that model’s specification.",
          ),
          types: L(
            "کدها بر اساس نوع واحد، مسیر سیال و نوع اتصال. در صورت دیالایزر کامل، رده‌ها با سطح غشا و عملکرد تفکیک شوند.",
            "Codes follow the unit type, the fluid path, and the connection. For a complete dialyzer, classes are separated by membrane area and performance.",
          ),
          sizes: L(
            "طول، قطر و ابعاد پورت‌ها. برای دیالایزر کامل، سطح مؤثر غشا نیز به مترمربع درج شود.",
            "Length, diameter, and port dimensions. For a complete dialyzer, the effective membrane area is also stated in square metres.",
          ),
          specs: Ls(
            [
              "نوع و جنس المان",
              "دبی و افت فشار یا، برای دیالایزر کامل، KUF",
              "کلیرانس با شرایط آزمون",
              "حجم پرایم",
              "وضعیت استریل طبق مستندات",
            ],
            [
              "Element type and material",
              "Flow rate and pressure drop, or, for a complete dialyzer, KUF",
              "Clearance, with the test conditions",
              "Priming volume",
              "Sterile status, according to the documentation",
            ],
          ),
        },
        {
          slug: "stopper-valve-filter",
          image: { slug: "stopper-valve-filter" },
          name: L("فیلتر توقف جریان کیسه ساکشن", "Suction-bag flow-stop filter"),
          intro: L(
            "فیلتر در مسیر هوای کیسه ساکشن قرار می‌گیرد. نوع خودمسدودشونده برای توقف جریان پس از تماس با مایع طراحی می‌شود.",
            "The filter sits in the air path of a suction bag. The self-sealing type is designed to stop the flow after contact with liquid.",
          ),
          application: L(
            "استفاده در کیسه و ظرف جمع‌آوری ترشحات، با هندسه متناسب با محفظه نصب.",
            "Use in a bag or canister for collecting secretions, with a geometry that fits the housing.",
          ),
          types: L(
            "مدل‌های فشاری یا دارای نشیمن اختصاصی، براساس نقشه مونتاژ.",
            "Press-fit models, or models with a dedicated seat, according to the assembly drawing.",
          ),
          sizes: L(
            "قطر قطعه، ارتفاع، اندازه نشیمن و تلرانس نصب به میلی‌متر.",
            "Part diameter, height, seat size, and fitting tolerance, in millimetres.",
          ),
          specs: Ls(
            [
              "دبی هوای خشک در خلأ مشخص",
              "زمان توقف پس از خیس‌شدن",
              "نشتی بعد از توقف",
              "افت فشار",
              "حد خلأ آزمون",
              "راندمان میکروبی فقط برای مدل دارای نتیجه آزمون",
            ],
            [
              "Dry-air flow at a stated vacuum",
              "Shutoff time after wetting",
              "Leakage after shutoff",
              "Pressure drop",
              "Test vacuum limit",
              "Microbial efficiency, only for a model that has a test result",
            ],
          ),
        },
      ],
    },
    {
      id: "laboratory-filters",
      title: L("فیلترهای آزمایشگاهی", "Laboratory filters"),
      products: [
        {
          slug: "pipette-tips-filter",
          image: { slug: "pipette-tips-filter" },
          name: L("فیلتر سرسمپلر", "Pipette-tip filter"),
          intro: L(
            "قطعه فیلتر داخل سرسمپلر قرار می‌گیرد و برای کاهش انتقال آئروسل یا ورود ناخواسته مایع به بدنه پیپت به کار می‌رود.",
            "The filter piece sits inside the pipette tip and is used to reduce aerosol carry-over or unwanted liquid entering the pipette body.",
          ),
          application: L(
            "سرسمپلر دستی یا رباتیک در محیط آزمایشگاهی، بر اساس سازگاری هندسه.",
            "Manual or robotic pipette tips in the laboratory, where the geometry is compatible.",
          ),
          types: L(
            "فیلترهای آب‌گریز، یا مدلهای با ویژگی کنترل مایع، متناسب با نوع نوک.",
            "Hydrophobic filters, or models with liquid-control behavior, matched to the tip type.",
          ),
          sizes: L(
            "قطر، طول و تراکم فیلتر، به همراه حجم اسمی سرسمپلر و عمق نصب.",
            "Filter diameter, length, and density, together with the nominal tip volume and the insertion depth.",
          ),
          specs: Ls(
            [
              "جنس فیلتر",
              "توزیع اندازه حفره",
              "مقاومت جریان هوا",
              "آزمون عبور آئروسل",
              "کنترل آلودگی در صورت مستند بودن",
            ],
            [
              "Filter material",
              "Pore-size distribution",
              "Airflow resistance",
              "Aerosol passage test",
              "Contamination control, where it is documented",
            ],
          ),
        },
        {
          slug: "empty-gravity-flow-nucleic-acid-purification-columns",
          image: { slug: "empty-gravity-flow-nucleic-acid-purification-columns" },
          name: L("فیلتر تصفیه اسید نوکلئیک", "Nucleic acid purification filter"),
          intro: L(
            "جزء فیلتراسیون یا نگهدارنده بستر در ستون‌های استخراج و خالص‌سازی اسید نوکلئیک است. نقش فیلتر در گردش نمونه، متناسب با طراحی کارتریج تعیین می‌شود.",
            "A filtration component, or a bed support, in columns for extracting and purifying nucleic acid. The filter’s role in sample flow is set by the cartridge design.",
          ),
          application: L(
            "استفاده در ستون یا کارتریج خالص‌سازی آزمایشگاهی DNA و RNA.",
            "Use in a laboratory column or cartridge for purifying DNA and RNA.",
          ),
          types: L(
            "دیسک نگهدارنده بستر یا مجموعه غشایی ستون، طبق طراحی و مدل محصول.",
            "A bed-support disc, or the column’s membrane assembly, according to the design and the product model.",
          ),
          sizes: L(
            "قطر و ضخامت دیسک و قطر داخلی محل نصب به میلی‌متر.",
            "Disc diameter and thickness, and the inner diameter of the seat, in millimetres.",
          ),
          specs: Ls(
            [
              "جنس و ساختار غشا یا نگهدارنده",
              "دبی",
              "مقاومت شیمیایی",
              "بازیابی برای سامانه کامل",
              "کنترل آلودگی بر اساس داده آزمون",
            ],
            [
              "Material and structure of the membrane or support",
              "Flow rate",
              "Chemical resistance",
              "Recovery for the complete system",
              "Contamination control, based on test data",
            ],
          ),
        },
        {
          slug: "syringe-filters",
          image: { slug: "syringe-filters" },
          name: L("فیلتر سرنگ", "Syringe filter"),
          intro: L(
            "فیلتر متصل به سرنگ برای حذف ذرات معلق از نمونه پیش از آنالیز است. انتخاب غشا با نوع حلال و اندازه ذرات هدف انجام می‌شود.",
            "A filter fitted to a syringe removes suspended particles from a sample before analysis. The membrane is chosen for the solvent and the target particle size.",
          ),
          application: L(
            "آماده‌سازی نمونه برای دستگاه‌های آنالیز یا آزمون انحلال.",
            "Sample preparation for analytical instruments or a dissolution test.",
          ),
          types: L(
            "غشاهای مرجع PES، PVDF، PTFE و سلولز بازتولیدشده، در صورت تطبیق با سبد محصول.",
            "Reference membranes in PES, PVDF, PTFE, and regenerated cellulose, where they match the product range.",
          ),
          sizes: L(
            "نمونه مرجع Cobetter، قطر بدنه ۱۳، ۲۵ یا ۳۳ میلی‌متر و اندازه حفره ۰٫۲۲ یا ۰٫۴۵ میکرون در برخی مدل‌ها.",
            "A Cobetter reference uses a body diameter of 13, 25, or 33 mm, and a pore size of 0.22 or 0.45 microns on some models.",
          ),
          specs: Ls(
            [
              "جنس بدنه و غشا",
              "نوع اتصال",
              "افت فشار",
              "دبی",
              "حجم مرده",
              "سازگاری شیمیایی",
              "وضعیت استریل",
            ],
            [
              "Housing and membrane material",
              "Connection type",
              "Pressure drop",
              "Flow rate",
              "Hold-up volume",
              "Chemical compatibility",
              "Sterile status",
            ],
          ),
        },
      ],
    },
    {
      id: "air-care",
      title: L("مراقبت از هوا", "Air care"),
      products: [
        {
          slug: "perfume-wicks",
          image: { slug: "perfume-wicks" },
          name: L("فتیله عطر", "Fragrance wick"),
          intro: L(
            "فتیله متخلخل، مایع معطر را با عمل موئینگی از مخزن به سطح تبخیر منتقل می‌کند.",
            "A porous wick carries fragrant liquid by capillary action from the reservoir to the evaporation surface.",
          ),
          application: L(
            "خوشبوکننده‌های برقی یا سیستم‌های انتشار غیربرقی سازگار با فتیله.",
            "Plug-in fresheners, or non-electric diffusion systems that are compatible with a wick.",
          ),
          types: L(
            "مدل استوانه‌ای، تخت یا با هندسه اختصاصی ظرف و گرم‌کن.",
            "Cylindrical, flat, or a geometry specific to the container and the heater.",
          ),
          sizes: L(
            "طول، قطر یا عرض و ضخامت، و طول بیرون‌مانده از مخزن.",
            "Length, diameter or width and thickness, and the length that extends out of the reservoir.",
          ),
          specs: Ls(
            [
              "جنس",
              "نرخ جذب و انتقال",
              "ارتفاع بالا‌روی",
              "نرخ مصرف مایع",
              "سازگاری با فرمول عطر",
            ],
            [
              "Material",
              "Absorption and transfer rate",
              "Wicking height",
              "Liquid consumption rate",
              "Compatibility with the fragrance formula",
            ],
          ),
        },
        {
          slug: "insecticide-wicks",
          image: { slug: "insecticide-wicks" },
          name: L("فتیله حشره‌کش", "Insecticide wick"),
          intro: L(
            "فتیله مایع را از مخزن به ناحیه گرم‌کن می‌رساند تا دستگاه بتواند آن را در شرایط طراحی خود تبخیر کند.",
            "The wick carries liquid from the reservoir to the heater zone so the device can evaporate it under its design conditions.",
          ),
          application: L(
            "دستگاه برقی حشره‌کش مایع متناسب با نقشه مخزن و گرم‌کن.",
            "An electric liquid-insecticide device, matched to the reservoir and heater drawing.",
          ),
          types: L(
            "مدل‌ها بر اساس جنس، شکل و نرخ انتقال مایع.",
            "Models differ by material, shape, and liquid transfer rate.",
          ),
          sizes: L(
            "قطر، طول و عمق نصب در بطری، با تلرانس فیت.",
            "Diameter, length, and insertion depth in the bottle, with the fit tolerance.",
          ),
          specs: Ls(
            [
              "ارتفاع موئینگی",
              "نرخ انتقال",
              "سازگاری با فرمول مایع",
              "پایداری حرارتی",
              "نرخ مصرف در آزمون دستگاه",
            ],
            [
              "Capillary rise",
              "Transfer rate",
              "Compatibility with the liquid formula",
              "Thermal stability",
              "Consumption rate in the device test",
            ],
          ),
        },
      ],
    },
    {
      id: "industrial",
      title: L("صنعتی", "Industrial"),
      products: [
        {
          slug: "profile-ii-filters",
          image: { slug: "profile-ii-filters" },
          name: L("فیلتر غبارگیر", "Dust-collector filter"),
          intro: L(
            "المان متخلخل برای نگه‌داشت ذرات معلق در جریان هوا یا گاز است. سطح مؤثر و ساختار مدیا بر افت فشار و ظرفیت غبارگیری اثر می‌گذارند.",
            "A porous element that retains suspended particles in an air or gas stream. Effective area and media structure affect pressure drop and dust-holding capacity.",
          ),
          application: L(
            "ورودی هوای ماشین‌آلات یا سامانه‌های مکش و غبارگیری صنعتی.",
            "Machinery air inlets, or industrial suction and dust-collection systems.",
          ),
          types: L(
            "مدل صفحه‌ای، لوله‌ای یا کارتریجی بر اساس محفظه.",
            "Panel, tubular, or cartridge models, according to the housing.",
          ),
          sizes: L(
            "طول، قطر، ضخامت و سطح مؤثر فیلتراسیون.",
            "Length, diameter, thickness, and effective filtration area.",
          ),
          specs: Ls(
            [
              "راندمان در اندازه ذرات تعریف‌شده",
              "افت فشار اولیه",
              "ظرفیت نگهداشت گردوغبار",
              "دمای مجاز",
              "شرایط احیا",
            ],
            [
              "Efficiency at a defined particle size",
              "Initial pressure drop",
              "Dust-holding capacity",
              "Allowable temperature",
              "Regeneration conditions",
            ],
          ),
        },
        {
          slug: "pneumatic-silencer",
          image: { slug: "pneumatic-silencer" },
          name: L("صداگیر پنوماتیک", "Pneumatic silencer"),
          intro: L(
            "قطعه متخلخل روی خروجی هوای فشرده نصب می‌شود تا صدای تخلیه را کاهش دهد. انتخاب مدل باید با دبی و فشار برگشتی مجاز تجهیز هماهنگ باشد.",
            "A porous part fitted on a compressed-air outlet to reduce exhaust noise. The model must match the equipment’s flow and the allowable back-pressure.",
          ),
          application: L(
            "خروجی شیر برقی، عملگر یا تجهیزات هوای فشرده.",
            "The outlet of a solenoid valve, an actuator, or compressed-air equipment.",
          ),
          types: L(
            "بدنه پلیمری یا فلزی، با رزوه یا نصب متناسب با تجهیز، در صورت عرضه.",
            "A polymer or metal body, with a thread or a fitting suited to the equipment, where offered.",
          ),
          sizes: L(
            "طول و قطر بدنه، نوع رزوه و سایز اتصال اسمی.",
            "Body length and diameter, thread type, and nominal connection size.",
          ),
          specs: Ls(
            [
              "افت فشار و دبی",
              "فشار و دمای کاری",
              "کاهش صدا بر حسب دسی‌بل با ذکر شرایط آزمون",
              "جنس المان",
            ],
            [
              "Pressure drop and flow rate",
              "Working pressure and temperature",
              "Noise reduction in decibels, with the test conditions",
              "Element material",
            ],
          ),
        },
        {
          slug: "flame-arrestor",
          image: { slug: "flame-arrestor" },
          name: L("شعله‌پوش باتری", "Battery flame arrestor"),
          intro: L(
            "قطعه متخلخل برای مجموعه تهویه باتری است و انتخاب آن باید با مسیر خروج گاز و الزامات آزمون سامانه هماهنگ شود.",
            "A porous part for a battery vent assembly. It must be chosen to match the gas-exit path and the system’s test requirements.",
          ),
          application: L(
            "دریچه باتری در طراحی‌هایی که نیاز به المان تهویه و کنترل عبور شعله دارند.",
            "A battery vent in designs that need a venting element and control of flame passage.",
          ),
          types: L(
            "دیسک، پلاگ یا قطعه دارای نشیمن، طبق نقشه اتصال.",
            "A disc, a plug, or a part with a seat, according to the connection drawing.",
          ),
          sizes: L(
            "قطر، ضخامت، عمق نصب و تلرانس فیت.",
            "Diameter, thickness, insertion depth, and fit tolerance.",
          ),
          specs: Ls(
            [
              "جنس",
              "دبی گاز",
              "افت فشار",
              "سازگاری با الکترولیت",
              "نتایج آزمون عبور شعله برای مجموعه واقعی",
            ],
            [
              "Material",
              "Gas flow rate",
              "Pressure drop",
              "Compatibility with the electrolyte",
              "Flame-transmission test results for the real assembly",
            ],
          ),
        },
        {
          slug: "diffusion-tubes",
          image: { slug: "diffusion-tubes" },
          name: L("لوله‌های دیفیوزر", "Diffuser tubes"),
          intro: L(
            "جداره متخلخل لوله، گاز ورودی را در طول بدنه توزیع می‌کند. قطر و طول فعال بر الگوی پخش و افت فشار اثر دارند.",
            "The porous wall of the tube distributes incoming gas along the body. Diameter and active length affect the dispersion pattern and the pressure drop.",
          ),
          application: L(
            "هوادهی مخزن، پخش گاز در مایع یا فرایندهای اختلاط.",
            "Tank aeration, dispersing gas into a liquid, or mixing processes.",
          ),
          types: L(
            "لوله مستقیم، اتصال‌دار یا سر بسته طبق طرح نصب.",
            "A straight tube, a tube with a connection, or a closed end, according to the installation design.",
          ),
          sizes: L(
            "طول فعال، قطر داخلی و خارجی و نوع اتصال.",
            "Active length, inner and outer diameter, and connection type.",
          ),
          specs: Ls(
            [
              "اندازه مؤثر حفرات",
              "دبی و افت فشار",
              "فشار آغاز حباب",
              "پایداری شیمیایی",
              "یکنواختی پخش گاز",
            ],
            [
              "Effective pore size",
              "Flow rate and pressure drop",
              "Bubble-point pressure",
              "Chemical stability",
              "Uniformity of gas dispersion",
            ],
          ),
        },
        {
          slug: "dissolution-filters",
          image: { slug: "dissolution-filters" },
          name: L("فیلتر انحلال", "Dissolution filter"),
          intro: L(
            "فیلتر در مسیر برداشت نمونه دستگاه آزمون انحلال قرار می‌گیرد تا ذرات معلق را پیش از آنالیز جدا کند.",
            "The filter sits in the sampling path of a dissolution-test apparatus so suspended particles are removed before analysis.",
          ),
          application: L(
            "نمونه‌برداری دستی یا خودکار در آزمون‌های آزمایشگاهی انحلال.",
            "Manual or automatic sampling in laboratory dissolution tests.",
          ),
          types: L(
            "نوع روی پروب، درون‌خطی یا اتصال‌دار، بسته به دستگاه.",
            "A probe-tip, in-line, or connected type, depending on the apparatus.",
          ),
          sizes: L(
            "قطر و طول فیلتر، اندازه اتصال و اندازه حفره.",
            "Filter diameter and length, connection size, and pore size.",
          ),
          specs: Ls(
            [
              "جنس مدیا",
              "افت فشار یا دبی نمونه‌برداری",
              "بازیابی ماده آنالیت",
              "جذب سطحی",
              "سازگاری با محیط آزمون",
            ],
            [
              "Media material",
              "Pressure drop or sampling flow rate",
              "Analyte recovery",
              "Surface adsorption",
              "Compatibility with the test medium",
            ],
          ),
        },
        {
          slug: "fluid-reservoir-vents-filters",
          image: { slug: "fluid-reservoir-vents-filters" },
          name: L("فیلتر و دریچه مخزن سیال", "Fluid-reservoir filter and vent"),
          intro: L(
            "مجموعه‌ای برای تهویه مخزن یا حفاظت ورودی و خروجی سیال است. مسیر عبور هوا یا مایع برای هر کد باید مشخص شود.",
            "An assembly for venting a reservoir or protecting a fluid inlet and outlet. The air or liquid path must be stated for each code.",
          ),
          application: L(
            "مخزن ماشین‌آلات و تجهیزات دارای تغییر سطح مایع یا اختلاف فشار.",
            "Reservoirs on machinery and equipment where the liquid level changes or a pressure difference occurs.",
          ),
          types: L(
            "مدل تهویه، فیلتراسیون مسیر سیال یا ترکیبی بر اساس طرح.",
            "A vent model, a fluid-path filtration model, or a combination, according to the design.",
          ),
          sizes: L(
            "ابعاد بدنه و نشیمن، رزوه یا اتصال فشاری و قطر مسیر عبور.",
            "Body and seat dimensions, thread or push-in connection, and the diameter of the flow path.",
          ),
          specs: Ls(
            [
              "جنس",
              "دبی و افت فشار برای سیال مشخص",
              "مقاومت شیمیایی",
              "در صورت وجود، فشار بازشدن دریچه یا فشار ورود مایع",
            ],
            [
              "Material",
              "Flow rate and pressure drop for a stated fluid",
              "Chemical resistance",
              "Where applicable, valve opening pressure or liquid-entry pressure",
            ],
          ),
        },
        {
          slug: "electrolyte-reservoirs-and-wicks",
          image: { slug: "electrolyte-reservoirs-and-wicks" },
          name: L("فتیله الکترولیت", "Electrolyte wick"),
          intro: L(
            "قطعه موئین برای جذب و هدایت الکترولیت به ناحیه تعیین‌شده در طراحی سلول است.",
            "A capillary part that absorbs electrolyte and leads it to the zone defined in the cell design.",
          ),
          application: L(
            "سامانه‌های الکتروشیمیایی سازگار با انتقال موئین الکترولیت.",
            "Electrochemical systems that are compatible with capillary transfer of electrolyte.",
          ),
          types: L(
            "نوار، ورق یا قطعه شکل‌دار متناسب با طراحی سلول.",
            "A strip, a sheet, or a shaped part matched to the cell design.",
          ),
          sizes: L(
            "طول، عرض، ضخامت، تخلخل و تلرانس برش.",
            "Length, width, thickness, porosity, and cutting tolerance.",
          ),
          specs: Ls(
            [
              "ارتفاع و سرعت بالا‌روی",
              "ظرفیت جذب",
              "تغییر ابعاد در تماس با الکترولیت",
              "سازگاری شیمیایی",
            ],
            [
              "Wicking height and speed",
              "Absorption capacity",
              "Dimensional change in contact with the electrolyte",
              "Chemical compatibility",
            ],
          ),
        },
        {
          slug: "separators-and-isolators",
          image: { slug: "separators-and-isolators" },
          name: L("سپراتور باتری", "Battery separator"),
          intro: L(
            "جداساز بین الکترودها قرار می‌گیرد و در کنار جداسازی فیزیکی، مسیر انتقال یون را در طراحی سلول فراهم می‌کند.",
            "The separator sits between the electrodes. Besides the physical separation, it provides the ion-transfer path in the cell design.",
          ),
          application: L(
            "سلول‌های باتری سازگار با جنس و ساختار جداکننده.",
            "Battery cells that are compatible with the separator’s material and structure.",
          ),
          types: L(
            "ورق، رول یا قطعه برش‌خورده، بر اساس نوع سلول و شیمی باتری.",
            "Sheet, roll, or a cut piece, according to the cell type and the battery chemistry.",
          ),
          sizes: L(
            "ضخامت، عرض، ابعاد برش و در مدل رولی طول رول.",
            "Thickness, width, cut dimensions, and, for a roll, the roll length.",
          ),
          specs: Ls(
            [
              "تخلخل",
              "مقاومت یونی",
              "خیس‌شوندگی",
              "استحکام سوراخ‌شدن و کشش",
              "پایداری ابعادی در دمای مشخص",
            ],
            [
              "Porosity",
              "Ionic resistance",
              "Wettability",
              "Puncture strength and tensile strength",
              "Dimensional stability at a stated temperature",
            ],
          ),
        },
      ],
    },
    {
      id: "water-filters",
      title: L("فیلتر های آب", "Water filters"),
      products: [
        {
          slug: "carbon-block-pre-filters",
          image: { slug: "carbon-block-pre-filters" },
          name: L("فیلتر کربن بلاک", "Carbon block filter"),
          intro: L(
            "بلوک کربن فعال در مسیر آب قرار می‌گیرد و برای کاهش برخی ترکیبات قابل جذب و ذرات، مطابق آزمون هر مدل، استفاده می‌شود.",
            "An activated-carbon block is placed in the water path and is used, according to each model’s test, to reduce certain adsorbable compounds and particles.",
          ),
          application: L(
            "یک مرحله از سامانه تصفیه آب یا تجهیزات مصرف آب.",
            "One stage of a water-treatment system, or of equipment that uses water.",
          ),
          types: L(
            "مدل بلاک خام یا کارتریج مونتاژشده با انواع درپوش و اتصال.",
            "A bare block, or an assembled cartridge with different end caps and connections.",
          ),
          sizes: L(
            "طول، قطر داخلی و خارجی و ابعاد نشیمن.",
            "Length, inner and outer diameter, and seat dimensions.",
          ),
          specs: Ls(
            [
              "نوع کربن و بایندر",
              "دبی اسمی",
              "افت فشار",
              "ظرفیت یا عمر با شرایط آزمون",
              "عملکرد کاهش مواد برای شاخص‌های آزموده‌شده",
            ],
            [
              "Carbon type and binder",
              "Nominal flow rate",
              "Pressure drop",
              "Capacity or service life, with the test conditions",
              "Reduction performance for the indicators that were tested",
            ],
          ),
        },
        {
          slug: "aquarium-diffuser",
          image: { slug: "aquarium-diffuser" },
          name: L("دیفیوزر آکواریوم", "Aquarium diffuser"),
          intro: L(
            "دیفیوزر، هوای پمپ را از سطح متخلخل عبور می‌دهد و آن را به شکل حباب در آب توزیع می‌کند.",
            "The diffuser passes air from the pump through a porous surface and distributes it in the water as bubbles.",
          ),
          application: L(
            "هوادهی آکواریوم و مخازن کوچک پرورش یا نگهداری آبزیان.",
            "Aeration of aquariums and small tanks for raising or keeping aquatic animals.",
          ),
          types: L(
            "مدل دیسکی، استوانه‌ای یا لوله‌ای با اتصال شیلنگ.",
            "A disc, cylindrical, or tubular model, with a hose connection.",
          ),
          sizes: L(
            "قطر، طول یا قطر دیسک و قطر شیلنگ سازگار.",
            "Diameter, length or disc diameter, and the compatible hose diameter.",
          ),
          specs: Ls(
            [
              "دبی هوا",
              "فشار آغاز حباب",
              "یکنواختی پخش",
              "عمق متناسب",
              "روش تمیزکاری",
            ],
            [
              "Air flow rate",
              "Bubble-point pressure",
              "Dispersion uniformity",
              "Suitable depth",
              "Cleaning method",
            ],
          ),
        },
        {
          slug: "swimming-pool-filters",
          image: {
            slug: "swimming-pool-filters",
            baseImages: ["/products/swimming-pool-filters-0.png"],
          },
          name: L("فیلتر استخر", "Pool filter"),
          intro: L(
            "المان فیلتر در چرخه گردش آب استخر، ذرات معلق را بر اساس طراحی سامانه جدا می‌کند.",
            "The filter element in a pool’s circulation loop removes suspended particles according to the system design.",
          ),
          application: L(
            "فیلتراسیون آب استخر، حوضچه و سامانه بازچرخانی سازگار.",
            "Filtration of water in a pool, a pond, or a compatible recirculation system.",
          ),
          types: L(
            "کارتریج یا المان استوانه‌ای متناسب با هوزینگ.",
            "A cartridge or a cylindrical element suited to the housing.",
          ),
          sizes: L(
            "طول، قطر، سطح فیلتراسیون و اندازه دهانه یا اتصالات.",
            "Length, diameter, filtration area, and the size of the opening or the connections.",
          ),
          specs: Ls(
            [
              "دبی کاری",
              "رتبه فیلتراسیون",
              "افت فشار نو",
              "حد تعویض یا شست‌وشو",
              "سازگاری با مواد گندزدایی رایج سامانه",
            ],
            [
              "Working flow rate",
              "Filtration rating",
              "Clean pressure drop",
              "Replacement or wash limit",
              "Compatibility with the disinfectants commonly used in the system",
            ],
          ),
        },
      ],
    },
    {
      id: "oil-gas",
      title: L("نفت و گاز", "Oil and gas"),
      products: [
        {
          slug: "sintered-filter-cartridge",
          image: { slug: "sintered-filter-cartridge" },
          name: L("کارتریج فیلتر سینترشده فلزی", "Sintered metal filter cartridge"),
          intro: L(
            "المان فلزی متخلخل برای جداسازی ذرات از جریان مایع یا گاز صنعتی است. جنس و رتبه فیلتراسیون با شرایط فرایند انتخاب می‌شود.",
            "A porous metal element for separating particles from an industrial liquid or gas stream. Material and filtration rating are chosen for the process conditions.",
          ),
          application: L(
            "نقاط فیلتراسیون فرایندی، حفاظت از شیر یا تجهیز و پیش‌فیلتراسیون سیال صنعتی.",
            "Process filtration points, protection of a valve or a piece of equipment, and prefiltration of an industrial fluid.",
          ),
          types: L(
            "لوله‌ای، کارتریج با درپوش جوشی یا اتصال رزوه‌ای متناسب با هوزینگ.",
            "Tubular, or a cartridge with a welded end cap or a threaded connection suited to the housing.",
          ),
          sizes: L(
            "طول، قطر داخلی و خارجی، ضخامت جداره و نوع اتصال.",
            "Length, inner and outer diameter, wall thickness, and connection type.",
          ),
          specs: Ls(
            [
              "آلیاژ",
              "رتبه اسمی یا مطلق با روش آزمون",
              "دبی و افت فشار",
              "حداکثر اختلاف فشار",
              "دمای مجاز",
              "روش احیا",
            ],
            [
              "Alloy",
              "Nominal or absolute rating, with the test method",
              "Flow rate and pressure drop",
              "Maximum differential pressure",
              "Allowable temperature",
              "Regeneration method",
            ],
          ),
        },
        {
          slug: "sintered-porous-metal-filter-disc-20-micron",
          image: { slug: "sintered-porous-metal-filter-disc-20-micron" },
          name: L("دیسک فیلتر فلزی ۲۰ میکرون", "20-micron metal filter disc"),
          intro: L(
            "المان دایره‌ای فلزی متخلخل برای جداسازی ذرات در مسیرهای فشرده است. رتبه ۲۰ میکرون باید همراه با مبنای اندازه‌گیری در دیتاشیت معرفی شود.",
            "A circular porous metal element for separating particles in compact flow paths. The 20-micron rating should be stated in the datasheet together with the basis of measurement.",
          ),
          application: L(
            "فیلتراسیون در اتصالات کوچک، ابزار دقیق یا حفاظت از تجهیزات فرایندی.",
            "Filtration in small fittings, instrumentation, or protection of process equipment.",
          ),
          types: L(
            "دیسک تخت یا دیسک دارای لبه و نگهدارنده، طبق نقشه.",
            "A flat disc, or a disc with a rim and a retainer, according to the drawing.",
          ),
          sizes: L(
            "رتبه ۲۰ میکرون طبق عنوان محصول، قطر و ضخامت دیسک بر اساس نقشه ساخت.",
            "A 20-micron rating, as in the product name, with disc diameter and thickness taken from the manufacturing drawing.",
          ),
          specs: Ls(
            [
              "اسمی یا مطلق بودن رتبه",
              "آلیاژ",
              "افت فشار",
              "دبی",
              "فشار تفاضلی مجاز",
              "آزمون یکپارچگی",
            ],
            [
              "Whether the rating is nominal or absolute",
              "Alloy",
              "Pressure drop",
              "Flow rate",
              "Allowable differential pressure",
              "Integrity test",
            ],
          ),
        },
      ],
    },
    {
      id: "stationery",
      title: L("لوازم التحریر", "Stationery"),
      products: [
        {
          slug: "highlighter-nib",
          image: { slug: "highlighter-nib" },
          name: L("نوک هایلایتر", "Highlighter nib"),
          intro: L(
            "نوک متخلخل، جوهر را از مخزن به سطح کاغذ منتقل می‌کند. هندسه نوک در عرض خط و میزان مصرف جوهر نقش دارد.",
            "A porous nib carries ink from the reservoir to the paper. Nib geometry affects line width and how much ink is used.",
          ),
          application: L(
            "تولید ماژیک هایلایتر و ابزار علامت‌گذاری سازگار.",
            "Manufacture of highlighter markers and compatible marking tools.",
          ),
          types: L(
            "نوک تخت مورب یا شکل‌های اختصاصی متناسب با عرض خط.",
            "A chisel nib, or shapes specific to the line width.",
          ),
          sizes: L(
            "طول قطعه، ابعاد مقطع، زاویه نوک و عرض خط اسمی.",
            "Part length, cross-section dimensions, nib angle, and nominal line width.",
          ),
          specs: Ls(
            [
              "نرخ انتقال جوهر",
              "مقاومت سایشی",
              "تغییر عرض خط در استفاده",
              "سازگاری با جوهر",
            ],
            [
              "Ink transfer rate",
              "Abrasion resistance",
              "Change in line width during use",
              "Compatibility with the ink",
            ],
          ),
        },
      ],
    },
    {
      id: "food-beverage",
      title: L("غذا و نوشیدنی", "Food and beverage"),
      products: [
        {
          slug: "nonalcoholic-beverage-filtration",
          image: { slug: "nonalcoholic-beverage-filtration" },
          name: L("فیلتراسیون نوشیدنی غیرالکلی", "Non-alcoholic beverage filtration"),
          intro: L(
            "راهکار فیلتراسیون مرحله‌ای برای کنترل ذرات و شفافیت در فرآوری نوشیدنی است. نوع المان به کدورت، ترکیب مایع و هدف خط وابسته است.",
            "A staged filtration approach for controlling particles and clarity in beverage processing. The element type depends on turbidity, the liquid composition, and the aim of the line.",
          ),
          application: L(
            "پیش‌فیلتراسیون و شفاف‌سازی نوشیدنی غیرالکلی یا آب فرایندی در خطوط سازگار.",
            "Prefiltration and clarification of a non-alcoholic beverage, or of process water, on compatible lines.",
          ),
          types: L(
            "المان عمقی، کارتریج غشایی یا ترکیب مراحل، بر اساس طراحی خط.",
            "A depth element, a membrane cartridge, or a combination of stages, according to the line design.",
          ),
          sizes: L(
            "طول و قطر المان، نوع اتصال و سطح مؤثر فیلتراسیون.",
            "Element length and diameter, connection type, and effective filtration area.",
          ),
          specs: Ls(
            [
              "رتبه حذف",
              "دبی و افت فشار در مایع هدف",
              "سازگاری با شست‌وشوی خط",
              "مدارک تماس با غذا برای هر مدل",
            ],
            [
              "Removal rating",
              "Flow rate and pressure drop in the target liquid",
              "Compatibility with line cleaning",
              "Food-contact documentation for each model",
            ],
          ),
        },
        {
          slug: "juice-filtration",
          image: { slug: "juice-filtration" },
          name: L("فیلتراسیون آبمیوه", "Juice filtration"),
          intro: L(
            "در این کاربرد، نوع فیلتراسیون با مقدار پالپ و میزان شفافیت هدف انتخاب می‌شود. خروجی می‌تواند آبمیوه پالپ‌دار کنترل‌شده یا آبمیوه شفاف باشد.",
            "In this application, the type of filtration is chosen for the amount of pulp and the target clarity. The output can be a juice with controlled pulp or a clear juice.",
          ),
          application: L(
            "کنترل پالپ، پیش‌فیلتراسیون و شفاف‌سازی آبمیوه یا کنسانتره سازگار.",
            "Pulp control, prefiltration, and clarification of juice or a compatible concentrate.",
          ),
          types: L(
            "مرحله درشت‌گیر، فیلتر عمقی یا غشایی بر اساس مقدار پالپ و خواسته فرایند.",
            "A coarse stage, a depth filter, or a membrane, according to the pulp load and what the process requires.",
          ),
          sizes: L(
            "ابعاد المان، نوع اتصال، سطح مؤثر و رتبه جداسازی مدل.",
            "Element dimensions, connection type, effective area, and the model’s separation rating.",
          ),
          specs: Ls(
            [
              "دبی با ویسکوزیته و دمای مشخص",
              "افت فشار",
              "ظرفیت نگهداشت",
              "کدورت ورودی و خروجی",
              "سازگاری با تمیزکاری",
            ],
            [
              "Flow rate at a stated viscosity and temperature",
              "Pressure drop",
              "Holding capacity",
              "Inlet and outlet turbidity",
              "Compatibility with cleaning",
            ],
          ),
        },
      ],
    },
  ],
};

export const departments: Department[] = [biodegradable, membranes];

const slugIndex = new Map<
  string,
  { department: Department; group: DeptGroup; product: DeptProduct }
>();

for (const department of departments) {
  for (const group of department.groups) {
    for (const product of group.products) {
      if (slugIndex.has(product.slug)) {
        throw new Error(`Duplicate department product slug: ${product.slug}`);
      }
      slugIndex.set(product.slug, { department, group, product });
    }
  }
}

const productCount = slugIndex.size;
if (productCount !== 32) {
  throw new Error(`Expected 32 department products, found ${productCount}`);
}

export function getDepartment(id: string): Department | undefined {
  return departments.find((department) => department.id === id);
}

export function getDepartmentGroup(
  departmentId: string,
  groupId: string,
): { department: Department; group: DeptGroup } | undefined {
  const department = getDepartment(departmentId);
  const group = department?.groups.find((item) => item.id === groupId);
  if (!department || !group) return undefined;
  return { department, group };
}

export function getDepartmentProduct(slug: string) {
  return slugIndex.get(slug);
}

export function biodegradableSlugs(): string[] {
  return biodegradable.groups.flatMap((group) =>
    group.products.map((product) => product.slug),
  );
}

export function membraneGroups(): DeptGroup[] {
  return membranes.groups;
}

export function membraneProductParams(): { group: string; slug: string }[] {
  return membranes.groups.flatMap((group) =>
    group.products.map((product) => ({ group: group.id, slug: product.slug })),
  );
}

export function departmentProductPath(
  departmentId: string,
  groupId: string,
  slug: string,
): string {
  if (departmentId === "biodegradable") {
    return `departments/biodegradable/${slug}`;
  }
  return `departments/industrial-membranes/${groupId}/${slug}`;
}
