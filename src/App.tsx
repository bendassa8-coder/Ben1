/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Globe,
  Leaf,
  Heart,
  Scale,
  HandHeart,
  Clock,
  MapPin,
  Phone,
  CalendarCheck,
  Sparkles,
  Flower,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Sprout,
  Brain,
  CheckCircle2,
  Quote,
  ArrowRight,
  Home,
  User,
  Instagram,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { treatments, philosophy, oils } from "./data";
import { Category } from "./types";
import { TreatmentsMenu } from "./components/TreatmentsMenu";
import { OilsGallery } from "./components/OilsGallery";
import { BookingForm } from "./components/BookingForm";
import { PhilosophySection } from "./components/PhilosophySection";
import { AboutUsSection } from "./components/AboutUsSection";
import { ContactUsSection } from "./components/ContactUsSection";
import { GiftCardsSection } from "./components/GiftCardsSection";
import logoImg from "./assets/images/brahakmi_plum_inside_logo_1786696992592.jpg";
import galleryImg1 from "./assets/images/aroma_massage_1786299438219.jpg";
import galleryImg2 from "./assets/images/hot_stone_massage_1786299465772.jpg";
import galleryImg3 from "./assets/images/new_head_massage_1787373826156.jpg";
import galleryImg4 from "./assets/images/back_massage_1786299451871.jpg";
import galleryImg5 from "./assets/images/thai_foot_reflexology_1787633390270.jpg";
import galleryImg6 from "./assets/images/classic_massage_1786299424678.jpg";
import galleryImg7 from "./assets/images/cozy_massage_room_1787750654966.jpg";
import galleryImgHandsDaisies from "./assets/images/hands_holding_daisies_1787849101894.jpg";
import maldivesBeachImg from "./assets/images/maldives_aerial_beach_1787849289651.jpg";
import bookingBgImg from "./assets/images/spa_room_booking_bg_1786565359072.jpg";
import oilsBgImg from "./assets/images/natural_oils_display_1787673425446.jpg";

import heroLotusBowlImg from "./assets/images/spa_hero_lotus_bowl_1787739983995.jpg";
import pastelBuddhaImg from "./assets/images/pastel_watercolor_buddha_1787745125325.jpg";
import pinkLotusBuddhaImg from "./assets/images/pink_lotus_buddha_1787912871818.jpg";
import heroHotStoneMassageImg from "./assets/images/hot_stone_massage_hero_1787740916606.jpg";
import heroTowelsOilsImg from "./assets/images/spa_hero_towels_oils_1787740041750.jpg";
import heroMoroccanSpaRoomImg from "./assets/images/moroccan_ayurvedic_spa_sanctuary_1787807966151.jpg";
import heroAromaBedImg from "./assets/images/aromatherapy_massage_bed_1787807843036.jpg";
import heroZenLotusImg from "./assets/images/zen_lotus_pond_wide_1787810000000_1787845011079.jpg";
import romanticSpaCandlesImg from "./assets/images/romantic_spa_candles_1787848953813.jpg";
import buddhaAncientWisdomImg from "./assets/images/buddha_ancient_wisdom_1787674056027.jpg";
import abhyangaMassageImg from "./assets/images/abhyanga_massage_1787678404884.jpg";
import zenLotusHeroImg from "./assets/images/zen_lotus_pond_hero_1787809735540.jpg";
import mountainSunriseMeditationImg from "./assets/images/mountain_meditation_sunrise_1787950668571.jpg";
import herbalTeaJarImg from "./assets/images/herbal_tea_jar_1787994962048.jpg";

const backgroundGradients = [
  // --- BLUSH PINK DREAM ---
  {
    color: "#B9958E",
    image: "radial-gradient(at 0% 0%, rgba(255, 255, 255, 0.2) 0px, transparent 60%), radial-gradient(at 100% 0%, rgba(200, 150, 150, 0.2) 0px, transparent 55%), radial-gradient(at 50% 100%, rgba(150, 100, 100, 0.1) 0px, transparent 65%)"
  },
  {
    color: "#D7B7B1",
    image: "radial-gradient(at 100% 0%, rgba(255, 255, 255, 0.4) 0px, transparent 60%), radial-gradient(at 0% 100%, rgba(200, 150, 150, 0.1) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(180, 120, 120, 0.1) 0px, transparent 70%)"
  },
  {
    color: "#EBCDC5",
    image: "radial-gradient(at 0% 0%, rgba(255, 255, 255, 0.5) 0px, transparent 60%), radial-gradient(at 100% 100%, rgba(220, 180, 180, 0.2) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(200, 160, 160, 0.1) 0px, transparent 70%)"
  },
  {
    color: "#F6E9E6",
    image: "radial-gradient(at 100% 100%, rgba(255, 255, 255, 0.6) 0px, transparent 65%), radial-gradient(at 0% 0%, rgba(230, 200, 200, 0.2) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(220, 180, 180, 0.1) 0px, transparent 70%)"
  },
  {
    color: "#C8B5A6",
    image: "radial-gradient(at 0% 100%, rgba(255, 255, 255, 0.3) 0px, transparent 65%), radial-gradient(at 100% 0%, rgba(200, 180, 160, 0.2) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(180, 160, 140, 0.1) 0px, transparent 70%)"
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryDirection, setGalleryDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState<"en" | "fi">("en");
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState<Date>(new Date());
  const [bgThemeIndex, setBgThemeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setBgThemeIndex((prev) => (prev + 1) % backgroundGradients.length);
    }, 10000);
    return () => clearInterval(bgInterval);
  }, []);

  // Booking selection state passed from treatments
  const [bookingPrefill, setBookingPrefill] = useState<{
    treatment?: string;
    duration?: string;
    price?: string;
  }>({
    treatment: treatments[0].name,
    duration: "55 min",
    price: "60€",
  });

  const heroImages = [
    romanticSpaCandlesImg,
    maldivesBeachImg,
    heroZenLotusImg,
    heroTowelsOilsImg,
    heroHotStoneMassageImg,
    heroMoroccanSpaRoomImg,
    heroAromaBedImg,
    heroLotusBowlImg,
    oilsBgImg,
    pinkLotusBuddhaImg
  ];

  const galleryImages = [
    herbalTeaJarImg,
    galleryImgHandsDaisies,
    romanticSpaCandlesImg,
    galleryImg1,
    galleryImg2,
    galleryImg3,
    galleryImg4,
    galleryImg5,
    galleryImg6,
    galleryImg7,
    bookingBgImg,
    oilsBgImg,
    heroLotusBowlImg,
    pinkLotusBuddhaImg,
    heroHotStoneMassageImg,
    heroTowelsOilsImg,
    heroMoroccanSpaRoomImg,
    heroAromaBedImg,
    heroZenLotusImg,
    abhyangaMassageImg,
    mountainSunriseMeditationImg
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : 0
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % galleryImages.length : 0
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, galleryImages.length]);
  useEffect(() => {
    if (activeCategory !== "overview") return;
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [activeCategory, heroImages.length]);

  const navigateToCategory = (category: Category) => {
    setActiveCategory(category);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = {
    en: {
      nav: {
        home: "Home",
        treatments: "Treatments",
        oils: "Benefits of Oils",
        about: "About Us",
        contact: "Contact",
        giftcards: "Gift Cards",
        gallery: "Gallery",
        philosophy: "Philosophy",
        book: "Book",
      },
      hero: {
        welcome: "Welcome to",
        title: "Brahakmi Massage & Wellness",
        bookBtn: "Book an Appointment",
      },
      teaser: {
        title: "Our Awesome Gallery",
        desc: "Step into our sanctuary of relaxation. Every detail is carefully curated to create a peaceful environment where you can unwind, recharge, and find your center.",
        viewAll: "View Full Gallery",
      },
      menu: {
        title: "Our Treatment Menu",
        desc: "At Brahakmi, every massage is a personalized journey. Browse our full selection below and find the treatment that calls to you.",
        include:
          "Every massage includes a complimentary 10-minute head massage.",
        bookThis: "Book This Treatment",
      },
      visit: {
        title: "Visit Brahakmi",
        desc: "Schedule your session and begin your journey to relaxation.",
        locTitle: "Location & Hours",
        locDesc:
          "We are located in the heart of the city, in a quiet, easily accessible space designed to feel like a retreat from the moment you arrive.",
        addr: "Address",
        phone: "Phone",
        hours: "Hours",
        bookTitle: "Book an Appointment",
        formName: "Full Name",
        formPhone: "Phone Number",
        formSelect: "Select Treatment",
        formChoose: "Choose a treatment...",
        formDate: "Date",
        formTime: "Time",
        reqBooking: "Request Booking",
        reqSending: "Sending Request...",
        reqRecv: "Request Received",
        reqRecvDesc:
          "Thank you for choosing Brahakmi. We've received your booking request and will contact you shortly to confirm your appointment.",
        bookAnother: "Book Another Session",
      },
      footer: { title: "Massage & Wellness", rights: "All rights reserved.", downloadPdf: "Download Page as PDF" },
    },
    fi: {
      nav: {
        home: "Koti",
        treatments: "Hoidot",
        oils: "Öljyjen Hyödyt",
        about: "Tietoa Meistä",
        contact: "Yhteystiedot",
        giftcards: "Lahjakortit",
        gallery: "Galleria",
        philosophy: "Filosofia",
        book: "Varaa",
      },
      hero: {
        welcome: "Tervetuloa",
        title: "Brahakmi Hieronta & Hyvinvointi",
        bookBtn: "Varaa aika",
      },
      teaser: {
        title: "Upea Galleriamme",
        desc: "Astu rentoutumisen pyhättöömme. Jokainen yksityiskohta on huolellisesti valittu luomaan rauhallinen ympäristö, jossa voit rentoutua, latautua ja löytää tasapainosi.",
        viewAll: "Katso Koko Galleria",
      },
      menu: {
        title: "Hoitovalikoimamme",
        desc: "Brahakmissa jokainen hieronta on henkilökohtainen matka. Selaa koko valikoimaamme alla ja löydä sinua puhutteleva hoito.",
        include:
          "Jokaiseen hierontaan sisältyy ilmainen 10 minuutin päähieronta.",
        bookThis: "Varaa Tämä Hoito",
      },
      visit: {
        title: "Vieraile Brahakmissa",
        desc: "Varaa aikasi ja aloita matkasi kohti rentoutumista.",
        locTitle: "Sijainti & Aukioloajat",
        locDesc:
          "Sijaitsemme kaupungin sydämessä, rauhallisessa ja helposti saavutettavassa tilassa, joka on suunniteltu tuntumaan pakopaikalta saapumishetkestäsi lähtien.",
        addr: "Osoite",
        phone: "Puhelin",
        hours: "Aukioloajat",
        bookTitle: "Varaa Aika",
        formName: "Koko Nimi",
        formPhone: "Puhelinnumero",
        formSelect: "Valitse Hoito",
        formChoose: "Valitse hoito...",
        formDate: "Päivämäärä",
        formTime: "Aika",
        reqBooking: "Pyydä Varausta",
        reqSending: "Lähetetään Pyyntöä...",
        reqRecv: "Pyyntö Vastaanotettu",
        reqRecvDesc:
          "Kiitos, että valitsit Brahakmin. Olemme vastaanottaneet varauspyyntösi ja otamme sinuun pian yhteyttä vahvistaaksemme aikasi.",
        bookAnother: "Varaa Uusi Aika",
      },
      footer: {
        title: "Hieronta & Hyvinvointi",
        rights: "Kaikki oikeudet pidätetään.",
        downloadPdf: "Lataa Sivu PDF:nä"
      },
    },
  }[lang];

  const paginateGallery = (newDirection: number) => {
    let nextIndex = galleryIndex + newDirection;
    if (nextIndex < 0) nextIndex = galleryImages.length - 1;
    if (nextIndex >= galleryImages.length) nextIndex = 0;
    setGalleryDirection(newDirection);
    setGalleryIndex(nextIndex);
  };

  const renderOverview = () => (
    <div className="animate-in fade-in duration-700">
      {/* HERO SECTION */}
      <div className="relative h-screen min-h-[640px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImages.map((imgSrc, idx) => (
            <div
              key={`hero-bg-layer-${idx}`}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                idx === currentHeroIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={imgSrc}
                alt="Brahakmi Spa Environment"
                className={`w-full h-full object-cover ${imgSrc === pinkLotusBuddhaImg ? "object-[75%_center] md:object-right" : "object-center"}`}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {/* Removed overlay so images look completely natural */}
          <div className="absolute inset-0 bg-transparent z-20 pointer-events-none" />
        </div>

        <div className={`relative z-10 px-6 sm:px-16 w-full max-w-5xl mx-auto pt-24 sm:pt-32 md:pt-36 flex flex-col items-center text-center text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]`}>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`text-base sm:text-lg md:text-xl tracking-[0.22em] font-bold uppercase mb-4 drop-shadow-sm text-center text-white/95 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]`}
          >
            {t.hero.welcome}
          </motion.p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-extrabold tracking-widest mb-6 sm:mb-8 uppercase drop-shadow-2xl leading-tight max-w-5xl flex flex-wrap justify-center gap-x-4 sm:gap-x-5 text-center">
            {["Brahakmi", "Massage", "&", "Wellness"].map((word, i) => (
              <motion.span
                key={`hero-title-word-${word}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + i * 0.15,
                  ease: "easeOut",
                }}
                className="inline-block font-extrabold"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className={`max-w-3xl text-lg sm:text-xl md:text-2xl mb-10 font-normal leading-relaxed drop-shadow text-center mx-auto text-white/95 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]`}
          >
            {lang === "en"
              ? "Discover our selection of therapeutic massages, restorative body rituals, and nourishing botanical oil treatments designed for deep relaxation and muscle recovery."
              : "Tutustu valikoituihin terapeuttisiin hierontoihimme, palauttaviin vartalorituaaleihimme ja hoitaviin kasviöljyhoitoihimme."}
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-2xl mx-auto">
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              onClick={() => navigateToCategory("booking")}
              className={`w-full sm:w-auto sm:flex-1 sm:min-w-[180px] text-center justify-center inline-flex items-center px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.16em] uppercase font-semibold transition-all duration-300 rounded-full cursor-pointer shadow-md active:scale-95 ${
                "bg-white/15 backdrop-blur-md text-white border border-white/40 hover:bg-white/30 hover:border-white/80"
              }`}
            >
              {t.hero.bookBtn}
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              onClick={() => navigateToCategory("treatments")}
              className={`w-full sm:w-auto sm:flex-1 sm:min-w-[180px] text-center justify-center inline-flex items-center px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.16em] uppercase font-semibold transition-all duration-300 rounded-full cursor-pointer shadow-md active:scale-95 ${
                "bg-white/15 backdrop-blur-md text-white border border-white/40 hover:bg-white/30 hover:border-white/80"
              }`}
            >
              {t.nav.treatments}
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              onClick={() => navigateToCategory("giftcards")}
              className={`w-full sm:w-auto sm:flex-1 sm:min-w-[180px] text-center justify-center inline-flex items-center px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.16em] uppercase font-semibold transition-all duration-300 rounded-full cursor-pointer shadow-md active:scale-95 ${
                "bg-white/15 backdrop-blur-md text-white border border-white/40 hover:bg-white/30 hover:border-white/80"
              }`}
            >
              {t.nav.giftcards}
            </motion.button>
          </div>
        </div>

        {/* HERO WALL CAROUSEL INDICATORS */}
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-full border transition-colors duration-500 ${'bg-black/30 border-white/20'} backdrop-blur-md`}>
          {heroImages.map((_, idx) => (
            <button
              key={`hero-dot-${idx}`}
              onClick={() => setCurrentHeroIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                idx === currentHeroIndex
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* TREATMENTS CTA SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="bg-white/85 backdrop-blur-md border border-mineral-500/80 rounded-3xl p-8 sm:p-12 shadow-md flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-mineral-700/15 flex items-center justify-center text-mineral-700 mb-5">
            <Sparkles size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-mineral-900 mb-4 tracking-wide uppercase font-bold">
            {lang === "en" ? "Brahakmi treatments and information" : "Brahakmin hoidot ja tiedot"}
          </h2>
          <p className="text-mineral-900 max-w-2xl mx-auto font-normal text-lg sm:text-xl leading-relaxed mb-8">
            {lang === "en"
              ? "Discover our selection of classic relaxation, sports recovery, ergonomic tension relief, and warm basalt stone rituals."
              : "Tutustu valikoituihin klassisiin rentoutushoitoihin, urheiluhierontaan, niska-hartiaseudun täsmähoitoihin ja lämpimiin kuumakivihoitoihin."}
          </p>
          <button
            onClick={() => navigateToCategory("treatments")}
            className="inline-flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-xs sm:text-sm font-semibold hover:bg-mineral-700 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl cursor-pointer active:scale-95"
          >
            <span>{lang === "en" ? "Explore Full Treatment Menu" : "Avaa Hoitovalikoima"}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* NATURAL OILS & ELIXIRS CTA SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="bg-white/85 backdrop-blur-md border border-mineral-500/80 rounded-3xl p-8 sm:p-12 shadow-md flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-mineral-700/15 flex items-center justify-center text-mineral-700 mb-5">
            <Leaf size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-mineral-900 mb-4 tracking-wide uppercase font-bold">
            {lang === "en" ? "Natural Oils & Elixirs" : "Luonnonöljyt & Eliksiirit"}
          </h2>
          <p className="text-mineral-900 max-w-2xl mx-auto font-normal text-lg sm:text-xl leading-relaxed mb-8">
            {lang === "en"
              ? "Cold-pressed, unrefined botanical oils and therapeutic essential blends tailored to nourish your skin and elevate your ritual."
              : "Kylmäpuristetut, jalostamattomat kasviöljyt ja terapeuttiset eteeriset sekoitukset, jotka ravitsevat ihoa ja syventävät hoitokokemusta."}
          </p>
          <button
            onClick={() => navigateToCategory("oils")}
            className="inline-flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-xs sm:text-sm font-semibold hover:bg-mineral-700 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl cursor-pointer active:scale-95"
          >
            <span>{lang === "en" ? "Explore All Natural Oils" : "Avaa Luonnonöljyt"}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* ABOUT US CTA / LINK SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="bg-white/85 backdrop-blur-md border border-mineral-500/80 rounded-3xl p-8 sm:p-12 shadow-md flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-mineral-700/15 flex items-center justify-center text-mineral-700 mb-5">
            <User size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-mineral-900 mb-6 tracking-wide uppercase font-bold">
            {lang === "en" ? "About Brahakmi Massage & Wellness" : "Tietoa Brahakmi Massage & Wellness"}
          </h2>
          <button
            onClick={() => navigateToCategory("about")}
            className="inline-flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-xs sm:text-sm font-semibold hover:bg-mineral-700 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl cursor-pointer active:scale-95"
          >
            <span>{lang === "en" ? "About Brahakmi Massage & Wellness" : "Tietoa Brahakmi Massage & Wellness"}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* GALLERY TEASER SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center w-full">
        <div className="mb-10">
          <div className="flex justify-center mb-4">
            <Flower className={`transition-colors duration-1000 ${dynamicIcon}`} size={36} strokeWidth={1.5} />
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif mb-4 tracking-wide uppercase font-bold transition-colors duration-1000 ${dynamicTextMain}`}>
            {t.teaser.title}
          </h2>
          <p className={`max-w-2xl mx-auto px-4 font-normal text-lg sm:text-xl leading-relaxed transition-colors duration-1000 ${dynamicTextSub}`}>
            {t.teaser.desc}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {galleryImages.slice(0, 6).map((img, i) => (
            <div
              key={`home-teaser-gallery-img-${i}`}
              onClick={() => setLightboxIndex(i)}
              className="aspect-square w-full overflow-hidden rounded-2xl shadow-md group relative cursor-pointer"
            >
              <img
                src={img}
                alt={`Spa view ${i + 1}`}
                className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${img === pinkLotusBuddhaImg ? "object-[75%_center] md:object-right" : "object-center"}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="p-3 bg-white/80 backdrop-blur-md rounded-full text-mineral-900 shadow-md">
                  <Sparkles size={20} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigateToCategory("gallery")}
          className="px-8 sm:px-10 py-3.5 sm:py-4 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-xs sm:text-sm font-semibold hover:bg-mineral-700 transition-colors duration-300 rounded-full shadow-lg cursor-pointer active:scale-95"
        >
          {t.teaser.viewAll}
        </button>
      </section>

      {/* PHILOSOPHY HIGHLIGHT */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <PhilosophySection
          onBookNow={() => navigateToCategory("booking")}
          lang={lang}
        />
      </section>

      {/* BOOKING SECTION */}
      <section id="booking-section" className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <BookingForm
          initialTreatment={bookingPrefill.treatment}
          initialDuration={bookingPrefill.duration}
          initialPrice={bookingPrefill.price}
          lang={lang}
        />
      </section>
    </div>
  );

  const renderGallery = () => {
    return (
      <div className="animate-in fade-in duration-700 w-full pt-10">
        <div className="mb-16 text-center">
          <div className="flex justify-center mb-4">
            <Flower className={`transition-colors duration-1000 ${dynamicIcon}`} size={28} strokeWidth={1} />
          </div>
          <h2 className={`text-3xl sm:text-4xl font-serif mb-4 tracking-widest uppercase transition-colors duration-1000 ${dynamicTextMain}`}>
            {t.teaser.title}
          </h2>
          <p className={`max-w-2xl mx-auto px-4 font-light text-base sm:text-lg leading-relaxed transition-colors duration-1000 ${dynamicTextSub}`}>
            {t.teaser.desc}
          </p>
        </div>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-0 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <div
                key={`full-gallery-view-item-${i}`}
                onClick={() => setLightboxIndex(i)}
                className="aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg relative group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Gallery view ${i + 1}`}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${img === pinkLotusBuddhaImg ? "object-[75%_center] md:object-right" : "object-center"}`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mineral-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-between p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white font-serif tracking-widest text-sm uppercase">
                      Sanctuary View
                    </p>
                  </div>
                  <span className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                    <Sparkles size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const handleSelectBooking = (
    treatmentName: string,
    duration: string,
    price: string,
    numericPrice: number
  ) => {
    setBookingPrefill((prev) => ({
      ...prev,
      treatment: treatmentName,
      duration: duration,
      price: price,
    }));
    setActiveCategory("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderTreatments = () => (
    <TreatmentsMenu onSelectBooking={handleSelectBooking} lang={lang} />
  );

  const renderOils = () => <OilsGallery lang={lang} />;

  const renderContact = () => <ContactUsSection lang={lang} />;
  const renderGiftCards = () => <GiftCardsSection lang={lang} />;

  const renderBooking = () => (
    <div className="animate-in fade-in duration-500 w-full py-8 sm:py-12 bg-mineral-300/50 min-h-[80vh] flex items-center justify-center">
      <BookingForm
        initialTreatment={bookingPrefill.treatment}
        initialDuration={bookingPrefill.duration}
        initialPrice={bookingPrefill.price}
        lang={lang}
      />
    </div>
  );

  const renderAbout = () => (
    <AboutUsSection
      onBookNow={() => {
        setActiveCategory("booking");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      lang={lang}
    />
  );

  const renderPhilosophy = () => (
    <PhilosophySection
      onBookNow={() => {
        setActiveCategory("booking");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      lang={lang}
    />
  );

  const isDarkBg = false;
  const dynamicTextMain = isDarkBg ? "text-white" : "text-mineral-900";
  const dynamicTextSub = isDarkBg ? "text-white/90" : "text-mineral-900/70";
  const dynamicIcon = isDarkBg ? "text-white/80" : "text-mineral-700";

  return (
    <div
      className={`relative min-h-screen font-sans selection:bg-mineral-500 selection:text-white overflow-x-hidden ${dynamicTextMain}`}
    >
      {/* BACKGROUND LAYERS */}
      {backgroundGradients.map((bg, idx) => (
        <div
          key={`bg-theme-${idx}`}
          className={`fixed inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out -z-10`}
          style={{
            backgroundColor: bg.color,
            backgroundImage: bg.image,
            opacity: bgThemeIndex === idx ? 1 : 0,
          }}
        />
      ))}

      {/* HEADER OVERLAY */}
      <header
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 sm:px-12 transition-all duration-300 print:hidden ${
          isMobileMenuOpen
            ? isDarkBg ? "bg-black/95 text-white py-4 shadow-lg backdrop-blur-xl" : "bg-white/95 text-mineral-900 py-4 shadow-lg backdrop-blur-xl"
            : isScrolled || activeCategory !== "overview"
            ? isDarkBg ? "bg-black/40 backdrop-blur-md text-white shadow-md border-b border-white/10 py-3.5 sm:py-4" : "bg-white/50 backdrop-blur-md text-mineral-900 shadow-md border-b border-mineral-900/10 py-3.5 sm:py-4"
            : "py-5 sm:py-6 text-white drop-shadow-md"
        }`}
      >
        <div
          className="flex items-center gap-3 cursor-pointer z-50"
          onClick={() => navigateToCategory("overview")}
        >
          <img
            src={logoImg}
            alt="Brahakmi Logo"
            className="w-10 h-10 sm:w-11 sm:h-11 object-cover rounded-full border border-current shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="font-serif tracking-widest text-base sm:text-lg uppercase">
            Brahakmi Massage & Wellness
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-5 lg:gap-7 xl:gap-8 text-base lg:text-lg tracking-[0.14em] uppercase font-bold">
          <button
            onClick={() => navigateToCategory("overview")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "overview"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.home}
          </button>
          <button
            onClick={() => navigateToCategory("treatments")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "treatments"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.treatments}
          </button>
          <button
            onClick={() => navigateToCategory("oils")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "oils"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.oils}
          </button>
          <button
            onClick={() => navigateToCategory("about")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "about"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.about}
          </button>
          <button
            onClick={() => navigateToCategory("contact")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "contact"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.contact}
          </button>
          <button
            onClick={() => navigateToCategory("giftcards")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "giftcards"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.giftcards}
          </button>
          <button
            onClick={() => navigateToCategory("booking")}
            className={`pb-1 border-b-2 transition-all cursor-pointer ${
              activeCategory === "booking"
                ? "border-current font-extrabold opacity-100"
                : "border-transparent opacity-90 hover:opacity-100 hover:border-current/60"
            }`}
          >
            {t.nav.book}
          </button>
        </nav>
        {/* RIGHT CONTROLS */}
        <div className="flex items-center gap-5 z-50">
          <button
            onClick={() => setLang(lang === "en" ? "fi" : "en")}
            className="flex items-center gap-2 hover:text-mineral-700 transition-colors font-bold tracking-widest text-sm sm:text-base uppercase cursor-pointer px-3 py-1.5 rounded-lg bg-black/20 md:bg-white/20 backdrop-blur-sm border border-current/20 shadow-sm"
            aria-label="Change Language"
          >
            <Globe size={20} />
            <span>{lang === "en" ? "FI" : "EN"}</span>
          </button>

          {/* MOBILE MENU TOGGLE */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu" className="cursor-pointer">
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}
        {isMobileMenuOpen && (
          <div className={`fixed inset-0 w-full h-screen flex flex-col items-center justify-center gap-8 text-xl tracking-[0.16em] uppercase font-semibold z-40 transition-colors duration-500 ${isDarkBg ? "bg-black/95 text-white backdrop-blur-xl" : "bg-white/95 text-mineral-900 backdrop-blur-xl"}`}>
            <div className="relative z-10 flex flex-col items-center gap-8">
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("overview")}
              >
                {t.nav.home}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("treatments")}
              >
                {t.nav.treatments}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("oils")}
              >
                {t.nav.oils}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("about")}
              >
                {t.nav.about}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("contact")}
              >
                {t.nav.contact}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("giftcards")}
              >
                {t.nav.giftcards}
              </button>
              <button
                className="hover:opacity-70 transition-colors cursor-pointer"
                onClick={() => navigateToCategory("booking")}
              >
                {t.nav.book}
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="w-full">
        {activeCategory === "overview" && renderOverview()}
        {activeCategory !== "overview" && (
          <div
            className={`pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 mx-auto min-h-[75vh] print:pt-4 print:pb-4 print:px-0 print:min-h-0 ${
              activeCategory === "gallery" ? "max-w-none w-full" : "max-w-5xl"
            }`}
          >
            {activeCategory === "treatments" && renderTreatments()}
            {activeCategory === "oils" && renderOils()}
            {activeCategory === "about" && renderAbout()}
            {activeCategory === "contact" && renderContact()}
            {activeCategory === "giftcards" && renderGiftCards()}
            {activeCategory === "gallery" && renderGallery()}
            {activeCategory === "philosophy" && renderPhilosophy()}
            {activeCategory === "booking" && renderBooking()}
          </div>
        )}
      </main>

      <footer className="py-16 bg-white/90 backdrop-blur-md text-mineral-900 text-center border-t border-mineral-300 shadow-lg print:hidden">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Flower size={24} strokeWidth={1.5} className="text-mineral-700" />
          <div className="font-serif tracking-widest text-2xl uppercase text-mineral-900 font-bold">
            Brahakmi
          </div>
        </div>
        <p className="tracking-widest uppercase text-xs sm:text-sm mb-5 text-mineral-800 font-semibold">
          {t.footer.title}
        </p>

        {/* LIVE UPDATING DATE & TIME */}
        <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-md border border-mineral-200 shadow-sm text-mineral-900">
          <div className="flex items-center gap-1.5 text-xs tracking-wider uppercase font-semibold text-mineral-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{lang === "en" ? "Local Time" : "Paikallinen Aika"}</span>
          </div>
          <span className="text-mineral-300 hidden sm:inline">|</span>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-mineral-800">
            <CalendarCheck size={14} className="text-mineral-600" />
            <span className="capitalize">
              {new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-US", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
              }).format(currentDateTime)}
            </span>
          </div>
          <span className="text-mineral-300 hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-mineral-900 font-mono">
            <Clock size={14} className="text-mineral-600 font-sans" />
            <span>
              {new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-US", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: lang === "en",
              }).format(currentDateTime)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <a
            href="https://share.google/brahz4XDI1mtSdqTH"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 border border-mineral-500 text-mineral-900 hover:text-mineral-700 hover:border-mineral-700 transition-all font-bold text-sm tracking-wider shadow-sm group"
          >
            <Globe size={18} className="text-mineral-700 group-hover:scale-110 transition-transform" />
            <span>Brahakmi - Google</span>
            <ExternalLink size={14} className="text-mineral-500" />
          </a>
          <a
            href="https://www.instagram.com/brahakmimassage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 border border-mineral-500 text-mineral-900 hover:text-mineral-700 hover:border-mineral-700 transition-all font-bold text-sm tracking-wider shadow-sm group"
          >
            <Instagram size={18} className="text-pink-600 group-hover:scale-110 transition-transform" />
            <span>@brahakmimassage</span>
          </a>
        </div>
        <p className="text-sm text-mineral-900/80 font-medium">
          © {new Date().getFullYear()} Brahakmi. {t.footer.rights}
        </p>
      </footer>

      {/* FULLSCREEN GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="w-full max-w-6xl flex items-center justify-between z-10 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <Flower className="text-mineral-400" size={24} />
                <span className="font-serif tracking-widest uppercase text-sm sm:text-base">
                  {`Sanctuary View ${lightboxIndex + 1}`}
                </span>
                <span className="text-white/50 text-xs sm:text-sm tracking-wider">
                  ({lightboxIndex + 1} / {galleryImages.length})
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer hover:scale-110 active:scale-95"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image Stage */}
            <div
              className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null
                      ? (prev - 1 + galleryImages.length) % galleryImages.length
                      : 0
                  )
                }
                className="absolute left-2 sm:left-4 z-20 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft size={28} />
              </button>

              <motion.img
                key={`lightbox-img-${lightboxIndex}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={galleryImages[lightboxIndex]}
                alt={`Sanctuary photo ${lightboxIndex + 1}`}
                className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />

              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null ? (prev + 1) % galleryImages.length : 0
                  )
                }
                className="absolute right-2 sm:right-4 z-20 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Thumbnail Navigation Strip */}
            <div
              className="w-full max-w-4xl flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto py-2 z-10 hide-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages.slice(0, 10).map((thumb, idx) => (
                <button
                  key={`lightbox-thumb-${idx}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-12 sm:w-16 h-12 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                    lightboxIndex === idx
                      ? "border-white scale-110 shadow-lg"
                      : "border-white/20 opacity-50 hover:opacity-80"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING SCROLL BUTTONS & HOME BUTTON */}
      <div className="fixed bottom-6 left-6 z-[100] flex flex-col gap-3 pointer-events-none print:hidden">
        <AnimatePresence>
          {activeCategory !== "overview" && (
            <motion.div
              key="floating-home-button-wrapper"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="pointer-events-auto"
            >
              <button
                id="btn-back-to-home"
                onClick={() => {
                  setActiveCategory("overview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-14 h-14 bg-white/90 text-mineral-900 rounded-full flex items-center justify-center backdrop-blur-md border border-mineral-500 hover:text-mineral-700 transition-all shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Back to Home"
              >
                <Home size={28} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {showScrollTop && (
            <motion.div
              key="floating-scroll-top-button-wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="pointer-events-auto"
            >
              <button
                id="btn-scroll-to-top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="w-12 h-12 bg-mineral-700 text-white rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-mineral-500 transition-all shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Scroll to top"
              >
                <ChevronUp size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
