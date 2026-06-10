import { useState } from "react";
import { ScienceProject } from "../types";
import { scienceProjectsData } from "../data/mockData";
import { Award, BookOpen, Brain, Calendar, FileText, Magnet, ShieldAlert } from "lucide-react";

interface ScienceSectionProps {
  language: string;
  t: any;
}

export default function ScienceSection({ language, t }: ScienceSectionProps) {
  const [activeTab, setActiveTab] = useState("programs");

  const mockPublications = [
    {
      title: "Clustering Algorithms for Personalized Drug Recruitment in Phase-III Cardiology Trials.",
      journal: "Lancet Digital Health",
      authors: "Melnikov I.S., Klimenko Y.R., Kovalev A.V.",
      year: "2025",
      pmid: "PMID: 39420914"
    },
    {
      title: "Cardiomyocyte Metabolic Autophagy during Ischemic Mimicry: Implications for SGLT2 Therapeutics.",
      journal: "Journal of Molecular Cardiology",
      authors: "Melnikov I.S., Safarova A.N.",
      year: "2026",
      pmid: "PMID: 41209341"
    },
    {
      title: "Three-Dimensional Convolutional Neural Networks (3D-CNN) for Lumbar Disc Herniation Detection.",
      journal: "IEEE Transactions on Medical Imaging",
      authors: "Klimenko Y.R., Voronov K.D.",
      year: "2025",
      pmid: "PMID: 38891041"
    }
  ];

  const mockPatents = [
    {
      number: "RU 2 811 405 C1",
      title: "Способ автоматизированного интеллектуального рекрутинга добровольцев в клинические исследования i-iii фаз на основе анализа баз данных МИС.",
      inventors: "Мельников И.С., Клименко Ю.Р., Есенин С.Д.",
      date: "14.12.2025"
    },
    {
      number: "RU 2 815 993 C2",
      title: "Нейросетевая система классификации дегенеративно-дистрофических изменений позвоночного столба по данным сагиттальных МРТ-сканов.",
      inventors: "Клименко Ю.Р., Воронов К.Д.",
      date: "02.03.2026"
    }
  ];

  const mockConferences = [
    {
      title: "Евразийский Конгресс по Клиническим Исследованиям и Медицинскому ИИ (ECCRAI-2026)",
      date: "24-25 сентября 2026",
      location: "ИИМКИ Конгресс-Холл, Москва / Гибрид",
      desc: "Ведущая научно-практическая площадка для специалистов по разработке лекарственных средств, GCP-аудиторов и медицинских инженеров."
    },
    {
      title: "Весенняя Школа Молодого Исследователя ИИМКИ",
      date: "14-15 апреля 2027",
      location: "Клиническая База ИИМКИ, Учебный конференц-зал",
      desc: "Ежегодный симпозиум для врачей-ординаторов, аспирантов и координаторов клинических исследований."
    }
  ];

  return (
    <div id="mrii_science" className="space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-slate-100 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.scienceTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">{t.scienceSub}</p>
      </div>

      {/* Tabs Menu buttons */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3">
        {[
          { id: "programs", label: "Научные проекты и гранты", icon: <Award size={14} /> },
          { id: "publications", label: t.publicationsTitle, icon: <BookOpen size={14} /> },
          { id: "patents", label: t.patentsTitle, icon: <Brain size={14} /> },
          { id: "conferences", label: "Конференции и Конгрессы", icon: <Calendar size={14} /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-blue-700 text-white shadow-xs"
                : "bg-slate-50 hover:bg-slate-100 text-slate-600"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content tabs */}
      {activeTab === "programs" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {scienceProjectsData.map((proj) => (
              <div key={proj.id} className="bg-white border border-slate-100 p-6 rounded shadow-xs space-y-4">
                <span className="inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-700 font-semibold rounded text-[10px]">
                  {proj.budget}
                </span>
                <h3 className="font-extrabold text-slate-900 text-base leading-tight">
                  {language === "ru" ? proj.title : proj.titleEn}
                </h3>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 border-t border-b border-slate-50 py-3">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Руководитель / Lead:</span>
                    <span className="font-semibold text-slate-800">{proj.lead}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Источники / Funder:</span>
                    <span className="font-semibold text-slate-800">{proj.grantor}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">Связанные публикации (PubMed)</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.publications.map((pub, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-mono">
                        {pub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "publications" && (
        <div className="space-y-4">
          {mockPublications.map((pub, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-5 rounded flex items-start gap-4 shadow-xs">
              <div className="p-3 bg-blue-50 rounded text-blue-700 flex-shrink-0">
                <FileText size={20} />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-blue-700 font-mono tracking-widest uppercase font-bold">
                  {pub.journal} • {pub.year}
                </span>
                <h4 className="font-bold text-slate-900 text-sm leading-tight hover:text-blue-700 cursor-pointer">
                  {pub.title}
                </h4>
                <p className="text-xs text-slate-500">{pub.authors}</p>
                <div className="inline-block mt-2 px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded font-mono text-[10px]">
                  {pub.pmid}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "patents" && (
        <div className="grid md:grid-cols-2 gap-6">
          {mockPatents.map((pat, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-6 rounded shadow-xs space-y-3 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 text-blue-105">
                <Brain size={120} />
              </div>
              <span className="inline-block px-2.5 py-0.5 bg-blue-50 text-blue-800 font-mono font-bold rounded">
                {pat.number}
              </span>
              <h4 className="font-bold text-slate-900 text-sm leading-snug pt-1">
                {pat.title}
              </h4>
              <p className="text-xs text-slate-500 leading-tight">
                <strong>Авторы патента:</strong> {pat.inventors}
              </p>
              <div className="text-[10px] text-slate-400 font-medium">Дата внесения в госреестр: {pat.date}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "conferences" && (
        <div className="space-y-4">
          {mockConferences.map((conf, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-6 rounded shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded">
                  {conf.date}
                </span>
                <span className="text-xs text-slate-400">{conf.location}</span>
              </div>
              <h4 className="font-bold text-slate-900 text-base">{conf.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{conf.desc}</p>
              <button
                onClick={() => alert(`Заявка на участие в конференции "${conf.title}" сгенерирована.`)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition duration-150 cursor-pointer"
              >
                Подать тезисы / Регистрация
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
