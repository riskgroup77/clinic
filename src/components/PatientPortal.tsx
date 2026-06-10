import React, { useState, useEffect } from "react";
import { User, Calendar, FileDown, Eye, CheckCircle, BrainCircuit, UserCheck, ShieldAlert, ArrowUpRight, MessageSquare, Send, RefreshCw } from "lucide-react";
import { Language } from "../types";

interface PatientPortalProps {
  language: Language;
  t: any;
}

export default function PatientPortal({ language, t }: PatientPortalProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);

  // Telemedicine chat states
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: "doctor", text: "Здравствуйте! Я ИИ-консультант института ИИМКИ. Чем я могу помочь вам сегодня в рамках первичной оценки?", time: "10:00" }
  ]);
  const [userMsg, setUserMsg] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);

  // Mock Lab results
  const mockLabResults = [
    { name: "Клинический Анализ Крови расширенный", date: "09.06.2026", status: "Норма", color: "text-emerald-600 bg-emerald-50" },
    { name: "Биохимический профиль (Ферритин, СРБ, ТТГ)", date: "08.06.2026", status: "Выявлен дефицит Fe", color: "text-amber-600 bg-amber-50" },
    { name: "Липидный спектр (ЛПНП, ХС-ЛПВП, Триглицериды)", date: "01.06.2026", status: "Анализ готов", color: "text-blue-600 bg-blue-50" }
  ];

  const loadData = () => {
    // Read from localStorage
    const savedAppts = localStorage.getItem("mrii_appointments");
    const appts = savedAppts ? JSON.parse(savedAppts) : [];
    setAppointments(appts);

    const savedEnrollments = localStorage.getItem("mrii_trial_enrollments");
    const enrs = savedEnrollments ? JSON.parse(savedEnrollments) : [];
    setEnrollments(enrs);
  };

  useEffect(() => {
    loadData();
    // Custom window listener to re-sync if booking is triggered elsewhere
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMsg.trim()) return;

    const newMsgs = [...chatMessages, { sender: "patient", text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
    setChatMessages(newMsgs);
    const textToSend = userMsg;
    setUserMsg("");
    setLoadingChat(true);

    // Call server to generate medical support reply if possible or simulate
    setTimeout(async () => {
      try {
        const response = await fetch("/api/gemini/doctor-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ transcript: textToSend, taskType: "recommendations" }),
        });
        const data = await response.json();
        if (data.success) {
          setChatMessages((prev) => [
            ...prev,
            { sender: "doctor", text: data.text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          ]);
        } else {
          setChatMessages((prev) => [
            ...prev,
            { sender: "doctor", text: "Извините, сейчас сервер ИИМКИ перегружен. Соблюдайте режим обильного питья и проконсультируйтесь с лечащим врачом.", time: "10:05" }
          ]);
        }
      } catch (err) {
        setChatMessages((prev) => [
          ...prev,
          { sender: "doctor", text: "Сбой связи. Симуляция: Рекомендовано согласовать плановый визит в регистратуре ИИМКИ.", time: "10:05" }
        ]);
      } finally {
        setLoadingChat(false);
      }
    }, 1200);
  };

  const clearRecords = () => {
    localStorage.removeItem("mrii_appointments");
    localStorage.removeItem("mrii_trial_enrollments");
    setAppointments([]);
    setEnrollments([]);
    alert("Данные Вашего Личного кабинета успешно обнулены.");
  };

  return (
    <div id="mrii_portal" className="space-y-8 animate-in fade-in duration-200">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 text-white rounded p-6 shadow-md">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center justify-center">
            <User size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">Сергеев Александр Петрович</h3>
            <p className="text-xs text-slate-300">№ Карты ИИМКИ: <span className="font-mono text-blue-400 font-bold">MRII-2026-9541</span></p>
          </div>
        </div>
        <button
          onClick={clearRecords}
          className="px-3.5 py-1.5 border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white rounded text-xs font-semibold cursor-pointer"
        >
          Сбросить визиты
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Appointments and Active Trials list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active appointments */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-xs space-y-4">
            <h4 className="font-extrabold text-slate-950 text-base flex items-center gap-2">
              <Calendar className="text-blue-700" size={18} />
              <span>Ваши плановые приемы и обследования</span>
            </h4>

            {appointments.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                У вас нет запланированных приемов. Вы можете записаться на приём во вкладке «Клиника».
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map((appt) => (
                  <div key={appt.id} className="bg-slate-50 border border-slate-100 p-4 rounded flex items-center justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold">
                        {appt.date}
                      </span>
                      <h5 className="font-bold text-slate-900">{appt.serviceTitle}</h5>
                      <p className="text-slate-500">Врач: {appt.doctor}</p>
                    </div>
                    <div>
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded font-bold text-[10px]">
                        {appt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Clinical trial registration status */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-xs space-y-4">
            <h4 className="font-extrabold text-slate-950 text-base flex items-center gap-2">
              <BrainCircuit className="text-indigo-600" size={18} />
              <span>Участие в клинических программах исследований</span>
            </h4>

            {enrollments.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                Вы не подавали заявок на участие в клинических исследованиях (для просмотра доступных протоколов перейдите во вкладку «Исследования»).
              </div>
            ) : (
              <div className="space-y-3">
                {enrollments.map((enr) => (
                  <div key={enr.id} className="bg-indigo-50/50 border border-indigo-100 p-4 rounded flex items-center justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-bold">
                        {enr.timestamp}
                      </span>
                      <h5 className="font-bold text-slate-900">{enr.trialTitle}</h5>
                      <p className="text-slate-500">Возраст участника: {enr.vAge} лет</p>
                    </div>
                    <div>
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded font-bold text-[10px]">
                        {enr.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Test results check panel */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-xs space-y-4">
            <h4 className="font-extrabold text-slate-950 text-base flex items-center gap-2">
              <Eye className="text-blue-500" size={18} />
              <span>Результаты анализов и лучевой диагностики (LIS/PACS)</span>
            </h4>
            <div className="space-y-3 text-xs">
              {mockLabResults.map((res, i) => (
                <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 block">{res.date}</span>
                    <h5 className="font-bold text-slate-900">{res.name}</h5>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`px-2 py-0.5 rounded font-bold text-[9px] ${res.color}`}>
                      {res.status}
                    </span>
                    <button
                      onClick={() => alert(`Загрузка официального бланка анализа "${res.name}" в формате PDF.`)}
                      className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded cursor-pointer"
                      title="Скачать PDF"
                    >
                      <FileDown size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Telemedicine AI Bot consultation panel */}
        <div className="lg:col-span-1 bg-slate-900 text-white rounded p-6 shadow-lg flex flex-col justify-between h-[510px]">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="text-blue-400 animate-pulse" size={20} />
                <div>
                  <h4 className="font-extrabold text-xs">Телемедицина ИИМКИ</h4>
                  <span className="text-[9px] text-blue-400 font-bold block">● Круглосуточный AI-куратор</span>
                </div>
              </div>
            </div>

            {/* Chats loop container */}
            <div className="h-[340px] overflow-y-auto pr-1 space-y-3 text-xs" id="telemed_chat_box">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.sender === "patient" ? "items-end" : "items-start"}`}>
                  <div className={`p-3 rounded max-w-[90%] font-sans leading-relaxed ${
                    msg.sender === "patient"
                      ? "bg-blue-700 text-white rounded-tr-none"
                      : "bg-slate-800 text-slate-100 rounded-tl-none font-mono whitespace-pre-line text-[11px]"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.time}</span>
                </div>
              ))}
              {loadingChat && (
                <div className="flex items-center gap-1.5 text-xs text-slate-400 p-2">
                  <RefreshCw size={12} className="animate-spin" />
                  <span>AI-Доктор формулирует рекомендации...</span>
                </div>
              )}
            </div>
          </div>

          {/* Form write input */}
          <form onSubmit={handleSendChat} className="flex gap-1.5 pt-4 border-t border-slate-800">
            <input
              type="text"
              placeholder="Спросите о симптомах..."
              value={userMsg}
              onChange={(e) => setUserMsg(e.target.value)}
              className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700/60 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="p-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded transition duration-150 flex items-center justify-center cursor-pointer"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
