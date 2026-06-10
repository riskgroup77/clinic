import { useState } from "react";
import { specialistsData } from "../data/mockData";
import { Language } from "../types";
import { Search, Award, FileText, CheckCircle, GraduationCap, Calendar, Clock, HeartHandshake } from "lucide-react";

interface DoctorsSectionProps {
  language: Language;
  t: any;
  onBookTrigger: (doc: any) => void;
}

export default function DoctorsSection({ language, t, onBookTrigger }: DoctorsSectionProps) {
  const [search, setSearch] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("all");

  const filteredDoctors = specialistsData.filter((doc) => {
    const term = search.toLowerCase();
    const name = (language === "ru" ? doc.name : doc.nameEn).toLowerCase();
    const specialty = (language === "ru" ? doc.specialty : doc.specialtyEn).toLowerCase();
    const b = (language === "ru" ? doc.bio : doc.bioEn).toLowerCase();

    const matchesSearch = name.includes(term) || specialty.includes(term) || b.includes(term);

    if (degreeFilter === "all") return matchesSearch;
    if (degreeFilter === "professor") {
      return matchesSearch && ((language === "ru" ? doc.degree : doc.degreeEn).toLowerCase().includes("проф") || (language === "ru" ? doc.degree : doc.degreeEn).toLowerCase().includes("prof"));
    }
    if (degreeFilter === "doctor") {
      return matchesSearch && ((language === "ru" ? doc.degree : doc.degreeEn).toLowerCase().includes("д.м.н.") || (language === "ru" ? doc.degree : doc.degreeEn).toLowerCase().includes("m.d."));
    }
    return matchesSearch;
  });

  return (
    <div id="mrii_doctors" className="space-y-8 animate-in fade-in duration-200">
      {/* Intro */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{language === "ru" ? "Врачи и Исследователи ИИМКИ" : "MRII Doctors & Investigators"}</h2>
          <p className="text-sm text-slate-500 mt-1">
            Ведущие ученые, профессора, практикующие медики и сертифицированные главные исследователи (Principal Investigators).
          </p>
        </div>
        {/* Degree filter */}
        <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded text-xs font-semibold">
          <button
            onClick={() => setDegreeFilter("all")}
            className={`px-3 py-1.5 rounded cursor-pointer ${degreeFilter === "all" ? "bg-white text-blue-700 shadow-3xs" : "text-slate-500 hover:text-slate-800"}`}
          >
            Все
          </button>
          <button
            onClick={() => setDegreeFilter("professor")}
            className={`px-3 py-1.5 rounded cursor-pointer ${degreeFilter === "professor" ? "bg-white text-blue-700 shadow-3xs" : "text-slate-500 hover:text-slate-800"}`}
          >
            Профессора
          </button>
          <button
            onClick={() => setDegreeFilter("doctor")}
            className={`px-3 py-1.5 rounded cursor-pointer ${degreeFilter === "doctor" ? "bg-white text-blue-700 shadow-3xs" : "text-slate-500 hover:text-slate-800"}`}
          >
            Д.м.н. / M.D.
          </button>
        </div>
      </div>

      {/* Search inputs */}
      <div className="relative max-w-lg">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Поиск по имени, био, специализации..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 border border-slate-205 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      {/* Doctors Cards Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col sm:flex-row gap-6 hover:shadow-md transition duration-150"
          >
            {/* Photo Avatar */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded overflow-hidden bg-slate-50 flex-shrink-0 border border-slate-200 shadow-3xs">
              <img
                src={doc.imageUrl}
                alt={language === "ru" ? doc.name : doc.nameEn}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content info */}
            <div className="space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {language === "ru" ? doc.degree : doc.degreeEn}
                </span>
                <h3 className="font-extrabold lg:text-lg text-slate-900 leading-tight">
                  {language === "ru" ? doc.name : doc.nameEn}
                </h3>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">
                  {language === "ru" ? doc.specialty : doc.specialtyEn}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mt-1">
                  {language === "ru" ? doc.bio : doc.bioEn}
                </p>
              </div>

              {/* Stats and Achievements details */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded border border-slate-200 text-[10px] text-slate-500">
                <div className="flex items-center gap-1">
                  <FileText size={12} className="text-indigo-600 flex-shrink-0" />
                  <span>Публикаций в WoS: <strong className="text-slate-900">{doc.publications}</strong></span>
                </div>
                <div className="flex items-center gap-1">
                  <Award size={12} className="text-emerald-600 flex-shrink-0" />
                  <span>Исследований: <strong className="text-slate-900">{doc.currentTrialsCount}</strong></span>
                </div>
                <div className="flex items-center gap-1 col-span-2">
                  <GraduationCap size={12} className="text-amber-600 flex-shrink-0" />
                  <span>Стаж клинической работы: <strong className="text-slate-900">{doc.experience} лет</strong></span>
                </div>
              </div>

              {/* Online Record Button */}
              <div className="pt-2">
                <button
                  onClick={() => onBookTrigger(doc)}
                  className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs transition duration-150 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Calendar size={13} />
                  <span>Запись на прием онлайн</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          Специалисты по вашему критерию не найдены.
        </div>
      )}
    </div>
  );
}
