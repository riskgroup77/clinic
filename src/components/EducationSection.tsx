import { useState } from "react";
import { academicCourses } from "../data/mockData";
import { Language } from "../types";
import { GraduationCap, Award, BookOpen, Clock, Calendar, ShieldCheck, Video, Users, CheckCircle } from "lucide-react";

interface EducationSectionProps {
  language: Language;
  t: any;
}

export default function EducationSection({ language, t }: EducationSectionProps) {
  const [activeTier, setActiveTier] = useState<"residents" | "doctors" | "researchers">("researchers");
  const [enrolledCourseId, setEnrolledCourseId] = useState<string | null>(null);

  const filteredCourses = academicCourses.filter((course) => course.audience === activeTier);

  const residencyPrograms = [
    {
      specialty: "31.08.36 Кардиология",
      bases: "Кардиологическое отделение ИИМКИ, блок интенсивной терапии",
      mentors: "член-корр. РАН Ковалев А.В., д.м.н. Мельников И.С.",
      period: "2 года",
      quota: "10 мест (бюджет/целевое)"
    },
    {
      specialty: "31.08.19 Эндокринология",
      bases: "Отделение эндокринной терапии, Лаборатория гормонального анализа",
      mentors: "д.м.н. Сафарова А.Н.",
      period: "2 года",
      quota: "6 мест (бюджет/целевое)"
    }
  ];

  const webinars = [
    {
      title: "eCRF и ведение Investigator Site File (ISF) в клинических исследованиях",
      speaker: "к.м.н. Клименко Ю.Р.",
      date: "14 июня 2026",
      time: "15:00 - 17:00"
    },
    {
      title: "Применение AI Radiology в дифференциальной диагностике заболеваний легких",
      speaker: "д.м.н. Воронов К.Д.",
      date: "25 июня 2026",
      time: "10:00 - 12:00"
    }
  ];

  const handleEnroll = (courseTitle: string, id: string) => {
    setEnrolledCourseId(id);
    setTimeout(() => {
      setEnrolledCourseId(null);
      alert(`Вы успешно подали заявку на программу: "${courseTitle}". Координатор академической части свяжется с вами по электронной почте для проведения вступительного тестирования.`);
    }, 1500);
  };

  return (
    <div id="mrii_education" className="space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-slate-100 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.educationTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">
          Лицензированный научно-учебный центр ИИМКИ по подготовке высококлассных медицинских и исследовательских кадров.
        </p>
      </div>

      {/* Target Audience Tabs Selector */}
      <div className="grid grid-cols-3 gap-2 bg-slate-50 p-1.5 rounded border border-slate-200/50">
        <button
          onClick={() => setActiveTier("residents")}
          className={`py-3 px-4 font-bold rounded text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTier === "residents"
              ? "bg-white text-blue-700 shadow-sm border border-slate-200/30"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <GraduationCap size={16} />
          <span>{t.eduResidency}</span>
        </button>
        <button
          onClick={() => setActiveTier("doctors")}
          className={`py-3 px-4 font-bold rounded text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTier === "doctors"
              ? "bg-white text-blue-700 shadow-sm border border-slate-200/30"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Award size={16} />
          <span>{t.eduDoctors}</span>
        </button>
        <button
          onClick={() => setActiveTier("researchers")}
          className={`py-3 px-4 font-bold rounded text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
            activeTier === "researchers"
              ? "bg-white text-blue-700 shadow-sm border border-slate-200/30"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <BookOpen size={16} />
          <span>{t.eduResearchers}</span>
        </button>
      </div>

      {/* Grid: Courses & Seminars list */}
      {activeTier === "researchers" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-slate-100 p-6 rounded shadow-xs flex flex-col justify-between hover:shadow-md transition duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 uppercase tracking-wide px-2.5 py-1 rounded">
                      Professional GCP Course
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock size={12} />
                      {c.duration}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
                    {language === "ru" ? c.title : c.titleEn}
                  </h3>
                  <ul className="space-y-2 pt-2 text-xs text-slate-600">
                    {(language === "ru" ? c.features : c.featuresEn).map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-slate-50 mt-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Стоимость обучения</span>
                    <span className="font-extrabold text-slate-900">
                      {language === "ru" ? c.price : c.priceUSD}
                    </span>
                  </div>
                  <button
                    onClick={() => handleEnroll(language === "ru" ? c.title : c.titleEn, c.id)}
                    className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs transition duration-150 cursor-pointer"
                  >
                    {enrolledCourseId === c.id ? t.loading : t.enroll}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTier === "doctors" && (
        <div className="space-y-8">
          {/* Doctors course display */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-slate-100 p-6 rounded shadow-xs flex flex-col justify-between hover:shadow-md transition duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 uppercase tracking-wide px-2.5 py-1 rounded">
                      CME / Здравоохранение
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock size={12} />
                      {c.duration}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
                    {language === "ru" ? c.title : c.titleEn}
                  </h3>
                  <ul className="space-y-2 pt-2 text-xs text-slate-600">
                    {(language === "ru" ? c.features : c.featuresEn).map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-slate-50 mt-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Стоимость обучения</span>
                    <span className="font-extrabold text-slate-900">
                      {language === "ru" ? c.price : c.priceUSD}
                    </span>
                  </div>
                  <button
                    onClick={() => handleEnroll(language === "ru" ? c.title : c.titleEn, c.id)}
                    className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs transition duration-150 cursor-pointer"
                  >
                    {enrolledCourseId === c.id ? t.loading : t.enroll}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Practice/Webinars list */}
          <div className="bg-slate-50 rounded border border-slate-200 p-6 space-y-4">
            <h3 className="font-extrabold text-slate-950 text-base flex items-center gap-2">
              <Video className="text-blue-705" size={18} />
              <span>Предстоящие вебинары и аккредитационные трансляции</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {webinars.map((webinar, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-4 rounded flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] leading-none text-slate-400 block font-semibold">{webinar.date} | {webinar.time}</span>
                    <h4 className="font-bold text-slate-900 text-xs leading-snug">{webinar.title}</h4>
                    <span className="text-[10px] text-blue-700 block">Лектор: {webinar.speaker}</span>
                  </div>
                  <button
                    onClick={() => alert(`Ссылка для подключения к вебинару "${webinar.title}" сгенерирована. Она будет отправлена вам за 1 час до трансляции.`)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[10px] flex-shrink-0 cursor-pointer"
                  >
                    Зарегистрироваться
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTier === "residents" && (
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded p-6">
            <h3 className="font-extrabold text-slate-950 text-base mb-2">Обучение в ординатуре ИИМКИ</h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
              Институт проводит обучение медицинских выпускников по аккредитованным программам высшего образования (ординатура).
              Наши обучающиеся имеют эксклюзивный доступ к оборудованию Центра клинических исследований и участвуют в разборе сложных мультидисциплинарных кейсов с первого дня.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {residencyPrograms.map((prog, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded shadow-xs space-y-4">
                <div className="flex justify-between items-start">
                  <h4 className="font-extrabold text-blue-700 text-sm">{prog.specialty}</h4>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-800 text-[10px] font-bold rounded">
                    {prog.period}
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-600">
                  <p><strong>Клиническая база:</strong> {prog.bases}</p>
                  <p><strong>Список наставников:</strong> {prog.mentors}</p>
                </div>
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                  <span className="text-slate-500">Квоты приема: <span className="font-bold text-slate-900">{prog.quota}</span></span>
                  <button
                    onClick={() => alert(`Подача документов на ординатуру по специальности "${prog.specialty}" активирована в симуляционном режиме.`)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded text-[10px] cursor-pointer"
                  >
                    Подать документы
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
