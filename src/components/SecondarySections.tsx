import React, { useState } from "react";
import { Globe, Plane, ShieldAlert, Award, ChevronRight, Building, HelpCircle, Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { mockInvestProjects } from "../data/mockData";
import { Language } from "../types";

// ==========================================
// 1. INTERNATIONAL SECTION PORTAL
// ==========================================
interface IntlProps {
  language: Language;
  t: any;
}

export function InternationalSection({ language, t }: IntlProps) {
  const flags = [
    { code: "ru", name: "Русский", desc: "Медицинское сопровождение граждан СНГ под ключ.", icon: "🇷🇺" },
    { code: "en", name: "English", desc: "Global treatment standards, express visa coordination.", icon: "🇬🇧" },
    { code: "uz", name: "O'zbekcha", desc: "Markaziy Osiyodan kelgan bemorlar uchun shaxsiy tarjimonlar.", icon: "🇺🇿" },
    { code: "tr", name: "Türkçe", desc: "Türkiye'den gelen hastalar için vize ve konaklama refakati.", icon: "🇹🇷" },
    { code: "ar", name: "العربية", desc: "الترجمة الطبية والدعم القانوني ورعاية شاملة.", icon: "🇸🇦" }
  ];

  return (
    <div id="mrii_intl" className="space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-slate-100 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.intlTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">{t.intlDesc}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-sm">
          <h3 className="text-xl font-bold text-slate-900">Услуги медицинского туризма ИИМКИ</h3>
          <p className="text-slate-600 leading-relaxed">
            Мы берем на себя все организационные вопросы, связанные с поездкой, проживанием в палатах гостиничного типа, оформлением медицинских виз для пациентов и сопровождающих лиц.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded space-y-1">
              <Plane className="text-blue-700" size={16} />
              <h4 className="font-bold text-slate-900">Визовая поддержка</h4>
              <p className="text-slate-500">Ускоренное письмо-приглашение от Института ИИМКИ.</p>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded space-y-1">
              <Globe className="text-blue-700" size={16} />
              <h4 className="font-bold text-slate-900">Перевод медицинских карт</h4>
              <p className="text-slate-500">Трансляция выписок на 5 языков сертифицированными переводчиками.</p>
            </div>
          </div>
        </div>

        {/* Translation Flag Grid */}
        <div className="bg-slate-950 text-white rounded p-6 space-y-4">
          <span className="text-[10px] bg-blue-500/20 text-blue-300 font-bold px-3 py-1 rounded uppercase tracking-wider">Языковые координаторы</span>
          <div className="space-y-3">
            {flags.map((fl) => (
              <div key={fl.code} className="flex gap-4 p-3 rounded border border-slate-800 hover:bg-slate-900 transition text-xs">
                <span className="text-2xl flex-shrink-0">{fl.icon}</span>
                <div>
                  <h4 className="font-bold text-slate-100">{fl.name}</h4>
                  <p className="text-slate-400 mt-0.5 leading-tight">{fl.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. INVESTORS SECTION
// ==========================================
export function InvestorsSection({ language, t }: IntlProps) {
  const investMetrics = [
    { title: "Запуск клиники I фазы", target: "+150% к объему CRO контрактов к 2027 г.", risk: "Средний / Одобрено Минздравом" },
    { title: "SaaS Модель Helix-Doctor", target: "Прогнозируемая ежегодная подписка $2.2M в СНГ", risk: "Низкий / Техническая готовность 95%" }
  ];

  return (
    <div id="mrii_investors" className="space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-slate-100 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.investTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">{t.investSub}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Project 1 */}
        {mockInvestProjects.map((proj, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-6 rounded shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="font-extrabold text-lg text-slate-900 leading-snug">
                {language === "ru" ? proj.title : proj.titleEn}
              </h3>
              <span className="bg-emerald-50 text-emerald-700 font-mono font-bold px-3 py-1 rounded text-xs flex-shrink-0">
                {language === "ru" ? proj.budget : proj.budgetEn}
              </span>
            </div>
            <div className="space-y-2 text-xs text-slate-600">
              <p>🟢 <strong>Текущая стадия:</strong> {language === "ru" ? proj.stage : proj.stageEn}</p>
              <p>🎯 <strong>Целевые результаты:</strong> {language === "ru" ? proj.target : proj.targetEn}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic vision / metrics */}
      <div className="bg-slate-900 text-white rounded p-6 space-y-4 border border-slate-800">
        <h3 className="font-extrabold text-base flex items-center gap-2">
          <Building className="text-blue-400" size={18} />
          <span>Инвестиционный прогноз развития ИИМКИ (2025 - 2030 гг.)</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-xs">
          {investMetrics.map((met, idx) => (
            <div key={idx} className="bg-slate-800/50 p-4 border border-slate-700 rounded space-y-1">
              <span className="text-[10px] text-blue-400 font-bold block">{met.title}</span>
              <p className="font-bold">{met.target}</p>
              <p className="text-slate-400 text-[10px]">Профиль риска: {met.risk}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. CONTACTS SECTION
// ==========================================
export function ContactsSection({ language }: { language: Language }) {
  const [fName, setFName] = useState("");
  const [fEmail, setFEmail] = useState("");
  const [fMsg, setFMsg] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName || !fEmail) return;
    setFeedbackSuccess(true);
    setTimeout(() => {
      setFeedbackSuccess(false);
      setFName("");
      setFEmail("");
      setFMsg("");
      alert("Благодарим за обращение! Наш секретарь свяжется с вами в течение часа.");
    }, 1500);
  };

  return (
    <div id="mrii_contacts" className="grid lg:grid-cols-3 gap-8 animate-in fade-in duration-200">
      <div className="lg:col-span-1 space-y-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Контакты ИИМКИ</h2>
          <p className="text-sm text-slate-500 mt-1">Офицер связи, справочный стол, клинический отдел.</p>
        </div>

        <div className="space-y-4 text-xs text-slate-700">
          <div className="flex gap-3 items-start">
            <MapPin className="text-blue-700 mt-0.5" size={18} />
            <div>
              <p className="font-bold text-slate-950">Адрес клинического центра:</p>
              <p className="text-slate-500">119049, Москва, Ленинский проспект, дом 47, стр. 2, Научный корпус ИИМКИ.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <Phone className="text-blue-700 mt-0.5" size={18} />
            <div>
              <p className="font-bold text-slate-950">Регистратура / Справочная:</p>
              <p className="text-slate-500">+7 (495) 120-45-90 (многоканальный)</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <Mail className="text-blue-700 mt-0.5" size={18} />
            <div>
              <p className="font-bold text-slate-950">Электронная почта:</p>
              <p className="text-slate-500 font-semibold text-blue-700">info@mrii-institute.ru</p>
            </div>
          </div>
        </div>

        {/* Static Map Representational Frame */}
        <div className="rounded overflow-hidden border border-slate-205 bg-slate-50 h-40 flex items-center justify-center p-4 text-center">
          <div className="text-xs space-y-1">
            <MapPin className="text-red-500 mx-auto" size={24} />
            <p className="font-bold">ИИМКИ на Ленинском проспекте</p>
            <p className="text-[10px] text-slate-400">Метро Октябрьская / Ленинский проспект</p>
          </div>
        </div>
      </div>

      {/* Message Form input */}
      <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded shadow-sm space-y-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-705 block">Написать секретарю</span>
          <h3 className="font-extrabold text-xl text-slate-900">Форма обратной связи для общих и научных вопросов</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-600 font-semibold block">Ваше имя *</label>
              <input
                type="text"
                required
                value={fName}
                onChange={(e) => setFName(e.target.value)}
                placeholder="Иван Иванович"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-600 font-semibold block">Электронная почта *</label>
              <input
                type="email"
                required
                value={fEmail}
                onChange={(e) => setFEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 font-semibold block">Содержимое вопроса / Описание предложения</label>
            <textarea
              required
              rows={4}
              value={fMsg}
              onChange={(e) => setFMsg(e.target.value)}
              placeholder="Опишите ваше предложение к сотрудничеству или клинический вопрос..."
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs uppercase cursor-pointer"
          >
            {feedbackSuccess ? "Отправка..." : "Отправить обращение"}
          </button>
        </form>
      </div>
    </div>
  );
}
