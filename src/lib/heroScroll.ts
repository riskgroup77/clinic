import { Language } from "../types";

export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export const HERO_TEXT_FADE_END = 0.08;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: Record<Language, string>;
  speaker: Record<Language, string>;
  source: Record<Language, string>;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: {
      ru: "Стерильность и точность — основа каждой операции.",
      en: "Sterility and precision are the foundation of every surgery.",
      uz: "Sterillik va aniqlik — har bir operatsiyaning asosi.",
      tr: "Sterilite ve hassasiyet her ameliyatın temelidir.",
      ar: "التعقيم والدقة هما أساس كل عملية جراحية.",
    },
    speaker: {
      ru: "Главный хирург ИИМКИ",
      en: "Chief Surgeon, MRII",
      uz: "MRII bosh jarrohi",
      tr: "MRII Baş Cerrahı",
      ar: "كبير الجراحين، MRII",
    },
    source: {
      ru: "ОПЕРБЛОК — ПОДГОТОВКА",
      en: "OR — PREPARATION",
      uz: "OPERATSIYA — TAYYORGARLIK",
      tr: "AMELİYATHANE — HAZIRLIK",
      ar: "غرفة العمليات — التحضير",
    },
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: {
      ru: "Роботизированные технологии и опыт команды — в каждом движении.",
      en: "Robotic technology and team expertise — in every movement.",
      uz: "Robot texnologiyalar va jamoa tajribasi — har bir harakatda.",
      tr: "Robotik teknoloji ve ekip uzmanlığı — her harekette.",
      ar: "التكنولوجيا الروبوتية وخبرة الفريق — في كل حركة.",
    },
    speaker: {
      ru: "Отделение малоинвазивной хирургии",
      en: "Minimally Invasive Surgery Dept.",
      uz: "Minimal invaziv jarrohlik bo'limi",
      tr: "Minimal İnvaziv Cerrahi Bölümü",
      ar: "قسم الجراحة طفيفة التوغل",
    },
    source: {
      ru: "ОПЕРАЦИЯ — В ПРОЦЕССЕ",
      en: "SURGERY — IN PROGRESS",
      uz: "OPERATSIYA — JARAYONDA",
      tr: "AMELİYAT — DEVAM EDİYOR",
      ar: "الجراحة — جارية",
    },
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: {
      ru: "Здоровье пациента — наш главный приоритет на каждом этапе.",
      en: "Patient health is our top priority at every stage.",
      uz: "Bemor salomatligi — har bir bosqichda bizning ustuvor vazifamiz.",
      tr: "Hasta sağlığı her aşamada en öncelikli hedefimizdir.",
      ar: "صحة المريض هي أولويتنا القصوى في كل مرحلة.",
    },
    speaker: {
      ru: "Директор клиники ИИМКИ",
      en: "Clinical Director, MRII",
      uz: "MRII klinika direktori",
      tr: "MRII Klinik Direktörü",
      ar: "المدير السريري، MRII",
    },
    source: {
      ru: "ИИМКИ — КЛИНИКА",
      en: "MRII — CLINIC",
      uz: "MRII — KLINIKA",
      tr: "MRII — KLİNİK",
      ar: "MRII — العيادة",
    },
  },
];

export function pickLang<T extends Record<Language, string>>(
  map: T,
  language: Language,
): string {
  return map[language] || map.ru;
}
