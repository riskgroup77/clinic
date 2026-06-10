import { Language } from "../types";

export type HomeFeature = {
  id: string;
  icon: "users" | "cpu" | "heart" | "building";
  tab?: string;
};

export const HOME_FEATURES: HomeFeature[] = [
  { id: "experience", icon: "users", tab: "doctors" },
  { id: "technology", icon: "cpu", tab: "clinic" },
  { id: "care", icon: "heart", tab: "clinic" },
  { id: "standards", icon: "building", tab: "contacts" },
];

export const HOME_CARE_STEPS = [
  { id: "diagnostics", progress: 0 },
  { id: "planning", progress: 0.25 },
  { id: "treatment", progress: 0.5 },
  { id: "rehab", progress: 0.75 },
] as const;

type FeatureCopy = Record<
  HomeFeature["id"],
  { title: string; desc: string }
>;

type StepCopy = Record<
  (typeof HOME_CARE_STEPS)[number]["id"],
  { title: string; desc: string }
>;

const features: Record<Language, FeatureCopy> = {
  ru: {
    experience: {
      title: "Опыт и профессионализм",
      desc: "Более 300 квалифицированных специалистов с международной практикой и многолетним опытом работы.",
    },
    technology: {
      title: "Современные технологии",
      desc: "Роботизированные системы, МРТ 3 Tesla, минимально инвазивная хирургия — передовое оборудование мирового уровня.",
    },
    care: {
      title: "Забота о каждом пациенте",
      desc: "Индивидуальный подход, комфортные условия пребывания и сопровождение на всех этапах лечения.",
    },
    standards: {
      title: "Государственные стандарты",
      desc: "Работаем по лицензиям Минздрава, GCP/GLP аккредитация, полная прозрачность и безопасность.",
    },
  },
  en: {
    experience: {
      title: "Experience & Expertise",
      desc: "300+ qualified specialists with international practice and years of clinical excellence.",
    },
    technology: {
      title: "Modern Technologies",
      desc: "Robotic systems, 3 Tesla MRI, minimally invasive surgery — world-class equipment.",
    },
    care: {
      title: "Patient-Centered Care",
      desc: "Individual approach, comfortable stay and support at every stage of treatment.",
    },
    standards: {
      title: "Government Standards",
      desc: "Ministry-licensed, GCP/GLP accredited, full transparency and safety.",
    },
  },
  uz: {
    experience: {
      title: "Tajriba va professionallik",
      desc: "300 dan ortiq malakali mutaxassislar — xalqaro amaliyot va ko'p yillik tajriba.",
    },
    technology: {
      title: "Zamonaviy texnologiyalar",
      desc: "Robot tizimlar, 3 Tesla MRT, minimal invaziv jarrohlik — jahon darajasidagi uskunalar.",
    },
    care: {
      title: "Har bir bemorga g'amxo'rlik",
      desc: "Individual yondashuv, qulay sharoit va davolanishning barcha bosqichlarida hamrohlik.",
    },
    standards: {
      title: "Davlat standartlari",
      desc: "Sog'liqni saqlash vazirligi litsenziyasi, GCP/GLP akkreditatsiyasi, to'liq shaffoflik.",
    },
  },
  tr: {
    experience: {
      title: "Deneyim ve Profesyonellik",
      desc: "Uluslararası deneyime sahip 300'den fazla nitelikli uzman.",
    },
    technology: {
      title: "Modern Teknolojiler",
      desc: "Robotik sistemler, 3 Tesla MR, minimal invaziv cerrahi — dünya standartlarında ekipman.",
    },
    care: {
      title: "Hasta Odaklı Bakım",
      desc: "Bireysel yaklaşım, konforlu konaklama ve tedavinin her aşamasında destek.",
    },
    standards: {
      title: "Devlet Standartları",
      desc: "Bakanlık lisanslı, GCP/GLP akredite, tam şeffaflık ve güvenlik.",
    },
  },
  ar: {
    experience: {
      title: "الخبرة والاحترافية",
      desc: "أكثر من 300 متخصص مؤهل بخبرة دولية وممارسة سريرية طويلة.",
    },
    technology: {
      title: "التقنيات الحديثة",
      desc: "أنظمة روبوتية، رنين مغناطيسي 3 تesla، جراحة طفيفة التوغل — معدات عالمية.",
    },
    care: {
      title: "رعاية كل مريض",
      desc: "نهج فردي، إقامة مريحة ومرافقة في جميع مراحل العلاج.",
    },
    standards: {
      title: "المعايير الحكومية",
      desc: "مرخص من الوزارة، معتمد GCP/GLP، شفافية وسلامة كاملة.",
    },
  },
};

const steps: Record<Language, StepCopy> = {
  ru: {
    diagnostics: {
      title: "Диагностика",
      desc: "Точное обследование на современном оборудовании",
    },
    planning: {
      title: "Планирование",
      desc: "Разработка индивидуального плана лечения",
    },
    treatment: {
      title: "Лечение",
      desc: "Операция и терапия под контролем экспертов",
    },
    rehab: {
      title: "Реабилитация",
      desc: "Восстановление и наблюдение после лечения",
    },
  },
  en: {
    diagnostics: {
      title: "Diagnostics",
      desc: "Precise examination with modern equipment",
    },
    planning: {
      title: "Planning",
      desc: "Individual treatment plan development",
    },
    treatment: {
      title: "Treatment",
      desc: "Surgery and therapy under expert supervision",
    },
    rehab: {
      title: "Rehabilitation",
      desc: "Recovery and follow-up after treatment",
    },
  },
  uz: {
    diagnostics: {
      title: "Diagnostika",
      desc: "Zamonaviy uskunalar bilan aniq tekshiruv",
    },
    planning: {
      title: "Rejalashtirish",
      desc: "Individual davolash rejasini ishlab chiqish",
    },
    treatment: {
      title: "Davolash",
      desc: "Mutaxassislar nazoratida operatsiya va terapiya",
    },
    rehab: {
      title: "Reabilitatsiya",
      desc: "Tiklanish va davolanishdan keyingi kuzatuv",
    },
  },
  tr: {
    diagnostics: {
      title: "Teşhis",
      desc: "Modern ekipmanla hassas muayene",
    },
    planning: {
      title: "Planlama",
      desc: "Bireysel tedavi planı geliştirme",
    },
    treatment: {
      title: "Tedavi",
      desc: "Uzman kontrolünde ameliyat ve terapi",
    },
    rehab: {
      title: "Rehabilitasyon",
      desc: "Tedavi sonrası iyileşme ve takip",
    },
  },
  ar: {
    diagnostics: {
      title: "التشخيص",
      desc: "فحص دقيق بمعدات حديثة",
    },
    planning: {
      title: "التخطيط",
      desc: "وضع خطة علاج فردية",
    },
    treatment: {
      title: "العلاج",
      desc: "جراحة وعلاج تحت إشراف الخبراء",
    },
    rehab: {
      title: "إعادة التأهيل",
      desc: "التعافي والمتابعة بعد العلاج",
    },
  },
};

const heroLead: Record<Language, { title: string; subtitle: string }> = {
  ru: {
    title: "Инновационная хирургия для вашей жизни",
    subtitle:
      "Современные технологии и опытные специалисты для качественного лечения и вашего здоровья",
  },
  en: {
    title: "Innovative Surgery for Your Life",
    subtitle:
      "Modern technology and experienced specialists for quality treatment and your health",
  },
  uz: {
    title: "Hayotingiz uchun innovatsion jarrohlik",
    subtitle:
      "Sifatli davolash va salomatligingiz uchun zamonaviy texnologiyalar va tajribali mutaxassislar",
  },
  tr: {
    title: "Yaşamınız için yenilikçi cerrahi",
    subtitle:
      "Kaliteli tedavi ve sağlığınız için modern teknoloji ve deneyimli uzmanlar",
  },
  ar: {
    title: "جراحة مبتكرة من أجل حياتك",
    subtitle:
      "تقنيات حديثة ومتخصصون ذوو خبرة لعلاج عالي الجودة وصحتك",
  },
};

export function getHomeFeature(id: HomeFeature["id"], language: Language) {
  const map = features[language] || features.ru;
  return map[id];
}

export function getHomeStep(
  id: (typeof HOME_CARE_STEPS)[number]["id"],
  language: Language,
) {
  const map = steps[language] || steps.ru;
  return map[id];
}

export function getHomeHeroLead(language: Language) {
  return heroLead[language] || heroLead.ru;
}

export function getActiveCareStepIndex(scrollProgress: number) {
  if (scrollProgress >= 0.75) return 3;
  if (scrollProgress >= 0.5) return 2;
  if (scrollProgress >= 0.25) return 1;
  return 0;
}
