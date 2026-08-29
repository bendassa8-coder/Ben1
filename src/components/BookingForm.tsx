import React, { useState, useEffect, useMemo } from "react";
import {
  CalendarCheck,
  MapPin,
  CheckCircle2,
  Download,
  Calendar,
  User,
  CreditCard,
  Building2,
  Sparkles,
  Clock,
} from "lucide-react";
import { treatments } from "../data";
import { ConfirmedBookingReceipt } from "../types";

// Palette Reference from User:
// HERO: Vanilla Cream (#DDE6E4)
// SUPPORT: Warm Oat (#AFC7C2)
// NATURE: Sage Leaf (#AFC7C2)
// ACCENT: Blush Petal (#5CAA84)
// ANCHOR: Espresso (#0F3F3E)

export function calculateEndTime(startTime: string, durationStr: string): string {
  const durationMatch = durationStr.match(/\d+/);
  const minutesToAdd = durationMatch ? parseInt(durationMatch[0], 10) : 55;
  const [hours, mins] = startTime.split(":").map(Number);
  if (isNaN(hours) || isNaN(mins)) return startTime;

  const totalMinutes = hours * 60 + mins + minutesToAdd;
  const endHours = Math.floor(totalMinutes / 60);
  const endMins = totalMinutes % 60;
  return `${String(endHours).padStart(2, "0")}:${String(endMins).padStart(2, "0")}`;
}

export function getAvailableTimeSlots(durationStr: string): { start: string; end: string }[] {
  const durationMatch = durationStr.match(/\d+/);
  const minutes = durationMatch ? parseInt(durationMatch[0], 10) : 55;
  const slots: { start: string; end: string }[] = [];

  const startTimes =
    minutes <= 30
      ? ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "19:30"]
      : minutes >= 80
      ? ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "18:30"]
      : ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

  for (const st of startTimes) {
    slots.push({
      start: st,
      end: calculateEndTime(st, durationStr),
    });
  }

  return slots;
}

interface BookingFormProps {
  initialTreatment?: string;
  initialDuration?: string;
  initialPrice?: string;
  lang: "en" | "fi";
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialTreatment,
  initialDuration,
  lang,
}) => {
  // Form State
  const [selectedTreatmentName, setSelectedTreatmentName] = useState<string>(
    initialTreatment || treatments[0].name
  );
  const [selectedDuration, setSelectedDuration] = useState<string>(
    initialDuration || "55 min"
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  
  // Set default date (if today is Sunday, default to next Monday)
  const initialDateStr = useMemo(() => {
    const now = new Date();
    if (now.getDay() === 0) {
      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);
      return tomorrow.toISOString().split("T")[0];
    }
    return now.toISOString().split("T")[0];
  }, []);

  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [date, setDate] = useState(initialDateStr);
  const [time, setTime] = useState("10:00");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"venue" | "online">("venue");

  // Check if selected date is Sunday
  const isSunday = useMemo(() => {
    if (!date) return false;
    const [y, m, d] = date.split("-").map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 0;
  }, [date]);

  // Submission State
  const [bookingState, setBookingState] = useState<"idle" | "submitting" | "success">("idle");
  const [receipt, setReceipt] = useState<ConfirmedBookingReceipt | null>(null);

  // Sync props if changed externally
  useEffect(() => {
    if (initialTreatment) setSelectedTreatmentName(initialTreatment);
  }, [initialTreatment]);

  useEffect(() => {
    if (initialDuration) setSelectedDuration(initialDuration);
  }, [initialDuration]);

  // Active treatment object
  const currentTreatment = useMemo(() => {
    return treatments.find((t) => t.name === selectedTreatmentName) || treatments[0];
  }, [selectedTreatmentName]);

  // Options for current treatment
  const currentOptions = useMemo(() => {
    return currentTreatment.options && currentTreatment.options.length > 0
      ? currentTreatment.options
      : [{ duration: currentTreatment.duration || "55 min", price: currentTreatment.price || "60€", numericPrice: 60 }];
  }, [currentTreatment]);

  // Keep selected duration in sync when switching treatments
  useEffect(() => {
    const isDurationAvailable = currentOptions.some((opt) => opt.duration === selectedDuration);
    if (!isDurationAvailable && currentOptions.length > 0) {
      setSelectedDuration(currentOptions[0].duration);
    }
  }, [currentOptions, selectedDuration]);

  // Active duration option
  const activeOption = useMemo(() => {
    return currentOptions.find((opt) => opt.duration === selectedDuration) || currentOptions[0];
  }, [currentOptions, selectedDuration]);

  // Available time slots
  const availableSlots = useMemo(() => {
    return getAvailableTimeSlots(activeOption.duration);
  }, [activeOption.duration]);

  // Validate time against available slots
  useEffect(() => {
    const isValid = availableSlots.some((s) => s.start === time);
    if (!isValid && availableSlots.length > 0) {
      setTime(availableSlots[0].start);
    }
  }, [availableSlots, time]);

  // Simple Translations
  const t = {
    en: {
      badge: "Easy Sanctuary Reservations",
      title: "Simple & Fast Booking",
      subtitle: "Reserve your restorative session in 3 easy steps • Mon – Sat 10:00 – 20:00 (Sunday Closed)",
      step1: "1. Select Treatment & Duration",
      treatmentLabel: "Treatment Selection",
      durationLabel: "Duration & Rate",
      step2: "2. Choose Date & Time",
      dateLabel: "Select Date",
      timeLabel: "Select Time Slot (10:00 – 20:00)",
      quickTime: "Available Slots:",
      sundayClosedAlert: "Sunday Closed: Brahakmi is closed on Sundays for sanctuary rest. Please select a date from Monday to Saturday.",
      step3: "3. Guest Details & Payment",
      nameLabel: "Full Name",
      phoneLabel: "Phone Number",
      emailLabel: "Email (for confirmation)",
      notesLabel: "Special Notes / Focus Area (optional)",
      paymentLabel: "Payment Method",
      payAtVenue: "Pay at Sanctuary",
      payAtVenueDesc: "Card or Cash upon arrival",
      payOnline: "Pay Online",
      payOnlineDesc: "Instant MobilePay or Card",
      submitBtn: `Confirm Booking • ${activeOption.price}`,
      submitBtnSunday: "Closed on Sunday • Please Choose Mon–Sat",
      submitting: "Confirming your reservation...",
      successTitle: "Reservation Confirmed!",
      successSub: "We look forward to welcoming you into our tranquil sanctuary.",
      refNumber: "Booking Reference",
      treatment: "Treatment",
      duration: "Duration",
      dateTime: "Date & Time",
      guest: "Guest Name",
      totalPrice: "Total Amount",
      paymentStatus: "Payment",
      payVenueStatus: "Pay at Sanctuary upon arrival",
      payOnlineStatus: "Paid Online",
      printBtn: "Print / Save Receipt",
      bookAnotherBtn: "Book Another Session",
      location: "Sanctuary Location",
      address: "123 Wellness Boulevard, 00100 Helsinki",
      openHours: "Mon – Sat: 10:00 – 20:00 • Sunday: Closed",
    },
    fi: {
      badge: "Helppo Hoitovaraus",
      title: "Helppo & Nopea Ajanvaraus",
      subtitle: "Varaa rentouttava hoitosi 3 vaivattomassa vaiheessa • Ma – La 10.00 – 20.00 (Sunnuntaisin suljettu)",
      step1: "1. Valitse Hoito & Kesto",
      treatmentLabel: "Valitse Hoito",
      durationLabel: "Kesto & Hinta",
      step2: "2. Valitse Päivä & Kellonaika",
      dateLabel: "Valitse Päivämäärä",
      timeLabel: "Valitse Aika (10.00 – 20.00)",
      quickTime: "Vapaat Ajat:",
      sundayClosedAlert: "Sunnuntaisin suljettu: Hoitola on suljettu sunnuntaisin. Ole hyvä ja valitse arkipäivä tai lauantai (Ma–La).",
      step3: "3. Yhteystiedot & Maksutapa",
      nameLabel: "Koko Nimi",
      phoneLabel: "Puhelinnumero",
      emailLabel: "Sähköposti (vahvistusta varten)",
      notesLabel: "Toiveet / Huomiot (valinnainen)",
      paymentLabel: "Maksutapa",
      payAtVenue: "Maksu paikan päällä",
      payAtVenueDesc: "Kortti tai käteinen saavuttaessa",
      payOnline: "Maksa verkossa",
      payOnlineDesc: "Nopea MobilePay tai maksukortti",
      submitBtn: `Vahvista Varaus • ${activeOption.price}`,
      submitBtnSunday: "Suljettu sunnuntaisin • Valitse Ma–La",
      submitting: "Vahvistetaan varausta...",
      successTitle: "Varaus Vahvistettu!",
      successSub: "Lämpimästi tervetuloa nauttimaan rentouttavasta hoidosta Brahakmiin.",
      refNumber: "Varaustunnus",
      treatment: "Hoito",
      duration: "Kesto",
      dateTime: "Päivä & Aika",
      guest: "Asiakas",
      totalPrice: "Kokonaishinta",
      paymentStatus: "Maksutapa",
      payVenueStatus: "Maksetaan saavuttaessa hoitolassa",
      payOnlineStatus: "Maksettu verkossa",
      printBtn: "Tulosta / Tallenna Kuitti",
      bookAnotherBtn: "Varaa Uusi Aika",
      location: "Hoitolan Osoite",
      address: "123 Hyvinvointikatu, 00100 Helsinki",
      openHours: "Ma – La: 10:00 – 20:00 • Su: Suljettu",
    },
  }[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSunday) {
      return;
    }
    setBookingState("submitting");

    setTimeout(() => {
      const generatedRef = `BRK-${Math.floor(10000 + Math.random() * 90000)}`;
      const newReceipt: ConfirmedBookingReceipt = {
        name: fullName.trim() || "Guest",
        phone: phone.trim() || "040 242 5509",
        email: email.trim() || "guest@example.com",
        treatmentName: selectedTreatmentName,
        duration: activeOption.duration,
        price: activeOption.price,
        numericPrice: activeOption.numericPrice,
        date: date || todayStr,
        time: time || "10:00",
        notes: notes.trim(),
        paymentMethod,
        referenceId: generatedRef,
        paymentStatus: paymentMethod === "online" ? "Paid Online" : "Payment at Venue",
        confirmedAt: new Date().toLocaleString(),
      };

      setReceipt(newReceipt);
      setBookingState("success");
    }, 600);
  };

  // SUCCESS CONFIRMATION RECEIPT VIEW
  if (bookingState === "success" && receipt) {
    return (
      <div className="w-full max-w-xl mx-auto py-8 px-4 animate-in fade-in duration-300">
        <div className="bg-mineral-300 rounded-3xl border border-mineral-500 shadow-xl overflow-hidden">
          {/* Header in Sage Leaf (#AFC7C2) with Vanilla Cream text */}
          <div className="bg-mineral-500 text-mineral-300 p-6 sm:p-8 text-center relative">
            <div className="w-16 h-16 bg-mineral-300/20 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
              <CheckCircle2 size={36} className="text-mineral-300" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif tracking-wide mb-1 text-mineral-300">
              {t.successTitle}
            </h2>
            <p className="text-mineral-300/90 text-sm font-light">
              {t.successSub}
            </p>
          </div>

          {/* Details in Vanilla Cream surface with Warm Oat & Espresso accents */}
          <div className="p-6 sm:p-8 space-y-5 bg-mineral-300">
            {/* Reference Badge */}
            <div className="flex items-center justify-between p-4 bg-white/70 rounded-2xl border border-mineral-500">
              <div>
                <span className="text-[11px] text-mineral-900/60 uppercase tracking-widest block font-medium">
                  {t.refNumber}
                </span>
                <span className="font-mono text-lg font-bold text-mineral-500">
                  #{receipt.referenceId}
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-mineral-500/15 text-mineral-500 rounded-full border border-mineral-500/30">
                {receipt.paymentMethod === "online" ? t.payOnlineStatus : t.payVenueStatus}
              </span>
            </div>

            {/* Itemized Info */}
            <div className="space-y-3 text-sm border-t border-b border-mineral-500/70 py-4 text-mineral-900">
              <div className="flex justify-between items-center">
                <span className="text-mineral-900/70">{t.treatment}:</span>
                <span className="font-semibold text-mineral-900">{receipt.treatmentName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-mineral-900/70">{t.duration}:</span>
                <span className="font-semibold text-mineral-500">{receipt.duration}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-mineral-900/70">{t.dateTime}:</span>
                <span className="font-semibold text-mineral-900">
                  {receipt.date} • {receipt.time} – {calculateEndTime(receipt.time, receipt.duration)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-mineral-900/70">{t.guest}:</span>
                <span className="font-medium text-mineral-900">{receipt.name} ({receipt.phone})</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-mineral-500/50">
                <span className="font-semibold text-mineral-900">{t.totalPrice}:</span>
                <span className="text-xl font-bold text-mineral-700 font-serif">{receipt.price}</span>
              </div>
            </div>

            {/* Quick Sanctuary Info */}
            <div className="bg-mineral-500/40 p-4 rounded-xl text-xs text-mineral-900/90 flex items-start gap-3 border border-mineral-500/60">
              <MapPin size={18} className="text-mineral-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-mineral-900 font-semibold">{t.location}</strong>
                <span>{t.address} • {t.openHours}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3.5 px-4 bg-white hover:bg-mineral-500/30 text-mineral-900 border border-mineral-500 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <Download size={15} />
                {t.printBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookingState("idle");
                  setReceipt(null);
                }}
                className="flex-1 py-3.5 px-4 bg-mineral-500 hover:bg-mineral-900 text-mineral-300 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <CalendarCheck size={15} />
                {t.bookAnotherBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SIMPLE 3-STEP BOOKING FORM WITH EARTHY COLOR PALETTE
  return (
    <div className="w-full max-w-3xl mx-auto py-6 px-4">
      {/* Background Wrapper in Vanilla Cream (#DDE6E4) with Warm Oat border */}
      <div className="bg-mineral-300 rounded-3xl border border-mineral-500 shadow-md overflow-hidden p-6 sm:p-10">
        
        {/* Header with Palette Badges */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-mineral-500/60 border border-mineral-500 text-mineral-900 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            <Sparkles size={16} className="text-mineral-700" />
            {t.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-mineral-900 mb-3 tracking-wide uppercase font-bold">
            {t.title}
          </h2>
          <p className="text-mineral-900 font-medium text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* STEP 1: TREATMENT & DURATION */}
          <div className="bg-white/85 rounded-2xl p-6 sm:p-8 border border-mineral-500/80 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-mineral-500/60 pb-4">
              <h3 className="text-sm sm:text-base uppercase tracking-wider font-bold text-mineral-900 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-mineral-900 text-mineral-100 inline-flex items-center justify-center text-xs font-bold">1</span>
                {t.step1}
              </h3>
              <span className="text-xs sm:text-sm font-bold text-mineral-900 bg-mineral-700/15 px-3 py-1 rounded-full border border-mineral-700/30">
                {activeOption.duration} • {activeOption.price}
              </span>
            </div>

            <div>
              <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-2">
                {t.treatmentLabel}
              </label>
              <select
                value={selectedTreatmentName}
                onChange={(e) => {
                  const newName = e.target.value;
                  setSelectedTreatmentName(newName);
                  const treat = treatments.find((t) => t.name === newName);
                  if (treat && treat.options && treat.options.length > 0) {
                    setSelectedDuration(treat.options[0].duration);
                  }
                }}
                className="w-full p-4 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 focus:ring-1 focus:ring-mineral-700 cursor-pointer font-semibold"
              >
                {treatments.map((treatItem) => (
                  <option key={treatItem.name} value={treatItem.name}>
                    {treatItem.name} ({treatItem.duration} • {treatItem.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Option Buttons */}
            <div>
              <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-2">
                {t.durationLabel}
              </label>
              <div
                className={`grid gap-3 ${
                  currentOptions.length === 1
                    ? "grid-cols-1"
                    : currentOptions.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-3"
                }`}
              >
                {currentOptions.map((opt) => {
                  const isSelected = activeOption.duration === opt.duration;
                  return (
                    <button
                      key={`pill-${opt.duration}`}
                      type="button"
                      onClick={() => setSelectedDuration(opt.duration)}
                      className={`p-4 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                        isSelected
                          ? "bg-mineral-900 text-mineral-100 border-mineral-900 shadow-md ring-2 ring-mineral-700"
                          : "bg-mineral-100 hover:bg-mineral-300 text-mineral-900 border-mineral-500"
                      }`}
                    >
                      <span className="font-bold text-base tracking-wide">{opt.duration}</span>
                      <span className={`text-xs sm:text-sm mt-1 font-bold ${isSelected ? "text-mineral-300" : "text-mineral-900 underline decoration-mineral-700"}`}>
                        {opt.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STEP 2: DATE & TIME */}
          <div className="bg-white/85 rounded-2xl p-6 sm:p-8 border border-mineral-500/80 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-mineral-500/60 pb-4">
              <h3 className="text-sm sm:text-base uppercase tracking-wider font-bold text-mineral-900 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-mineral-900 text-mineral-100 inline-flex items-center justify-center text-xs font-bold">2</span>
                {t.step2}
              </h3>
              <span className="text-xs sm:text-sm font-semibold text-mineral-900">
                {time} – {calculateEndTime(time, activeOption.duration)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} className="text-mineral-700" />
                    {t.dateLabel} *
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold text-mineral-900">
                    Mon – Sat
                  </span>
                </label>
                <input
                  required
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full p-4 rounded-xl border text-base font-semibold focus:outline-none ${
                    isSunday
                      ? "border-mineral-700 bg-mineral-700/15 text-mineral-900 ring-2 ring-mineral-700"
                      : "border-mineral-500 bg-mineral-100 text-mineral-900 focus:border-mineral-700"
                  }`}
                />
                {isSunday && (
                  <div className="mt-2.5 p-3 rounded-xl bg-mineral-700/20 border border-mineral-700/40 text-mineral-900 text-sm flex items-start gap-2.5">
                    <span className="text-mineral-700 font-bold text-base leading-none">⚠️</span>
                    <div className="flex-1">
                      <p className="font-bold text-xs sm:text-sm leading-tight text-mineral-900">
                        {t.sundayClosedAlert}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-2 flex items-center gap-2">
                  <Clock size={16} className="text-mineral-700" />
                  {t.timeLabel} *
                </label>
                <select
                  disabled={isSunday}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-4 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {availableSlots.map((slot) => (
                    <option key={slot.start} value={slot.start}>
                      {slot.start} – {slot.end}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Time Selection Pills */}
            <div>
              <span className="text-xs sm:text-sm text-mineral-900 font-bold block mb-2.5">
                {t.quickTime}
              </span>
              <div className="flex flex-wrap gap-2">
                {availableSlots.map((slot) => {
                  const isSelected = time === slot.start;
                  return (
                    <button
                      key={`slot-btn-${slot.start}`}
                      type="button"
                      disabled={isSunday}
                      onClick={() => setTime(slot.start)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                        isSunday
                          ? "bg-mineral-500/30 text-mineral-900/40 border border-mineral-500/40 cursor-not-allowed"
                          : isSelected
                          ? "bg-mineral-900 text-mineral-100 shadow-sm ring-2 ring-mineral-700 cursor-pointer"
                          : "bg-mineral-100 hover:bg-mineral-300 text-mineral-900 border border-mineral-500 cursor-pointer"
                      }`}
                    >
                      {slot.start}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STEP 3: CONTACT & PAYMENT */}
          <div className="bg-white/85 rounded-2xl p-6 sm:p-8 border border-mineral-500/80 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-mineral-500/60 pb-4">
              <h3 className="text-sm sm:text-base uppercase tracking-wider font-bold text-mineral-900 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-mineral-900 text-mineral-100 inline-flex items-center justify-center text-xs font-bold">3</span>
                {t.step3}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-1.5">
                  {t.nameLabel} *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Maria Virtanen"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 font-medium"
                />
              </div>

              <div>
                <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-1.5">
                  {t.phoneLabel} *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. 040 242 5509"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-1.5">
                {t.emailLabel} *
              </label>
              <input
                required
                type="email"
                placeholder="e.g. maria@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 font-medium"
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-1.5">
                {t.notesLabel}
              </label>
              <input
                type="text"
                placeholder="e.g. Focus on neck & upper back..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-mineral-500 bg-mineral-100 text-mineral-900 text-base focus:outline-none focus:border-mineral-700 font-medium"
              />
            </div>

            {/* Payment Method Cards */}
            <div className="pt-2">
              <label className="block text-sm sm:text-base font-bold text-mineral-900 mb-2.5">
                {t.paymentLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("venue")}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3.5 ${
                    paymentMethod === "venue"
                      ? "bg-mineral-100 border-mineral-900 ring-2 ring-mineral-700 shadow-md"
                      : "bg-white hover:bg-mineral-100 border-mineral-500"
                  }`}
                >
                  <Building2 size={24} className={paymentMethod === "venue" ? "text-mineral-900" : "text-mineral-900/50"} />
                  <div>
                    <strong className="block text-mineral-900 font-bold text-base mb-0.5">{t.payAtVenue}</strong>
                    <span className="text-mineral-900/80 text-xs sm:text-sm font-medium">{t.payAtVenueDesc}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("online")}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3.5 ${
                    paymentMethod === "online"
                      ? "bg-mineral-100 border-mineral-900 ring-2 ring-mineral-700 shadow-md"
                      : "bg-white hover:bg-mineral-100 border-mineral-500"
                  }`}
                >
                  <CreditCard size={24} className={paymentMethod === "online" ? "text-mineral-900" : "text-mineral-900/50"} />
                  <div>
                    <strong className="block text-mineral-900 font-bold text-base mb-0.5">{t.payOnline}</strong>
                    <span className="text-mineral-900/80 text-xs sm:text-sm font-medium">{t.payOnlineDesc}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* TOTAL & SUBMIT BUTTON */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-mineral-900 font-bold text-base sm:text-lg">
                {selectedTreatmentName} ({activeOption.duration})
              </span>
              <span className="text-3xl font-bold font-serif text-mineral-900 underline decoration-mineral-700">
                {activeOption.price}
              </span>
            </div>

            <button
              type="submit"
              disabled={bookingState === "submitting" || isSunday}
              className={`w-full py-4 sm:py-5 rounded-2xl font-bold transition-all shadow-xl flex items-center justify-center gap-2.5 uppercase tracking-[0.14em] text-sm sm:text-base border border-mineral-500/30 ${
                isSunday
                  ? "bg-mineral-500/70 text-mineral-900/50 border border-mineral-500 cursor-not-allowed opacity-80"
                  : "bg-mineral-900 hover:bg-mineral-900 text-mineral-100 cursor-pointer active:scale-[0.99] disabled:opacity-75"
              }`}
            >
              {bookingState === "submitting" ? (
                <>
                  <div className="w-5 h-5 border-2 border-mineral-100 border-t-transparent rounded-full animate-spin" />
                  {t.submitting}
                </>
              ) : isSunday ? (
                <>
                  <span>⚠️</span>
                  {t.submitBtnSunday}
                </>
              ) : (
                <>
                  <CalendarCheck size={20} className="text-mineral-100" />
                  {t.submitBtn}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
