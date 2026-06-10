import React, { useState } from "react";
import { Search, DollarSign, UserCheck, Calendar, CheckCircle, Eye } from "lucide-react";
import { clinicServices, specialistsData } from "../data/mockData";
import { Language } from "../types";

interface ClinicSectionProps {
  language: Language;
  t: any;
  preSelectedService?: string;
  onBookSuccess?: (appointment: any) => void;
}

export default function ClinicSection({ language, t, preSelectedService, onBookSuccess }: ClinicSectionProps) {
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [bookingService, setBookingService] = useState<any>(null);

  // Form states
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredDoctor, setPreferredDoctor] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [bookedStatus, setBookedStatus] = useState(false);

  // Filter services
  const filteredServices = clinicServices.filter((service) => {
    const term = search.toLowerCase();
    const title = (language === "ru" ? service.title : service.titleEn).toLowerCase();
    const desc = (language === "ru" ? service.desc : (service.descEn || "")).toLowerCase();
    return title.includes(term) || desc.includes(term);
  });

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone || !preferredDate) return;

    const newAppointment = {
      id: "appt_" + Date.now(),
      serviceTitle: language === "ru" ? bookingService.title : bookingService.titleEn,
      patientName,
      patientPhone,
      date: preferredDate,
      doctor: preferredDoctor || bookingService.specialists[0],
      symptoms,
      status: "Подтверждено / Confirmed",
      timestamp: new Date().toLocaleDateString()
    };

    // Save to local storage for patient cabinet to consume!
    const saved = localStorage.getItem("mrii_appointments");
    const appts = saved ? JSON.parse(saved) : [];
    appts.push(newAppointment);
    localStorage.setItem("mrii_appointments", JSON.stringify(appts));

    if (onBookSuccess) {
      onBookSuccess(newAppointment);
    }

    setBookedStatus(true);
    setTimeout(() => {
      setBookedStatus(false);
      setBookingService(null);
      // Reset forms
      setPatientName("");
      setPatientPhone("");
      setPreferredDate("");
      setSymptoms("");
    }, 2500);
  };

  return (
    <div id="mrii_clinic" className="space-y-8">
      {/* Intro and Search */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">{t.clinicTitle}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.clinicSub}</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="clinic_search"
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-medium"
          />
        </div>
      </div>

      {/* Services Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white border border-slate-200 rounded p-6 shadow-xs hover:shadow-lg transition-all duration-150 flex flex-col justify-between space-y-4 hover:border-blue-500/20"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-blue-900 tracking-tight">
                  {language === "ru" ? service.title : service.titleEn}
                </h3>
                <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                  {language === "ru" ? "Клиника" : "Clinic"}
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                {language === "ru" ? service.desc : (service.descEn || service.desc)}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Price and Specialist Info */}
              <div className="flex justify-between items-center text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <DollarSign size={14} className="text-emerald-600" />
                  <span>
                    {language === "ru" ? t.price : "Price"}:{" "}
                    <span className="text-emerald-700 font-bold">
                      {language === "ru" ? service.price : service.priceUSD}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 max-w-[150px] text-right truncate text-slate-500">
                  <UserCheck size={14} className="text-blue-700 flex-shrink-0" />
                  <span className="truncate">
                    {service.specialists ? service.specialists[0] : "Researcher"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedService(service)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye size={13} />
                  <span>Детали / Details</span>
                </button>
                <button
                  onClick={() => setBookingService(service)}
                  className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs transition duration-150 text-center cursor-pointer"
                >
                  {t.onlineBooking}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {search && filteredServices.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          Услуг, соответствующих условиям поиска, не найдено.
        </div>
      )}

      {/* Details Dialog Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative space-y-4 animate-in fade-in zoom-in-95 duration-100">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-slate-900">
                {language === "ru" ? selectedService.title : selectedService.titleEn}
              </h3>
              <button
                onClick={() => setSelectedService(null)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "ru" ? selectedService.desc : (selectedService.descEn || selectedService.desc)}
            </p>

            <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Стоимость / Price:</span>
                <span className="font-bold text-emerald-700">
                  {language === "ru" ? selectedService.price : selectedService.priceUSD}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-slate-500 mt-1">Доступные специалисты / Team:</span>
                <ul className="list-disc list-inside text-slate-700 pl-1 py-1 text-xs space-y-1">
                  {selectedService.specialists?.map((doc: string, index: number) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer"
              >
                Закрыть / Close
              </button>
              <button
                onClick={() => {
                  setBookingService(selectedService);
                  setSelectedService(null);
                }}
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs cursor-pointer"
              >
                {t.onlineBooking}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Dialog Modal */}
      {bookingService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative space-y-4 animate-in fade-in zoom-in-95 duration-100">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-blue-700 font-bold block">Запись на прием</span>
                <h3 className="text-lg font-bold text-slate-900">
                  {language === "ru" ? bookingService.title : bookingService.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setBookingService(null)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {bookedStatus ? (
              <div className="text-center py-8 space-y-3 flex flex-col items-center">
                <CheckCircle size={48} className="text-emerald-500" />
                <h4 className="font-bold text-slate-900 text-base">Запись успешно оформлена!</h4>
                <p className="text-xs text-slate-500 max-w-xs">
                  Прием подтвержден и зафиксирован в Вашем личном кабинете. Наш куратор свяжется с вами в течение 10 минут.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-600 font-semibold block">ФИО Пациента *</label>
                  <input
                    type="text"
                    required
                    placeholder="Иванов Иван Иванович"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-600 font-semibold block">Телефон для связи *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold block">Желаемая дата *</label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-semibold block">Выбрать специалиста</label>
                    <select
                      value={preferredDoctor}
                      onChange={(e) => setPreferredDoctor(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                    >
                      <option value="">По умолчанию</option>
                      {bookingService.specialists?.map((doc: string, idx: number) => (
                        <option key={idx} value={doc}>
                          {doc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-600 font-semibold block">Краткое описание симптомов</label>
                  <textarea
                    rows={2}
                    placeholder="Например: ноющие боли в левом подреберье..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBookingService(null)}
                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded"
                  >
                    Подтвердить запись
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
