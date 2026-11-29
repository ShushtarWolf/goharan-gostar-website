import type { Product } from "@/content/products.types";
import type { Localized } from "@/lib/i18n";

/** Hand-verified specs / features from the official site (not placeholder tables). */
export const productSpecOverrides: Partial<
  Record<
    string,
    Partial<Pick<Product, "specsStatus" | "specsTable" | "features" | "homeScene">>
  >
> = {
  "pva-film-blowing-granules": {
    specsStatus: "none",
    features: {
      fa: ["گرانول PVA برای خط فیلم‌دمیدن", "محلول در آب و هم‌راستا با خط فیلم‌های PVA گوهران‌گستر"],
      en: ["PVA granules for blown-film lines", "Water-soluble; part of Goharan Gostar’s PVA film program"],
    },
  },
  "juice-filtration": {
    specsStatus: "none",
    features: {
      fa: ["فیلتراسیون آبمیوه در خط تولید", "سازگار با سامانه‌های کارتریج متخلخل گوهران‌گستر"],
      en: ["Juice clarification on the production line", "Compatible with Goharan Gostar porous cartridge systems"],
    },
  },
  "nonalcoholic-beverage-filtration": {
    specsStatus: "none",
    features: {
      fa: ["تصفیه نوشیدنی غیرالکلی پیش از بسته‌بندی", "هم‌خانواده با راهکارهای فیلتراسیون غذایی شرکت"],
      en: ["Beverage finishing before packaging", "Part of the company’s food-and-beverage filtration family"],
    },
  },
  "pneumatic-silencer": {
    homeScene: "silencer",
    features: {
      fa: [
        "کاهش حداکثری صدای هوای فشرده خروجی",
        "کاهش فشار و شدت هوای خروجی",
        "حذف ناخالصی‌ها و کاهش آلودگی محیط",
        "استحکام بالا و عمر طولانی",
        "نسخه‌های پلاستیکی و فلزی بر اساس کاربرد",
      ],
      en: [
        "Maximum reduction of compressed-air exhaust noise",
        "Lower outlet pressure and intensity",
        "Remove impurities and reduce environmental contamination",
        "High strength and long service life",
        "Plastic or metal versions by application",
      ],
    },
    specsStatus: "ok",
    specsTable: {
      fa: [
        [
          "شماره محصول",
          "مدل (اینچ)",
          "طول (میلیمتر)",
          "قطر (میلیمتر)",
          "اندازه دهانه (میلیمتر)",
          "سطح صدا (دسی‌بل)",
        ],
        ["1", "1/8", "37", "16", "15", "74"],
        ["2", "1/4", "65", "21", "18", "76"],
        ["3", "3/8", "83", "25", "21", "82"],
        ["4", "1/2", "93", "30", "22.5", "82"],
        ["5", "3/4", "100-101", "45", "33", "85"],
        ["6", "1", "102", "45", "32.5", "90"],
      ],
      en: [
        ["No", "Model (inch)", "Length (mm)", "Diameter (mm)", "Port (mm)", "Noise (dB)"],
        ["1", "1/8", "37", "16", "15", "74"],
        ["2", "1/4", "65", "21", "18", "76"],
        ["3", "3/8", "83", "25", "21", "82"],
        ["4", "1/2", "93", "30", "22.5", "82"],
        ["5", "3/4", "100-101", "45", "33", "85"],
        ["6", "1", "102", "45", "32.5", "90"],
      ],
    },
  },
  "pipette-tips-filter": {
    homeScene: "pipette",
    specsStatus: "ok",
    specsTable: {
      fa: [
        ["شماره", "قطر (mm)", "ضخامت (mm)", "حفره (µm)", "کاربرد"],
        ["1", "1.4", "1.6", "10", "10 μL"],
        ["2", "1.6", "3.5", "10", "10 μL"],
        ["3", "1.8", "3.5", "10-10.5", "10 μL"],
        ["4", "2", "3.5", "10", "20 μL"],
        ["5", "2.2", "3.5", "10", "20 μL"],
        ["6", "2.5", "3.5", "10", "20 μL"],
        ["7", "2.8", "3.5", "10", "20 μL"],
        ["8", "3.6", "3.5", "10", "100 μL"],
        ["9", "3.8", "3.5", "10", "100 μL"],
        ["10", "4.1", "3.5", "10", "200 μL"],
        ["11", "4.5", "3.5", "10", "200 μL"],
        ["12", "4.7", "3.5", "10-10.5", "200 μL"],
        ["13", "6.1", "3.5", "10", "500 μL"],
        ["14", "7.0", "4.0", "10", "1000 μL"],
        ["15", "7.1", "4.0", "10.5", "1000 μL"],
        ["16", "7.2", "4.0", "10", "1000 μL"],
        ["17", "7.4", "4.0", "10", "1000 μL"],
        ["18", "9.0", "4.0", "10", "5000 μL"],
        ["19", "12.5", "3.5", "10", "5000 μL"],
        ["20", "14.2", "4.0", "10", "10000 μL"],
      ],
      en: [
        ["No", "Diameter (mm)", "Thickness (mm)", "Pore (µm)", "Use"],
        ["1", "1.4", "1.6", "10", "10 μL"],
        ["2", "1.6", "3.5", "10", "10 μL"],
        ["3", "1.8", "3.5", "10-10.5", "10 μL"],
        ["4", "2", "3.5", "10", "20 μL"],
        ["5", "2.2", "3.5", "10", "20 μL"],
        ["6", "2.5", "3.5", "10", "20 μL"],
        ["7", "2.8", "3.5", "10", "20 μL"],
        ["8", "3.6", "3.5", "10", "100 μL"],
        ["9", "3.8", "3.5", "10", "100 μL"],
        ["10", "4.1", "3.5", "10", "200 μL"],
        ["11", "4.5", "3.5", "10", "200 μL"],
        ["12", "4.7", "3.5", "10-10.5", "200 μL"],
        ["13", "6.1", "3.5", "10", "500 μL"],
        ["14", "7.0", "4.0", "10", "1000 μL"],
        ["15", "7.1", "4.0", "10.5", "1000 μL"],
        ["16", "7.2", "4.0", "10", "1000 μL"],
        ["17", "7.4", "4.0", "10", "1000 μL"],
        ["18", "9.0", "4.0", "10", "5000 μL"],
        ["19", "12.5", "3.5", "10", "5000 μL"],
        ["20", "14.2", "4.0", "10", "10000 μL"],
      ],
    },
  },
  "stopper-valve-filter": {
    homeScene: "medical",
    features: {
      fa: [
        "قطع به‌موقع جریان هنگام پر شدن کیسه",
        "افت فشار کمتر از ۰٫۱ بار",
        "رواداری ابعادی کم",
        "مونتاژ آسان",
      ],
      en: [
        "Timely shutoff when the bag fills",
        "Pressure drop under 0.1 bar",
        "Tight dimensional tolerance",
        "Easy assembly",
      ],
    },
    specsStatus: "ok",
    specsTable: {
      fa: [
        ["عنوان بررسی", "استاندارد بررسی"],
        ["ظاهر", "تمیز، تخت و صاف، بدون خراش و آلودگی"],
        ["قطر خارجی (mm)", "18.1 ± 0.30"],
        ["قطر داخلی (mm)", "11.0 ± 0.20"],
        ["ارتفاع (mm)", "27.6 ± 0.50"],
        ["نوع ماده", "HDPE"],
        ["تخلخل (%)", "≥ 30"],
        ["افت فشار (mmHg)", "≤ 100"],
        ["مقاومت هوا پس از قطع آب (mmHg)", "≥ 450"],
        ["بازه pH", "1-14"],
        ["بازه دما (°C)", "-196 تا 80"],
      ],
      en: [
        ["Item", "Standard"],
        ["Appearance", "Clean, flat, no scratch/contamination"],
        ["External diameter (mm)", "18.1 ± 0.30"],
        ["Internal diameter (mm)", "11.0 ± 0.20"],
        ["Height (mm)", "27.6 ± 0.50"],
        ["Material", "HDPE"],
        ["Porosity (%)", "≥ 30"],
        ["Pressure drop (mmHg)", "≤ 100"],
        ["Air resistance after water block (mmHg)", "≥ 450"],
        ["Working pH", "1-14"],
        ["Working temp (°C)", "-196 to 80"],
      ],
    },
  },
  "dialysis-filter": {
    homeScene: "medical",
    specsStatus: "placeholder",
    specsTable: placeholderBlock(),
  },
  "flame-arrestor": {
    specsStatus: "partial",
    specsTable: {
      fa: [
        ["قطر (mm)", "ضخامت (mm)", "دبی هوا در 100 mbar (L/min)"],
        ["2.5", "0.8", "–"],
        ["10", "2 / 2.25 / 3.2 / 4.75", "8-15"],
        ["12.7", "2 / 2.25 / 3.2 / 4.75", "10-20"],
        ["16.5", "2 / 2.25 / 3.2 / 4.75", "10-20"],
      ],
      en: [
        ["Diameter (mm)", "Thickness (mm)", "Air flow @100 mbar (L/min)"],
        ["2.5", "0.8", "–"],
        ["10", "2 / 2.25 / 3.2 / 4.75", "8-15"],
        ["12.7", "2 / 2.25 / 3.2 / 4.75", "10-20"],
        ["16.5", "2 / 2.25 / 3.2 / 4.75", "10-20"],
      ],
    },
  },
  "oxygen-humidifier-bottle-filter": {
    homeScene: "medical",
  },
};

function placeholderBlock(): Localized<string[][]> {
  return {
    fa: [
      ["ستون اول", "ستون دوم", "ستون سوم", "ستون چهارم"],
      ["ردیف اول", "ردیف دوم", "ردیف سوم", "ردیف چهارم"],
    ],
    en: [
      ["First Column", "Second Column", "Third Column", "Fourth Column"],
      ["First Row", "Second Row", "Third Row", "Fourth Row"],
    ],
  };
}