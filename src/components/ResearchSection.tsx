import React, { useState } from "react";
import { statsData, clinicalTrialsData } from "../data/mockData";
import { Language } from "../types";
import {
  FileText,
  UserCheck,
  CheckCircle,
  HelpCircle,
  Clock,
  Briefcase,
  Layers,
  Search,
  Check,
  Building,
  ArrowRight,
  ShieldCheck,
  Download
} from "lucide-react";

interface ResearchSectionProps {
  language: Language;
  t: any;
  subTab?: string;
  onEnrollSuccess?: (enrollment: any) => void;
}

export default function ResearchSection({ language, t, subTab = "sponsors", onEnrollSuccess }: ResearchSectionProps) {
  const [activeSub, setActiveSub] = useState<string>(subTab);
  const [searchTrial, setSearchTrial] = useState("");
  const [selectedTrial, setSelectedTrial] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  // Volunteer register states
  const [vName, setVName] = useState("");
  const [vPhone, setVPhone] = useState("");
  const [vAge, setVAge] = useState("");
  const [vSymptoms, setVSymptoms] = useState("");
  const [loadingEnroll, setLoadingEnroll] = useState(false);
  const [enrolledStatus, setEnrolledStatus] = useState(false);

  // Timeline for CRO procedure
  const launchSteps = [
    { title: "Подача заявки & Feasibility", desc: "Срок ответа: 48 часов. Первичный анализ базы пациентов." },
    { title: "Согласование бюджета (CTA)", desc: "Финализация контракта с использованием прозрачных тарифов." },
    { title: "Локальный этический комитет", desc: "ЛЭК при ИИМКИ. Срок одобрения — не более 14 календарных дней." },
    { title: "Одобрение Минздрава", desc: "Подготовка и валидация досье для получения разрешения МЗ." },
    { title: "Site Initiation Visit (SIV)", desc: "Оценка готовности оборудования, запуск eTMF/ISF." },
    { title: "Старт набора пациентов", desc: "Активация AI-модуля Helix-Doctor для ускоренного рекрутмента." }
  ];

  const filteredTrials = clinicalTrialsData.filter((tr) => {
    const term = searchTrial.toLowerCase();
    const title = (language === "ru" ? tr.title : tr.titleEn).toLowerCase();
    const desc = (language === "ru" ? tr.description : tr.descriptionEn).toLowerCase();
    const area = (language === "ru" ? tr.area : tr.areaEn).toLowerCase();
    return title.includes(term) || desc.includes(term) || area.includes(term);
  });

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vName || !vPhone || !vAge) return;

    setLoadingEnroll(true);
    setTimeout(() => {
      const enrollmentObj = {
        id: "enroll_" + Date.now(),
        trialTitle: language === "ru" ? selectedTrial.title : selectedTrial.titleEn,
        trialId: selectedTrial.id,
        vName,
        vPhone,
        vAge,
        vSymptoms,
        status: "На рассмотрении / Pending Review",
        timestamp: new Date().toLocaleDateString()
      };

      // Store locally
      const saved = localStorage.getItem("mrii_trial_enrollments");
      const list = saved ? JSON.parse(saved) : [];
      list.push(enrollmentObj);
      localStorage.setItem("mrii_trial_enrollments", JSON.stringify(list));

      if (onEnrollSuccess) {
        onEnrollSuccess(enrollmentObj);
      }

      setLoadingEnroll(false);
      setEnrolledStatus(true);

      setTimeout(() => {
        setEnrolledStatus(false);
        setShowForm(false);
        setSelectedTrial(null);
        // Reset inputs
        setVName("");
        setVPhone("");
        setVAge("");
        setVSymptoms("");
      }, 2000);
    }, 1200);
  };

  return (
    <div id="mrii_trials" className="space-y-8">
      {/* Title */}
      <div className="border-b border-slate-100 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.trialTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">
          Клинические испытания I–IV фаз лекарственных средств и медицинских изделий на международном уровне.
        </p>
      </div>

      {/* Sub tabs selectors */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveSub("sponsors")}
          className={`px-5 py-3 font-semibold text-sm border-b-2 transition duration-150 cursor-pointer ${
            activeSub === "sponsors"
              ? "border-blue-700 text-blue-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          {t.trialForSponsors}
        </button>
        <button
          onClick={() => setActiveSub("cro")}
          className={`px-5 py-3 font-semibold text-sm border-b-2 transition duration-150 cursor-pointer ${
            activeSub === "cro"
              ? "border-blue-700 text-blue-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          {t.trialForCRO}
        </button>
        <button
          onClick={() => setActiveSub("patients")}
          className={`px-5 py-3 font-semibold text-sm border-b-2 transition duration-150 cursor-pointer ${
            activeSub === "patients"
              ? "border-blue-700 text-blue-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          {t.trialForPatients}
        </button>
      </div>

      {/* Tab 1: For Sponsors */}
      {activeSub === "sponsors" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Why Choose MRII?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Наш клинический центр предлагает полную вертикальную сервисную модель для фармацевтических спонсоров.
                Мы объединяем медицинские возможности многопрофильного госпиталя и научную строгость команды исследователей ИИМКИ.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                {[
                  "Собственное специализированное отделение I фазы на 60 коек.",
                  "Сертифицированная база пациентов (более 25 000 активных электронных медицинских карт).",
                  "Сквозной контроль качества SOP (Standard Operating Procedures) в соответствии с FDA/EMA.",
                  "Экспертная лаборатория фармакогенетики и биоаналитики (хранение образцов -80°C).",
                  "Фармаконадзор: круглосуточный мониторинг нежелательных явлений (SAE) квалифицированными врачами."
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 border border-slate-205 p-6 rounded space-y-4">
              <span className="text-xs uppercase font-bold text-slate-400">Инфраструктура & Оборудование</span>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white rounded border border-slate-200 shadow-xs">
                  <Clock className="text-blue-700 mb-2" size={20} />
                  <h4 className="font-bold text-slate-900">Кабинет архива</h4>
                  <p className="text-slate-500 mt-1">Ограниченный доступ по биометрии, климат-контроль (20-22°C).</p>
                </div>
                <div className="p-4 bg-white rounded border border-slate-200 shadow-xs">
                  <Layers className="text-blue-700 mb-2" size={20} />
                  <h4 className="font-bold text-slate-900">Лаборатория</h4>
                  <p className="text-slate-500 mt-1">Высокоскоростные центрифуги с охлаждением, ИФА-анализаторы.</p>
                </div>
                <div className="p-4 bg-white rounded border border-slate-200 shadow-xs">
                  <UserCheck className="text-blue-700 mb-2" size={20} />
                  <h4 className="font-bold text-slate-900">Команда</h4>
                  <p className="text-slate-500 mt-1">15 сертифицированных сертифицированных исследователей (Principal Investigators).</p>
                </div>
                <div className="p-4 bg-white rounded border border-slate-200 shadow-xs">
                  <Building className="text-blue-700 mb-2" size={20} />
                  <h4 className="font-bold text-slate-900">Отделение I фазы</h4>
                  <p className="text-slate-500 mt-1">Телеметрический мониторинг витальных функций в реальном времени.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: For CRO */}
      {activeSub === "cro" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight text-center">Процедура запуска клинического исследования</h3>
            <p className="text-sm text-slate-500 max-w-2xl mx-auto text-center">
              Мы гарантируем максимальную прозрачность на каждом шаге от подачи пилотного синопсиса до подписания финального отчета клиниспытания.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {launchSteps.map((step, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded relative shadow-xs space-y-2">
                <span className="absolute top-4 right-4 text-3xl font-extrabold text-slate-100">{`0${idx + 1}`}</span>
                <span className="inline-block px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold rounded text-[10px] tracking-wide mb-1">
                  Шаг / Step
                </span>
                <h4 className="font-bold text-slate-900 text-sm leading-tight">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* CRM Documents Download Simulation */}
          <div className="bg-slate-900 text-white rounded p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="font-bold text-lg">Положение о ЛЭК и Стандартные тарифы ИИМКИ</h4>
              <p className="text-xs text-slate-400">Скачайте полный комплект документов для оформления контракта.</p>
            </div>
            <button
              onClick={() => alert("Симуляция скачивания файла: Документы ЛЭК и шаблоны договоров упакованы.")}
              className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs flex items-center gap-2 cursor-pointer transition-colors duration-150 flex-shrink-0"
            >
              <Download size={15} />
              <span>Скачать пакет CRO (.ZIP)</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: For Patients */}
      {activeSub === "patients" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <h3 className="text-xl font-bold text-slate-950">Текущие открытые клинические протоколы</h3>
              <p className="text-xs text-slate-500 mt-1">Каждый доброволец застрахован и получает расширенное бесплатное медицинское обслуживание.</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Поиск по области..."
                value={searchTrial}
                onChange={(e) => setSearchTrial(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-205 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>

          <div className="grid gap-6">
            {filteredTrials.map((trial) => (
              <div
                key={trial.id}
                className="bg-white border border-slate-200 rounded p-6 shadow-xs hover:shadow-md transition duration-150 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded">
                      {language === "ru" ? trial.area : trial.areaEn}
                    </span>
                    <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">
                      {trial.phase}
                    </span>
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded">
                      {trial.duration}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg leading-tight">
                    {language === "ru" ? trial.title : trial.titleEn}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {language === "ru" ? trial.description : trial.descriptionEn}
                  </p>
                  <p className="text-xs text-slate-700 font-semibold bg-slate-50 p-2.5 rounded border border-slate-150">
                    <strong className="text-slate-950">Критерии включения / Eligibility:</strong>{" "}
                    {language === "ru" ? trial.eligibility : trial.eligibilityEn}
                  </p>
                </div>

                <div className="flex-shrink-0 flex flex-col items-stretch gap-2.5 w-full md:w-auto">
                  <div className="text-center md:text-right">
                    <span className="text-[10px] text-slate-400 block">Спонсор / Sponsor</span>
                    <span className="text-xs font-semibold text-slate-700">{trial.sponsor}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedTrial(trial);
                      setShowForm(true);
                    }}
                    className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs transition duration-150 text-center cursor-pointer"
                  >
                    {t.enroll}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Patient FAQs */}
          <div className="bg-slate-50 rounded p-6 border border-slate-200">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-4 text-sm">
              <HelpCircle className="text-blue-700" size={18} />
              <span>{t.faqTitle}</span>
            </h4>
            <div className="grid md:grid-cols-2 gap-6 text-xs">
              {[
                {
                  q: "Что такое этическая экспертиза протокола?",
                  a: "Любое клиническое исследование проводится только после одобрения этического комитета. Это гарантирует отсутствие рисков и соблюдение прав человека при тестировании."
                },
                {
                  q: "Как защищены мои персональные данные?",
                  a: "Все данные пациентов полностью деидентифицируются (кодируются специальным буквенно-цифровым кодом ИИМКИ). Ни CRO, ни фармацевтический спонсор не знают вашего имени."
                }
              ].map((faq, idx) => (
                <div key={idx} className="space-y-1">
                  <h5 className="font-bold text-slate-950">{faq.q}</h5>
                  <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Enroll Form Dialog Modal */}
      {showForm && selectedTrial && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-in fade-in zoom-in-95 duration-100">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-blue-700 font-bold block">Запрос на участие</span>
                <h3 className="text-base font-bold text-slate-900 line-clamp-2">
                  {language === "ru" ? selectedTrial.title : selectedTrial.titleEn}
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowForm(false);
                  setSelectedTrial(null);
                }}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {enrolledStatus ? (
              <div className="text-center py-6 space-y-2 flex flex-col items-center">
                <CheckCircle size={44} className="text-emerald-500" />
                <h4 className="font-bold text-slate-900 text-sm">Ваша заявка отправлена на Feasibility!</h4>
                <p className="text-xs text-slate-500">
                  Медицинский представитель проверит соответствие критериям включения и перезвонит вам.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-600 font-semibold block">Ваше имя (ФИО) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Алексеев Алексей Алексеевич"
                    value={vName}
                    onChange={(e) => setVName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold block">Контактный телефон *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+7"
                      value={vPhone}
                      onChange={(e) => setVPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold block">Возраст *</label>
                    <input
                      type="number"
                      required
                      placeholder="35"
                      value={vAge}
                      onChange={(e) => setVAge(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-600 font-semibold block">Кратко опишите установленные диагнозы или жалобы</label>
                  <textarea
                    rows={2.5}
                    placeholder="Например: гипертония II степени, принимаю лозартан..."
                    value={vSymptoms}
                    onChange={(e) => setVSymptoms(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="p-3 bg-blue-50 border border-blue-105 rounded text-blue-900 space-y-1 leading-relaxed">
                  <p className="font-bold flex items-center gap-1">
                    <Briefcase size={12} className="flex-shrink-0" />
                    <span>Политика конфиденциальности ИИМКИ</span>
                  </p>
                  <p className="text-[10px]">
                    Отправляя заявку, вы выражаете добровольное согласие на обработку сведений медицинского характера клиническим офицером.
                  </p>
                </div>

                <div className="pt-2 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setSelectedTrial(null);
                    }}
                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded cursor-pointer"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    disabled={loadingEnroll}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {loadingEnroll ? t.loading : "Отправить заявку"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
