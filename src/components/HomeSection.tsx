import {
  Activity,
  Beaker,
  GraduationCap,
  BrainCircuit,
  Users,
  ShieldCheck,
  ArrowRight,
  Stethoscope,
  FlaskConical,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
} from "lucide-react";
import {
  statsData,
  clinicServices,
  clinicalTrialsData,
  specialistsData,
  academicCourses,
  faqData,
} from "../data/mockData";
import { Language } from "../types";
import HeroScroll from "./HeroScroll";
import { GlassCard } from "./ui/GlassCard";
import { HOME_FEATURES, getHomeFeature } from "../lib/homeContent";

interface HomeSectionProps {
  language: Language;
  t: Record<string, string>;
  setTab: (tab: string) => void;
  setSubTab?: (subTab: string) => void;
}

function pickBilingual(ru: string, en: string | undefined, language: Language) {
  if (language === "ru") return ru;
  return en || ru;
}

function expLabel(language: Language, years: number) {
  if (language === "ru") return `${years} лет опыта`;
  if (language === "uz") return `${years} yillik tajriba`;
  if (language === "tr") return `${years} yıl deneyim`;
  if (language === "ar") return `${years} سنة خبرة`;
  return `${years} years experience`;
}

function pubLabel(language: Language, count: number) {
  if (language === "ru") return `${count} публикаций`;
  if (language === "uz") return `${count} maqola`;
  if (language === "tr") return `${count} yayın`;
  if (language === "ar") return `${count} منشور`;
  return `${count} publications`;
}

const slides = [
  {
    title: {
      ru: "Высокотехнологичный Клинический Корпус",
      en: "High-Tech Clinical Care Complex",
      uz: "Yuqori texnologiyali klinik bino",
      tr: "Yüksek Teknolojili Klinik Kompleksi",
      ar: "مجمع الرعاية السريرية المتطور",
    },
    desc: {
      ru: "Палаты повышенной комфортности, операционные 5-го поколения, лучевая диагностика экспертного уровня.",
      en: "State-of-the-art comfortable patient rooms, 5th-gen robotic surgeries and diagnostic imaging.",
      uz: "Qulay sharoitli xonalar, 5-avlod operatsiya xonalari va ekspert toifasidagi diagnostika.",
      tr: "Konforlu hasta odaları, 5. nesil ameliyathaneler ve uzman düzeyinde radyolojik tanı cihazları.",
      ar: "غرف إقامة مريحة للمرضى، صالات جراحة جيل خامس، وتصوير أشعة مذهل فائق الدقة.",
    },
    bg: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: {
      ru: "Институт Клинических Исследований I-IV фаз",
      en: "Phase I-IV Clinical Research Department",
      uz: "I-IV bosqichli klinik sinovlar laboratoriyasi",
      tr: "Faz I-IV Klinik Araştırma Laboratuvarı",
      ar: "قسم ودراسات الأبحاث السريرية لجميع المراحل",
    },
    desc: {
      ru: "Собственная фармакокинетическая лаборатория, сертифицированные палаты интенсивного мониторинга.",
      en: "In-house bio-analytical laboratory and dedicated participant monitoring beds.",
      uz: "O'zining farmakokinetik laboratoriyasi va doimiy intensiv kuzatuv xonalari.",
      tr: "Tescilli farmakokinetik analiz laboratuvarı ve yoğun hasta izleme altyapısı.",
      ar: "مختبر حركية الدواء التابع للمعهد ووحدات إقامة مجهزة للمراقبة السريرية المستمر على مدار الساعة.",
    },
    bg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: {
      ru: "Академия Образования и Медтех-Хаб",
      en: "Elite Medical Academy & Simulated Labs",
      uz: "Tibbiyot akademiyasi simulyator gollari",
      tr: "Tıp İhtisas Akademisi ve Simülasyon Merkezi",
      ar: "الأكاديمية الطبية المتطورة ومختبرات المحاكاة",
    },
    desc: {
      ru: "Виртуальные симуляторы, аккредитованные курсы GCP и НМО для врачей со всей Евразии.",
      en: "Direct immersive simulators, accredited GCP clinical investigator training programs.",
      uz: "Virtual simulyatorlar, xalqaro GCP va shifokorlar uchun malaka oshirish darslari.",
      tr: "İleri düzey sanal simülatörler, dünya standartlarında akredite GCP ve tıp uzmanlık akademisi.",
      ar: "أجهزة محاكاة افتراضية، دورات معتمدة للأطباء وللباحثين السريريين على معايير GCP.",
    },
    bg: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function HomeSection({ language, t, setTab, setSubTab }: HomeSectionProps) {
  const featuredServices = clinicServices.slice(0, 6);
  const featuredDoctors = specialistsData.slice(0, 4);

  return (
    <div id="mrii_home" className="relative w-full">
      <HeroScroll language={language} t={t} setTab={setTab} setSubTab={setSubTab} />

      <div className="home-scroll-content relative z-10">
        <div className="h-[88dvh] shrink-0" aria-hidden="true" />

        <div className="mx-auto max-w-7xl space-y-10 px-4 pb-24 md:px-8 md:space-y-12">
          {/* Slogan */}
          <section className="home-scroll-panel flex flex-col items-center justify-between gap-6 p-8 md:flex-row">
            <div className="space-y-2">
              <p className="home-card-label text-xs uppercase tracking-wider">
                {t.homeSloganLabel} • Slogan
              </p>
              <h2 className="home-card-title text-2xl tracking-tight">
                «{t.slogan}»
              </h2>
              <p className="home-card-muted mt-2 text-xs font-semibold uppercase tracking-wide">
                {t.homeLicenseNote}
              </p>
            </div>
            <p className="home-card-body max-w-md text-sm leading-relaxed md:text-right">
              {t.aboutDesc}
            </p>
          </section>

          <section className="home-scroll-panel grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:p-8">
            {HOME_FEATURES.map((feature) => {
              const copy = getHomeFeature(feature.id, language);
              return (
                <GlassCard
                  key={feature.id}
                  icon={feature.icon}
                  title={copy.title}
                  description={copy.desc}
                  onClick={feature.tab ? () => setTab(feature.tab!) : undefined}
                />
              );
            })}
          </section>

          {/* Stats */}
          <section className="home-scroll-panel space-y-6 p-8">
            <h3 className="home-card-title flex items-center gap-2 text-xl">
              <Activity className="text-blue-800" size={20} />
              <span>{t.trialStats}</span>
            </h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                { metric: statsData.patients, label: t.statsPatients, icon: <Users size={18} className="text-blue-700" /> },
                { metric: statsData.doctors, label: t.statsDoctors, icon: <Users size={18} className="text-blue-800" /> },
                { metric: statsData.sciencePrograms, label: t.statsAreas, icon: <Beaker size={18} className="text-purple-700" /> },
                { metric: statsData.clinicalTrials, label: t.statsCompletedCount, icon: <ShieldCheck size={18} className="text-emerald-700" /> },
                { metric: statsData.aiProducts, label: t.statsAI, icon: <BrainCircuit size={18} className="text-cyan-700" /> },
                { metric: statsData.trainedSpecialists, label: t.statsTrained, icon: <GraduationCap size={18} className="text-amber-700" /> },
              ].map((stat, idx) => (
                <div key={idx} className="glass-stat-card flex flex-col justify-between p-5 text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/60">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="home-card-title mb-1 text-2xl font-extrabold tracking-tight">
                      {stat.metric}
                    </div>
                    <div className="home-card-body text-[11px] font-semibold leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Clinical services */}
          <section className="home-scroll-panel space-y-6 p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="home-card-title flex items-center gap-2 text-xl">
                  <Stethoscope className="text-blue-800" size={20} />
                  <span>{t.homeDirections}</span>
                </h3>
                <p className="home-card-body mt-1 text-sm">{t.homeDirectionsSub}</p>
              </div>
              <button
                onClick={() => setTab("clinic")}
                className="flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
              >
                {t.homeAllServices}
                <ArrowRight size={12} />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredServices.map((service) => (
                <div
                  key={service.id}
                  className="glass-stat-card flex gap-4 p-4 text-left"
                >
                  {service.image && (
                    <img
                      src={service.image}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h4 className="home-card-title text-sm">
                      {pickBilingual(service.title, service.titleEn, language)}
                    </h4>
                    <p className="home-card-body mt-1 line-clamp-2 text-xs leading-relaxed">
                      {pickBilingual(service.desc, service.descEn, language)}
                    </p>
                    <p className="home-card-title mt-2 text-xs font-bold text-blue-800">
                      {language === "ru" ? service.price : service.priceUSD}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Facility cards */}
          <section className="grid gap-6 md:grid-cols-3">
            {slides.map((slide, i) => (
              <div key={i} className="home-scroll-panel flex flex-col justify-between overflow-hidden">
                <div className="relative h-48 bg-slate-100">
                  <img src={slide.bg} alt="Facility" className="h-full w-full object-cover" />
                  <div className="absolute left-4 top-4 rounded bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {i === 0 ? t.navClinic : i === 1 ? t.navTrials : t.navEducation}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between space-y-3 p-6">
                  <div>
                    <h4 className="home-card-title text-lg tracking-tight">
                      {slide.title[language] || slide.title.en}
                    </h4>
                    <p className="home-card-body mt-2 text-sm leading-relaxed">
                      {slide.desc[language] || slide.desc.en}
                    </p>
                  </div>
                  <button
                    onClick={() => setTab(i === 0 ? "clinic" : i === 1 ? "trials" : "education")}
                    className="mt-4 flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
                  >
                    {t.homeReadMore}
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Clinical trials */}
          <section className="home-scroll-panel space-y-6 p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="home-card-title flex items-center gap-2 text-xl">
                  <FlaskConical className="text-blue-800" size={20} />
                  <span>{t.homeTrials}</span>
                </h3>
                <p className="home-card-body mt-1 text-sm">{t.homeTrialsSub}</p>
              </div>
              <button
                onClick={() => {
                  setTab("trials");
                  setSubTab?.("patients");
                }}
                className="flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
              >
                {t.homeAllTrials}
                <ArrowRight size={12} />
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {clinicalTrialsData.map((trial) => (
                <div key={trial.id} className="glass-stat-card space-y-3 p-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded bg-blue-800/10 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-900">
                      {trial.phase}
                    </span>
                    <span className="rounded bg-emerald-800/10 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-900">
                      {pickBilingual(trial.status, trial.statusEn, language)}
                    </span>
                  </div>
                  <h4 className="home-card-title text-sm leading-snug">
                    {pickBilingual(trial.title, trial.titleEn, language)}
                  </h4>
                  <p className="home-card-muted text-xs font-semibold">
                    {pickBilingual(trial.area, trial.areaEn, language)} • {trial.duration}
                  </p>
                  <p className="home-card-body line-clamp-3 text-xs leading-relaxed">
                    {pickBilingual(trial.description, trial.descriptionEn, language)}
                  </p>
                  <button
                    onClick={() => {
                      setTab("trials");
                      setSubTab?.("patients");
                    }}
                    className="flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
                  >
                    {t.homeApplyTrial}
                    <ChevronRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Specialists */}
          <section className="home-scroll-panel space-y-6 p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="home-card-title flex items-center gap-2 text-xl">
                  <Users className="text-blue-800" size={20} />
                  <span>{t.homeTeam}</span>
                </h3>
                <p className="home-card-body mt-1 text-sm">{t.homeTeamSub}</p>
              </div>
              <button
                onClick={() => setTab("doctors")}
                className="flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
              >
                {t.homeAllDoctors}
                <ArrowRight size={12} />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredDoctors.map((doc) => (
                <article
                  key={doc.id}
                  className="glass-stat-card group overflow-hidden text-left"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={doc.imageUrl}
                      alt={pickBilingual(doc.name, doc.nameEn, language)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 max-w-[85%] rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold leading-tight text-blue-900 backdrop-blur-sm">
                      {pickBilingual(doc.degree, doc.degreeEn, language)}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    <h4 className="home-card-title text-sm leading-snug">
                      {pickBilingual(doc.name, doc.nameEn, language)}
                    </h4>
                    <p className="home-card-body text-xs font-semibold text-blue-900">
                      {pickBilingual(doc.specialty, doc.specialtyEn, language)}
                    </p>
                    <p className="home-card-body line-clamp-2 text-xs leading-relaxed">
                      {pickBilingual(doc.bio, doc.bioEn, language)}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px] font-semibold text-slate-700">
                      <span>{expLabel(language, doc.experience)}</span>
                      <span>•</span>
                      <span>{pubLabel(language, doc.publications)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab("doctors")}
                      className="mt-1 flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
                    >
                      {t.homeReadMore}
                      <ChevronRight size={12} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Education courses */}
          <section className="home-scroll-panel space-y-6 p-8">
            <div>
              <h3 className="home-card-title flex items-center gap-2 text-xl">
                <GraduationCap className="text-blue-800" size={20} />
                <span>{t.homeEducation}</span>
              </h3>
              <p className="home-card-body mt-1 text-sm">{t.homeEducationSub}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {academicCourses.map((course) => (
                <div key={course.id} className="glass-stat-card space-y-3 p-5">
                  <h4 className="home-card-title text-sm leading-snug">
                    {pickBilingual(course.title, course.titleEn, language)}
                  </h4>
                  <p className="home-card-muted text-xs font-semibold">
                    {course.duration} • {language === "ru" ? course.price : course.priceUSD}
                  </p>
                  <ul className="home-card-body space-y-1.5 text-xs leading-relaxed">
                    {(language === "ru" ? course.features : course.featuresEn)
                      .slice(0, 2)
                      .map((feat, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-blue-800">•</span>
                          {feat}
                        </li>
                      ))}
                  </ul>
                  <button
                    onClick={() => setTab("education")}
                    className="flex cursor-pointer items-center gap-1 text-xs font-bold text-blue-800 hover:underline"
                  >
                    {t.enroll}
                    <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Mission / history */}
          <section className="home-scroll-panel grid gap-8 p-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="home-card-title text-xl">{t.history}</h3>
                <p className="home-card-body text-sm leading-relaxed">{t.historyDesc}</p>
              </div>
              <div className="space-y-2">
                <h3 className="home-card-title text-xl">{t.aboutMission}</h3>
                <p className="home-card-body text-sm leading-relaxed">{t.aboutMissionDesc}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="home-card-title text-xl">{t.collab}</h3>
                <p className="home-card-body text-sm leading-relaxed">{t.collabDesc}</p>
              </div>
              <div className="space-y-2">
                <h3 className="home-card-title text-xl">{t.licenses}</h3>
                <p className="home-card-body text-sm leading-relaxed">{t.licensesDesc}</p>
              </div>
              <div className="space-y-2">
                <h3 className="home-card-title text-xl">{t.partners}</h3>
                <p className="home-card-body text-sm leading-relaxed">{t.partnersDesc}</p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="home-scroll-panel space-y-6 p-8">
            <h3 className="home-card-title text-xl">{t.homeFaq}</h3>
            <div className="space-y-4">
              {faqData.map((item, i) => (
                <details key={i} className="glass-stat-card group p-5">
                  <summary className="home-card-title cursor-pointer list-none text-sm font-bold marker:content-none">
                    <span className="flex items-center justify-between gap-3">
                      {pickBilingual(item.q, item.qEn, language)}
                      <ChevronRight
                        size={16}
                        className="shrink-0 text-blue-800 transition-transform group-open:rotate-90"
                      />
                    </span>
                  </summary>
                  <p className="home-card-body mt-3 text-sm leading-relaxed">
                    {pickBilingual(item.a, item.aEn, language)}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="home-scroll-panel grid gap-8 p-8 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="home-card-title text-xl">{t.homeContact}</h3>
              <p className="home-card-body text-sm leading-relaxed">{t.homeContactSub}</p>
              <div className="space-y-3">
                <p className="home-card-body flex items-start gap-3 text-sm font-semibold">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-blue-800" />
                  {t.homeAddress}
                </p>
                <p className="home-card-body flex items-center gap-3 text-sm font-semibold">
                  <Phone size={18} className="shrink-0 text-blue-800" />
                  {t.homePhone}
                </p>
                <p className="home-card-body flex items-center gap-3 text-sm font-semibold">
                  <Clock size={18} className="shrink-0 text-blue-800" />
                  {t.homeWorkHours}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <button
                onClick={() => setTab("clinic")}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-blue-800 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-700"
              >
                {t.btnBook}
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => {
                  setTab("trials");
                  setSubTab?.("patients");
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded border-2 border-slate-800/20 bg-white/40 px-6 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-white/60"
              >
                {t.btnBecomeSubject}
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setTab("contacts")}
                className="home-card-body cursor-pointer text-center text-xs font-bold text-blue-800 hover:underline"
              >
                {t.navContacts} →
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
