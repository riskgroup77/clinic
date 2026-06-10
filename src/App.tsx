import { useState } from "react";
import { translations } from "./data/mockData";
import { Language } from "./types";
import {
  BrainCircuit,
  Menu,
  X,
  User,
  Activity,
  Award,
  BookOpen,
  Calendar,
  Layers,
  Phone,
  Settings,
  ShieldCheck,
  Building,
  ChevronDown,
  GraduationCap,
  Globe
} from "lucide-react";
import HomeSection from "./components/HomeSection";
import ClinicSection from "./components/ClinicSection";
import ResearchSection from "./components/ResearchSection";
import ScienceSection from "./components/ScienceSection";
import EducationSection from "./components/EducationSection";
import AISolutionsSection from "./components/AISolutionsSection";
import DoctorsSection from "./components/DoctorsSection";
import PatientPortal from "./components/PatientPortal";
import { InternationalSection, InvestorsSection, ContactsSection } from "./components/SecondarySections";

export default function App() {
  const [language, setLanguage] = useState<Language>("ru");
  const [activeTab, setActiveTab] = useState<string>("home");
  const [activeSubTab, setActiveSubTab] = useState<string>("sponsors");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dropdown open states for desktop menu
  const [clinicDropdownOpen, setClinicDropdownOpen] = useState(false);
  const [trialsDropdownOpen, setTrialsDropdownOpen] = useState(false);
  const [scienceDropdownOpen, setScienceDropdownOpen] = useState(false);
  const [eduDropdownOpen, setEduDropdownOpen] = useState(false);
  const [aiDropdownOpen, setAiDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[language] || translations.ru;

  const navigateToTab = (tabId: string, subTabId?: string) => {
    setActiveTab(tabId);
    if (subTabId) {
      setActiveSubTab(subTabId);
    }
    setMobileMenuOpen(false);
    // Close all desktop dropdowns
    setClinicDropdownOpen(false);
    setTrialsDropdownOpen(false);
    setScienceDropdownOpen(false);
    setEduDropdownOpen(false);
    setAiDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fafafb] font-sans text-slate-900 transition-all duration-150 flex flex-col justify-between">
      {/* 1. TOP ANNOUNCEMENT AND LANGUAGE BAR */}
      <div className="bg-slate-900 text-slate-300 py-2.5 px-4 md:px-8 text-xs flex justify-between items-center border-b border-slate-800">
        <div className="hidden sm:flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ShieldCheck size={13} className="text-blue-400" />
            <span>GLP & GCP Compliant Institute</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 font-mono">UTC: 10 июня 2026 г.</span>
        </div>
        <div className="text-[11px]">
          Телефон клиники: <span className="text-white font-bold">+7 (495) 120-45-90</span>
        </div>

        {/* Language picker dropdown */}
        <div className="relative">
          <button
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="flex items-center gap-1.5 text-[11px] font-bold text-white hover:text-blue-400 cursor-pointer"
          >
            <Globe size={13} />
            <span>
              {language === "ru"
                ? "Русский"
                : language === "en"
                ? "English"
                : language === "uz"
                ? "O'zbekcha"
                : language === "tr"
                ? "Türkçe"
                : "العربية"}
            </span>
            <ChevronDown size={11} />
          </button>
          {langDropdownOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-slate-950 border border-slate-800 rounded-xl shadow-xl z-50 p-1">
              {[
                { code: "ru", label: "🇷🇺 Русский" },
                { code: "en", label: "🇬🇧 English" },
                { code: "uz", label: "🇺🇿 O'zbekcha" },
                { code: "tr", label: "🇹🇷 Türkçe" },
                { code: "ar", label: "🇸🇦 العربية" }
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as Language);
                    setLangDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 rounded-lg text-[11px] text-slate-300 hover:text-white cursor-pointer"
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. REPUTANT HEADER NAVIGATION */}
      <header id="mrii-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/50 py-4 px-4 md:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* LOGO */}
          <div onClick={() => navigateToTab("home")} className="flex items-center gap-3 cursor-pointer select-none">
            <div className="w-10 h-10 rounded bg-blue-700 flex items-center justify-center text-white p-2 shadow-sm">
              <BrainCircuit className="text-white" size={24} />
            </div>
            <div>
              <span className="font-extrabold text-lg flex items-center gap-1 leading-none tracking-tight text-blue-900">
                {t.shortTitle}
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 block mt-0.5">
                Medical Research Institute
              </span>
            </div>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-4 text-xs font-bold text-slate-600">
            <button
              onClick={() => navigateToTab("home")}
              className={`px-1 pb-1 transition cursor-pointer ${activeTab === "home" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"}`}
            >
              {t.navHome}
            </button>

            {/* Clinic Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setClinicDropdownOpen(!clinicDropdownOpen);
                  setTrialsDropdownOpen(false);
                  setScienceDropdownOpen(false);
                  setEduDropdownOpen(false);
                  setAiDropdownOpen(false);
                }}
                className={`px-1 pb-1 transition flex items-center gap-1 cursor-pointer ${
                  activeTab === "clinic" || activeTab === "doctors" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"
                }`}
              >
                <span>{t.navClinic}</span>
                <ChevronDown size={11} />
              </button>
              {clinicDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-slate-200 rounded shadow-lg p-1.5 z-50">
                  <button
                    onClick={() => navigateToTab("clinic")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    {t.navServices}
                  </button>
                  <button
                    onClick={() => navigateToTab("doctors")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Врачи и биологи
                  </button>
                </div>
              )}
            </div>

            {/* Trials Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setTrialsDropdownOpen(!trialsDropdownOpen);
                  setClinicDropdownOpen(false);
                  setScienceDropdownOpen(false);
                  setEduDropdownOpen(false);
                  setAiDropdownOpen(false);
                }}
                className={`px-1 pb-1 transition flex items-center gap-1 cursor-pointer ${
                  activeTab === "trials" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"
                }`}
              >
                <span>Исследования</span>
                <ChevronDown size={11} />
              </button>
              {trialsDropdownOpen && (
                <div className="absolute left-0 mt-2 w-52 bg-white border border-slate-200 rounded shadow-lg p-1.5 z-50">
                  <button
                    onClick={() => navigateToTab("trials", "patients")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Пациентам и добровольцам
                  </button>
                  <button
                    onClick={() => navigateToTab("trials", "sponsors")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Фарм-Спонсорам
                  </button>
                  <button
                    onClick={() => navigateToTab("trials", "cro")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Для CRO (Процедура)
                  </button>
                </div>
              )}
            </div>

            {/* Science Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setScienceDropdownOpen(!scienceDropdownOpen);
                  setClinicDropdownOpen(false);
                  setTrialsDropdownOpen(false);
                  setEduDropdownOpen(false);
                  setAiDropdownOpen(false);
                }}
                className={`px-1 pb-1 transition flex items-center gap-1 cursor-pointer ${
                  activeTab === "science" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"
                }`}
              >
                <span>{t.navScience}</span>
                <ChevronDown size={11} />
              </button>
              {scienceDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-slate-200 rounded shadow-lg p-1.5 z-50">
                  <button
                    onClick={() => navigateToTab("science")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Публикации и патенты
                  </button>
                </div>
              )}
            </div>

            {/* Education Academy Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setEduDropdownOpen(!eduDropdownOpen);
                  setClinicDropdownOpen(false);
                  setTrialsDropdownOpen(false);
                  setScienceDropdownOpen(false);
                  setAiDropdownOpen(false);
                }}
                className={`px-1 pb-1 transition flex items-center gap-1 cursor-pointer ${
                  activeTab === "education" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"
                }`}
              >
                <span>{t.navEducation}</span>
                <ChevronDown size={11} />
              </button>
              {eduDropdownOpen && (
                <div className="absolute left-0 mt-2 w-52 bg-white border border-slate-200 rounded shadow-lg p-1.5 z-50">
                  <button
                    onClick={() => navigateToTab("education")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Ординатура и специализации
                  </button>
                  <button
                    onClick={() => navigateToTab("education")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    Курсы и Вебинары GCP
                  </button>
                </div>
              )}
            </div>

            {/* AI Solutions Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setAiDropdownOpen(!aiDropdownOpen);
                  setClinicDropdownOpen(false);
                  setTrialsDropdownOpen(false);
                  setScienceDropdownOpen(false);
                  setEduDropdownOpen(false);
                }}
                className={`px-1 pb-1 transition flex items-center gap-1 cursor-pointer ${
                  activeTab === "ai-solutions" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"
                }`}
              >
                <span>{t.navAI}</span>
                <ChevronDown size={11} />
              </button>
              {aiDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded shadow-lg p-1.5 z-50">
                  <button
                    onClick={() => navigateToTab("ai-solutions")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-705 font-bold rounded"
                  >
                    🔬 Интерактивная AI-Лаборатория
                  </button>
                  <button
                    onClick={() => navigateToTab("ai-solutions")}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-xs text-slate-750 font-bold rounded"
                  >
                    Продукты и Кейсы
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateToTab("international")}
              className={`px-1 pb-1 transition cursor-pointer ${activeTab === "international" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"}`}
            >
              Иностранцам
            </button>

            <button
              onClick={() => navigateToTab("investors")}
              className={`px-1 pb-1 transition cursor-pointer ${activeTab === "investors" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"}`}
            >
              {t.navInvestors}
            </button>

            <button
              onClick={() => navigateToTab("contacts")}
              className={`px-1 pb-1 transition cursor-pointer ${activeTab === "contacts" ? "text-blue-700 border-b-2 border-blue-700" : "hover:text-blue-700"}`}
            >
              {t.navContacts}
            </button>
          </nav>

          {/* PATIENT PORTAL CTA TRIGGER */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => navigateToTab("patient-portal")}
              className="px-5 py-2 bg-blue-700 hover:bg-blue-850 hover:shadow-lg text-white text-xs font-bold rounded flex items-center gap-2 transition duration-150 cursor-pointer"
            >
              <User size={14} className="text-white" />
              <span>{t.navCabinet}</span>
            </button>
          </div>

          {/* MOBILE BURGER LINK */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-950 focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* 3. MOBILE MENU DRAWDER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-4 space-y-3 font-semibold text-sm z-50 relative">
          <button onClick={() => navigateToTab("home")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navHome}
          </button>
          <button onClick={() => navigateToTab("clinic")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navClinic} ({t.navServices})
          </button>
          <button onClick={() => navigateToTab("doctors")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            Врачи и Ученые
          </button>
          <button onClick={() => navigateToTab("trials")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            Клинические исследования
          </button>
          <button onClick={() => navigateToTab("science")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            Научно-исследовательский институт
          </button>
          <button onClick={() => navigateToTab("education")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navEducation}
          </button>
          <button onClick={() => navigateToTab("ai-solutions")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navAI}
          </button>
          <button onClick={() => navigateToTab("international")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            Международный отдел
          </button>
          <button onClick={() => navigateToTab("investors")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navInvestors}
          </button>
          <button onClick={() => navigateToTab("contacts")} className="block w-full text-left py-2 hover:bg-slate-50 rounded-lg px-2">
            {t.navContacts}
          </button>

          <div className="pt-2 border-t border-slate-150">
            <button
              onClick={() => navigateToTab("patient-portal")}
              className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <User size={14} className="text-white" />
              <span>{t.navCabinet}</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. MAIN CONTAINER EXECUTOR */}
      {activeTab === "home" ? (
        <div className="flex-1 w-full">
          <HomeSection
            language={language}
            t={t}
            setTab={navigateToTab}
            setSubTab={setActiveSubTab}
          />
        </div>
      ) : (
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex-1 w-full">
        {activeTab === "clinic" && (
          <ClinicSection
            language={language}
            t={t}
            onBookSuccess={() => {
              // Redirect to Patient Cabinet to preview appointments instantly!
              setTimeout(() => {
                navigateToTab("patient-portal");
              }, 1200);
            }}
          />
        )}
        {activeTab === "trials" && (
          <ResearchSection
            language={language}
            t={t}
            subTab={activeSubTab}
            onEnrollSuccess={() => {
              // Redirect to patient cabinet
              setTimeout(() => {
                navigateToTab("patient-portal");
              }, 1200);
            }}
          />
        )}
        {activeTab === "science" && <ScienceSection language={language} t={t} />}
        {activeTab === "education" && <EducationSection language={language} t={t} />}
        {activeTab === "ai-solutions" && <AISolutionsSection language={language} t={t} />}
        {activeTab === "doctors" && (
          <DoctorsSection
            language={language}
            t={t}
            onBookTrigger={(doc) => {
              // Quick action: send them to clinic selection and open booking
              navigateToTab("clinic");
            }}
          />
        )}
        {activeTab === "patient-portal" && <PatientPortal language={language} t={t} />}
        {activeTab === "international" && <InternationalSection language={language} t={t} />}
        {activeTab === "investors" && <InvestorsSection language={language} t={t} />}
        {activeTab === "contacts" && <ContactsSection language={language} />}
      </main>
      )}

      {/* 5. GORGEOUS STYLED CLINICAL FOOTER */}
      <footer
        className={`relative z-40 border-t border-slate-800 bg-slate-900 text-slate-400 text-xs py-10 px-4 md:px-8 font-sans ${
          activeTab === "home" ? "mt-0" : "mt-16"
        }`}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <BrainCircuit className="text-blue-500" size={18} />
              <span>ИИМКИ / MRII</span>
            </div>
            <p className="leading-relaxed">
              Институт Инновационной Медицины и Клинических Исследований — клинический институт полного цикла.
            </p>
            <span className="block text-[10px] text-slate-500">© 2019-{new Date().getFullYear()} ИИМКИ. Все права защищены.</span>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Контакты центра</h4>
            <p>Телефон: +7 (495) 120-45-90</p>
            <p>Email: info@mrii-institute.ru</p>
            <p>Адрес: Ленинский проспект 47, стр. 2, Научный корпус ИИМКИ</p>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Лицензии</h4>
            <p>Лицензия Минздрава №ЛО-77-01-02094</p>
            <p>Compliance: GLP, GCP, GVP standards</p>
            <p className="text-[10px] text-slate-500">Аккредитованная база клинических исследований.</p>
          </div>

          {/* Col 4 */}
          <div className="space-y-2 text-[10px] leading-relaxed">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Правовой дисклеймер</h4>
            <p>
              Материалы сайта, а также диагностические отчеты интеллектуальных платформ носят справочно-информационный характер и сгенерированы в целях поддержки решений. Окончательный клинический диагноз устанавливается врачом на очном приеме.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
