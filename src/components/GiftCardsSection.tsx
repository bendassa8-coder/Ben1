import React, { useState, useRef } from "react";
import { Gift, CreditCard, Check, Sparkles, Printer, Download, Eye, Heart, Palette } from "lucide-react";
import bgImg from "../assets/images/gift_cards_lotus_sunset_1787717195813.jpg";
import aromaThemeImg from "../assets/images/giftcard_aroma_gold_1787920491586.jpg";
import roseThemeImg from "../assets/images/giftcard_rose_candle_1787920508496.jpg";
import moroccanThemeImg from "../assets/images/giftcard_moroccan_spa_1787920530135.jpg";
import zenThemeImg from "../assets/images/giftcard_zen_suite_1787920548232.jpg";
import { treatments } from "../data";

interface GiftCardsSectionProps {
  lang: "en" | "fi";
}

export interface GiftCardTheme {
  id: "aroma" | "rose" | "moroccan" | "zen";
  nameEn: string;
  nameFi: string;
  taglineEn: string;
  taglineFi: string;
  image: string;
  accentColor: string;
  plaqueStyle: "gold" | "parchment" | "amber";
}

const CARD_THEMES: GiftCardTheme[] = [
  {
    id: "aroma",
    nameEn: "Aromatherapy & Oils",
    nameFi: "Aromaterapia & Öljyt",
    taglineEn: "A GIFT OF RELAXATION, WELLNESS & RENEWAL",
    taglineFi: "LAHJAKSI RENTOUTUMISTA, HYVINVOINTIA JA UUDISTUMISTA",
    image: aromaThemeImg,
    accentColor: "#D4AF37",
    plaqueStyle: "gold",
  },
  {
    id: "rose",
    nameEn: "Rose Petals & Candlelight",
    nameFi: "Ruusunlehdet & Kynttilät",
    taglineEn: "A GIFT OF RELAXATION AND RENEWAL",
    taglineFi: "LAHJAKSI RENTOUTUSTA JA VIRKISTYSTÄ",
    image: roseThemeImg,
    accentColor: "#E6A880",
    plaqueStyle: "parchment",
  },
  {
    id: "moroccan",
    nameEn: "Royal Spa Sanctuary",
    nameFi: "Kuninkaallinen Spa-Keidas",
    taglineEn: "A GIFT OF PEACE, BALANCE & WELLNESS",
    taglineFi: "LAHJAKSI RAUHAA, TASAPAINOA JA HYVINVOINTIA",
    image: moroccanThemeImg,
    accentColor: "#C99757",
    plaqueStyle: "gold",
  },
  {
    id: "zen",
    nameEn: "Zen Treatment Suite",
    nameFi: "Zen Hoitohuone",
    taglineEn: "BECAUSE YOU DESERVE WELLNESS",
    taglineFi: "KOSKA ANSAITSET HYVINVOINTIA",
    image: zenThemeImg,
    accentColor: "#C5A059",
    plaqueStyle: "amber",
  },
];

export const GiftCardsSection: React.FC<GiftCardsSectionProps> = ({ lang }) => {
  const [selectedThemeId, setSelectedThemeId] = useState<GiftCardTheme["id"]>("aroma");
  const [amount, setAmount] = useState<number>(treatments[0]?.options[0]?.numericPrice || 60);
  const [selectedTreatment, setSelectedTreatment] = useState<string>(treatments[0]?.name || "");
  const [recipientName, setRecipientName] = useState<string>("");
  const [recipientEmail, setRecipientEmail] = useState<string>("");
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [personalMessage, setPersonalMessage] = useState<string>("");
  const [step, setStep] = useState<1 | 2>(1);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "mobilepay">("card");
  const [voucherCode, setVoucherCode] = useState<string>("BMW-888-2026");

  const cardRef = useRef<HTMLDivElement>(null);

  const activeTheme = CARD_THEMES.find((t) => t.id === selectedThemeId) || CARD_THEMES[0];

  const t = {
    en: {
      title: "Luxury Gift Cards",
      subtitle: "Give the unforgettable experience of total relaxation, harmony, and renewal.",
      selectTheme: "1. Choose Your Card Design",
      selectTreatment: "2. Select Treatment & Value",
      personalize: "3. Personalize Your Gift",
      paymentMethodTitle: "4. Payment Method",
      recipientDetails: "Recipient Details",
      senderDetails: "Sender Details",
      recipientName: "Recipient Name (Printed on Card)",
      recipientEmail: "Recipient Email",
      yourName: "Your Name (Printed on Card)",
      yourEmail: "Your Email",
      message: "Personal Dedication Note (Optional)",
      payNow: "Complete & Purchase Gift Card",
      successTitle: "Gift Card Created Successfully!",
      successDesc: "Your luxury Brahakmi gift card has been issued and sent. You can also print or save a copy below.",
      printCard: "Print / Save as PDF",
      buyAnother: "Create Another Gift Card",
      previewTitle: "Live Gift Card Preview",
      validityNotice: "* Valid 6 months from issue date on all treatments.",
      voucherNumber: "Voucher Code",
      issuedDate: "Issued Date",
      features: [
        "Instant delivery with printable high-resolution voucher",
        "Valid for 6 full months on all spa treatments",
        "Redeemable online or directly at Brahakmi Spa",
        "Personalized recipient & sender calligraphy",
      ],
      paymentDetails: "Card Payment Details",
      cardNumber: "Card Number",
      cardExpiry: "Expiry (MM/YY)",
      cardCvc: "CVC",
      cardName: "Cardholder Name",
    },
    fi: {
      title: "Ylelliset Lahjakortit",
      subtitle: "Anna unohtumaton lahja täydellistä rentoutumista, harmoniaa ja hyvinvointia.",
      selectTheme: "1. Valitse Kortin Teema",
      selectTreatment: "2. Valitse Hoito & Arvo",
      personalize: "3. Personoi Lahjakortti",
      paymentMethodTitle: "4. Maksutapa",
      recipientDetails: "Vastaanottajan Tiedot",
      senderDetails: "Ostajan Tiedot",
      recipientName: "Vastaanottajan Nimi (Tulostuu korttiin)",
      recipientEmail: "Vastaanottajan Sähköposti",
      yourName: "Sinun Nimesi (Tulostuu korttiin)",
      yourEmail: "Sinun Sähköpostisi",
      message: "Henkilökohtainen Viesti (Valinnainen)",
      payNow: "Viimeistele & Osta Lahjakortti",
      successTitle: "Lahjakortti Luotu Onnistuneesti!",
      successDesc: "Ylellinen Brahakmi-lahjakorttisi on myönnetty ja toimitettu. Voit tulostaa tai tallentaa kopion alta.",
      printCard: "Tulosta / Tallenna PDF",
      buyAnother: "Luo Toinen Lahjakortti",
      previewTitle: "Kortin Esikatselu",
      validityNotice: "* Voimassa 6 kuukautta myöntämispäivästä kaikkiin hoitoihin.",
      voucherNumber: "Koodi",
      issuedDate: "Myöntämispäivä",
      features: [
        "Välitön toimitus tulostettavalla huippulaadulla",
        "Voimassa 6 kuukautta kaikkiin hoitoihin",
        "Käytettävissä verkossa tai suoraan toimipisteessämme",
        "Personoitu vastaanottajan ja lähettäjän nimellä",
      ],
      paymentDetails: "Korttimaksun Tiedot",
      cardNumber: "Kortin Numero",
      cardExpiry: "Voimassaolo (KK/VV)",
      cardCvc: "CVC",
      cardName: "Kortinhaltijan Nimi",
    },
  }[lang];

  const handlePrint = () => {
    window.print();
  };

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `BMW-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`;
    setVoucherCode(randomCode);
    setStep(2);
  };

  return (
    <>
      {/* Background Image */}
      <div className="fixed inset-0 w-full h-screen z-[-1] pointer-events-none">
        <img src={bgImg} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-mineral-100/70 backdrop-blur-sm" />
      </div>

      {step === 2 ? (
        /* SUCCESS & PRINT VIEW */
        <div className="w-full relative pt-6 px-4 md:px-12 text-center max-w-4xl mx-auto mb-16 animate-in fade-in duration-500">
          <div className="bg-white/95 backdrop-blur-lg border border-mineral-500/60 rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-5 border-2 border-emerald-300 shadow-sm">
              <Check size={32} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif text-mineral-900 mb-3 tracking-widest uppercase">
              {t.successTitle}
            </h2>
            <p className="text-mineral-900/80 max-w-lg mx-auto font-light text-sm sm:text-base leading-relaxed mb-8">
              {t.successDesc}
            </p>

            {/* THE COMPLETED GIFT CARD TO PRINT */}
            <div className="w-full max-w-2xl mb-8 shadow-2xl rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50" ref={cardRef}>
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full text-left overflow-hidden select-none bg-black">
                {/* Card Background Image */}
                <img
                  src={activeTheme.image}
                  alt="Brahakmi Luxury Gift Card"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Subtle vignette & metallic shine overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />
                <div className="absolute inset-2 sm:inset-3 border border-[#D4AF37]/40 rounded-xl pointer-events-none" />

                {/* Card Content Overlay */}
                <div className="relative z-10 h-full p-4 sm:p-7 flex flex-col justify-between">
                  {/* Top Header: Brand & Tagline */}
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-[#D4AF37] text-lg sm:text-2xl font-serif tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium">
                          BRAHAKMI
                        </span>
                      </div>
                      <span className="text-[#E6C687] tracking-[0.25em] text-[8px] sm:text-[10px] uppercase font-light drop-shadow">
                        MASSAGE & WELLNESS
                      </span>
                    </div>

                    <div className="bg-black/60 backdrop-blur-sm border border-[#D4AF37]/60 rounded-full px-3 py-1 text-right">
                      <span className="text-[#F0D59E] font-serif font-bold text-xs sm:text-sm tracking-wider">
                        €{amount}
                      </span>
                    </div>
                  </div>

                  {/* Center: GIFT CARD Title */}
                  <div className="my-auto py-1">
                    <h3 className="text-2xl sm:text-4xl md:text-5xl font-serif text-[#F4E3B2] tracking-[0.18em] uppercase drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] font-normal">
                      GIFT CARD
                    </h3>
                    <p className="text-[#E0C99A] tracking-[0.22em] uppercase text-[7.5px] sm:text-[10px] font-medium mt-1 drop-shadow">
                      {lang === "fi" ? activeTheme.taglineFi : activeTheme.taglineEn}
                    </p>
                    <div className="w-24 sm:w-36 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent mt-2" />
                  </div>

                  {/* Bottom Area: Plaque with To/From & Details */}
                  <div className="flex flex-col sm:flex-row items-end justify-between gap-2 sm:gap-4">
                    {/* Golden Plaque */}
                    <div className="w-full sm:w-[65%] bg-gradient-to-r from-[#C5A059]/90 to-[#B38F46]/90 backdrop-blur-md rounded-lg p-2.5 sm:p-3.5 border border-[#FFE29E]/60 shadow-lg text-[#2A1D0B]">
                      <div className="grid grid-cols-1 gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
                        <div className="flex items-baseline gap-2 border-b border-[#2A1D0B]/20 pb-1">
                          <span className="font-bold tracking-widest text-[9px] sm:text-[10px] uppercase opacity-75 font-serif min-w-[42px]">
                            TO:
                          </span>
                          <span className="font-semibold text-[11px] sm:text-sm truncate">
                            {recipientName || (lang === "fi" ? "Vastaanottaja" : "Recipient Name")}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2 border-b border-[#2A1D0B]/20 pb-1">
                          <span className="font-bold tracking-widest text-[9px] sm:text-[10px] uppercase opacity-75 font-serif min-w-[42px]">
                            FROM:
                          </span>
                          <span className="font-semibold text-[11px] sm:text-sm truncate">
                            {senderName || (lang === "fi" ? "Lahjan antaja" : "Sender Name")}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between text-[8px] sm:text-[9.5px] pt-0.5 opacity-90 font-medium">
                          <span className="truncate max-w-[140px] sm:max-w-[200px]">
                            {selectedTreatment}
                          </span>
                          <span className="font-mono tracking-wider font-bold">
                            {voucherCode}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Validity & Date note */}
                    <div className="text-right text-[7px] sm:text-[8.5px] text-[#E0D0B0] drop-shadow-md font-light hidden sm:block">
                      <p>{t.validityNotice}</p>
                      <p className="opacity-80">
                        {t.issuedDate}: {new Date().toLocaleDateString(lang === "fi" ? "fi-FI" : "en-GB")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 bg-mineral-800 text-white rounded-xl font-bold tracking-widest text-xs uppercase hover:bg-mineral-700 transition-all shadow-md cursor-pointer"
              >
                <Printer size={18} />
                <span>{t.printCard}</span>
              </button>

              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 bg-mineral-200 text-mineral-900 rounded-xl font-bold tracking-widest text-xs uppercase hover:bg-mineral-300 transition-all cursor-pointer"
              >
                {t.buyAnother}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* MAIN GIFT CARD BUILDER VIEW */
        <div className="w-full relative pt-6 px-4 md:px-8 max-w-6xl mx-auto mb-16 animate-in fade-in duration-700">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3.5 bg-white/70 backdrop-blur-md rounded-full mb-4 shadow-sm border border-white">
              <Gift className="text-mineral-900 w-8 h-8" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-mineral-900 mb-3 uppercase tracking-wide font-bold">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-mineral-900 font-medium leading-relaxed max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          {/* 1. CARD DESIGN SELECTOR BAR */}
          <div className="bg-white/85 backdrop-blur-md border border-mineral-500/50 rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
            <div className="flex items-center justify-between gap-3 mb-5 border-b border-mineral-500/30 pb-3">
              <div className="flex items-center gap-2.5 text-mineral-900 font-serif text-xl tracking-wider">
                <Palette size={22} className="text-[#C5A059]" />
                <span className="font-bold">{t.selectTheme}</span>
              </div>
              <span className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                {CARD_THEMES.length} {lang === "fi" ? "Ylellistä Teemaa" : "Luxury Themes"}
              </span>
            </div>

            {/* 4 Theme Thumbnails Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {CARD_THEMES.map((theme) => {
                const isSelected = selectedThemeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedThemeId(theme.id)}
                    className={`group relative rounded-2xl overflow-hidden border-2 transition-all duration-300 text-left flex flex-col cursor-pointer ${
                      isSelected
                        ? "border-[#D4AF37] ring-4 ring-[#D4AF37]/30 shadow-lg scale-[1.02]"
                        : "border-mineral-400/40 hover:border-[#D4AF37]/70 hover:shadow-md opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img
                        src={theme.image}
                        alt={theme.nameEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#D4AF37] text-white flex items-center justify-center shadow-md">
                          <Check size={14} strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div className="p-3.5 bg-white flex flex-col justify-between flex-grow">
                      <span className="font-serif text-sm sm:text-base font-bold text-mineral-900 truncate">
                        {lang === "fi" ? theme.nameFi : theme.nameEn}
                      </span>
                      <span className="text-xs text-mineral-900 font-medium truncate mt-0.5">
                        {lang === "fi" ? theme.taglineFi : theme.taglineEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN 2-COLUMN LAYOUT: PREVIEW & CUSTOMIZER */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT: LIVE CARD PREVIEW */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-mineral-900 flex items-center gap-2">
                  <Eye size={16} className="text-[#C5A059]" />
                  {t.previewTitle}
                </span>
                <span className="text-xs text-mineral-900 font-semibold bg-white/80 px-3 py-1 rounded-full border border-mineral-500/40 shadow-sm">
                  {lang === "fi" ? "Päivittyy automaattisesti" : "Live Real-Time"}
                </span>
              </div>

              {/* CARD PREVIEW CONTAINER */}
              <div className="w-full shadow-2xl rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50 relative transition-all duration-300">
                <div className="relative aspect-[16/10] w-full text-left overflow-hidden select-none bg-black">
                  {/* Background Image */}
                  <img
                    src={activeTheme.image}
                    alt="Card Preview"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Gradient & Borders */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40 pointer-events-none" />
                  <div className="absolute inset-2 sm:inset-3 border border-[#D4AF37]/40 rounded-xl pointer-events-none" />

                  {/* Card Content Overlay */}
                  <div className="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-between">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col">
                        <span className="text-[#F4E3B2] text-sm sm:text-lg font-serif tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium">
                          BRAHAKMI
                        </span>
                        <span className="text-[#E6C687] tracking-[0.22em] text-[7px] sm:text-[8.5px] uppercase font-light drop-shadow">
                          MASSAGE & WELLNESS
                        </span>
                      </div>

                      <div className="bg-black/60 backdrop-blur-sm border border-[#D4AF37]/70 rounded-full px-2.5 py-0.5 text-right shadow-sm">
                        <span className="text-[#F0D59E] font-serif font-bold text-xs sm:text-sm tracking-wider">
                          €{amount}
                        </span>
                      </div>
                    </div>

                    {/* Center: Title & Tagline */}
                    <div className="my-auto py-1">
                      <h3 className="text-xl sm:text-3xl font-serif text-[#F4E3B2] tracking-[0.18em] uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] font-normal">
                        GIFT CARD
                      </h3>
                      <p className="text-[#E0C99A] tracking-[0.2em] uppercase text-[7px] sm:text-[8px] font-medium mt-0.5 drop-shadow line-clamp-1">
                        {lang === "fi" ? activeTheme.taglineFi : activeTheme.taglineEn}
                      </p>
                      <div className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent mt-1.5" />
                    </div>

                    {/* Bottom: Golden Plaque */}
                    <div className="flex flex-col gap-1">
                      <div className="w-full bg-gradient-to-r from-[#C5A059]/95 to-[#B38F46]/95 backdrop-blur-md rounded-lg p-2 sm:p-2.5 border border-[#FFE29E]/60 shadow-md text-[#2A1D0B]">
                        <div className="grid grid-cols-1 gap-1 text-[9px] sm:text-[10.5px]">
                          <div className="flex items-baseline gap-1.5 border-b border-[#2A1D0B]/20 pb-0.5">
                            <span className="font-bold tracking-widest text-[8px] sm:text-[9px] uppercase opacity-75 font-serif min-w-[36px]">
                              TO:
                            </span>
                            <span className="font-semibold truncate">
                              {recipientName || (lang === "fi" ? "Vastaanottajan Nimi" : "Recipient Name")}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-1.5 border-b border-[#2A1D0B]/20 pb-0.5">
                            <span className="font-bold tracking-widest text-[8px] sm:text-[9px] uppercase opacity-75 font-serif min-w-[36px]">
                              FROM:
                            </span>
                            <span className="font-semibold truncate">
                              {senderName || (lang === "fi" ? "Sinun Nimesi" : "Your Name")}
                            </span>
                          </div>
                          <div className="flex items-baseline justify-between text-[7.5px] sm:text-[8.5px] pt-0.5 opacity-90 font-medium">
                            <span className="truncate max-w-[150px]">
                              {selectedTreatment}
                            </span>
                            <span className="font-mono font-bold tracking-wider">
                              BMW-888-2026
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FEATURES LIST */}
              <div className="bg-white/85 backdrop-blur-md border border-mineral-500/40 rounded-2xl p-6 shadow-sm">
                <ul className="flex flex-col gap-3">
                  {t.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-mineral-900 font-medium">
                      <div className="mt-0.5 p-1 bg-[#D4AF37]/20 rounded-full text-[#8C6B1B] flex-shrink-0">
                        <Check size={13} strokeWidth={3} />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT: CUSTOMIZATION FORM */}
            <div className="lg:col-span-7 bg-white/90 backdrop-blur-md border border-mineral-500/50 rounded-3xl p-6 sm:p-9 shadow-sm">
              <form onSubmit={handlePurchase} className="flex flex-col gap-8">
                
                {/* 2. TREATMENT & AMOUNT SELECTION */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold border-b border-mineral-500/30 pb-2.5 flex items-center gap-2">
                    <Sparkles size={16} className="text-[#C5A059]" />
                    {t.selectTreatment}
                  </h4>

                  {/* Treatment Select */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold">
                      {lang === "fi" ? "Valitse Haluttu Hoito" : "Select Treatment"}
                    </label>
                    <select
                      value={selectedTreatment}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedTreatment(val);
                        const matched = treatments.find((tr) => tr.name === val);
                        if (matched && matched.options && matched.options.length > 0) {
                          setAmount(matched.options[0].numericPrice);
                        }
                      }}
                      className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3.5 text-base text-mineral-900 focus:outline-none focus:border-mineral-700 transition-colors font-semibold cursor-pointer"
                    >
                      {treatments.map((tr) => (
                        <option key={tr.name} value={tr.name}>
                          {tr.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preset Values / Durations */}
                  <div className="flex flex-wrap gap-3">
                    {(treatments.find((tr) => tr.name === selectedTreatment)?.options || []).map((opt) => {
                      const isOptSelected = amount === opt.numericPrice;
                      return (
                        <button
                          key={`${opt.duration}-${opt.numericPrice}`}
                          type="button"
                          onClick={() => setAmount(opt.numericPrice)}
                          className={`px-5 py-3 rounded-xl border transition-all cursor-pointer font-bold flex items-center gap-3 text-sm sm:text-base ${
                            isOptSelected
                              ? "bg-mineral-900 text-mineral-100 border-mineral-900 shadow-md ring-2 ring-mineral-700"
                              : "bg-white text-mineral-900 border-mineral-500 hover:border-mineral-700 hover:bg-mineral-100"
                          }`}
                        >
                          <span>{opt.duration}</span>
                          <span className="font-bold border-l border-current/20 pl-2.5">€{opt.numericPrice}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. PERSONALIZE (RECIPIENT & SENDER) */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold border-b border-mineral-500/30 pb-2.5 flex items-center gap-2">
                    <Heart size={16} className="text-[#C5A059]" />
                    {t.personalize}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Recipient */}
                    <div className="flex flex-col gap-3.5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                          {t.recipientName}
                        </label>
                        <input
                          required
                          type="text"
                          placeholder={lang === "fi" ? "Esim. Anna Virtanen" : "e.g. Sarah Jenkins"}
                          value={recipientName}
                          onChange={(e) => setRecipientName(e.target.value)}
                          className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                          {t.recipientEmail}
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="recipient@example.com"
                          value={recipientEmail}
                          onChange={(e) => setRecipientEmail(e.target.value)}
                          className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                        />
                      </div>
                    </div>

                    {/* Sender */}
                    <div className="flex flex-col gap-3.5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                          {t.yourName}
                        </label>
                        <input
                          required
                          type="text"
                          placeholder={lang === "fi" ? "Esim. Matti Meikäläinen" : "e.g. Michael"}
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                          {t.yourEmail}
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="your.email@example.com"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Optional Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                      {t.message}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={lang === "fi" ? "Toivotan sinulle ihanaa hemmotteluhetkeä..." : "Wishing you deep peace and rejuvenation..."}
                      value={personalMessage}
                      onChange={(e) => setPersonalMessage(e.target.value)}
                      className="w-full bg-mineral-100 border border-mineral-500 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900 resize-none"
                    />
                  </div>
                </div>

                {/* 4. PAYMENT METHOD */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold border-b border-mineral-500/30 pb-2.5">
                    {t.paymentMethodTitle}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3.5 ${
                        paymentMethod === "card"
                          ? "bg-mineral-100 border-mineral-900 ring-2 ring-mineral-700 shadow-md"
                          : "bg-white hover:bg-mineral-100 border-mineral-500"
                      }`}
                    >
                      <CreditCard size={24} className={paymentMethod === "card" ? "text-mineral-900" : "text-mineral-600"} />
                      <div>
                        <strong className="block text-mineral-900 font-bold text-sm sm:text-base">
                          {lang === "en" ? "Credit / Debit Card" : "Pankki- tai Luottokortti"}
                        </strong>
                        <span className="text-mineral-900/75 text-xs font-medium">
                          {lang === "en" ? "Visa, Mastercard, Amex" : "Visa, Mastercard, Amex"}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("mobilepay")}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3.5 ${
                        paymentMethod === "mobilepay"
                          ? "bg-mineral-100 border-mineral-900 ring-2 ring-mineral-700 shadow-md"
                          : "bg-white hover:bg-mineral-100 border-mineral-500"
                      }`}
                    >
                      <div className="w-6 h-6 flex items-center justify-center rounded-lg bg-[#5c55f5] text-white font-bold text-xs">
                        M
                      </div>
                      <div>
                        <strong className="block text-mineral-900 font-bold text-sm sm:text-base">MobilePay</strong>
                        <span className="text-mineral-900/75 text-xs font-medium">
                          {lang === "en" ? "Fast mobile payment" : "Nopea mobiilimaksu"}
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Card Form */}
                  {paymentMethod === "card" && (
                    <div className="flex flex-col gap-4 bg-mineral-100 p-5 rounded-2xl border border-mineral-500 animate-in fade-in duration-300">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                          {t.cardNumber}
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="4532 •••• •••• 8888"
                          maxLength={19}
                          className="w-full bg-white border border-mineral-500 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                            {t.cardExpiry}
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="08/28"
                            maxLength={5}
                            className="w-full bg-white border border-mineral-500 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 font-bold">
                            {t.cardCvc}
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="888"
                            maxLength={4}
                            className="w-full bg-white border border-mineral-500 rounded-xl px-4 py-3 text-sm sm:text-base focus:outline-none focus:border-mineral-700 font-medium text-mineral-900"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* PURCHASE BUTTON */}
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-3 w-full py-4.5 sm:py-5 bg-mineral-900 text-[#F4E3B2] tracking-[0.16em] uppercase text-sm sm:text-base font-bold hover:bg-black transition-all duration-300 rounded-2xl shadow-xl cursor-pointer border border-[#D4AF37]/50 group"
                >
                  <Sparkles size={18} className="text-[#D4AF37] group-hover:scale-125 transition-transform" />
                  <span>{t.payNow} — €{amount}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
