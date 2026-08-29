import React, { useState } from "react";
import { Sparkles, Clock, CalendarCheck, HeartHandshake, Flame, Feather, Activity } from "lucide-react";
import { treatments } from "../data";
import { Treatment } from "../types";

interface TreatmentsMenuProps {
  onSelectBooking: (treatmentName: string, duration: string, price: string, numericPrice: number) => void;
  lang: "en" | "fi";
}

export const TreatmentsMenu: React.FC<TreatmentsMenuProps> = ({ onSelectBooking, lang }) => {
  const [selectedDurations, setSelectedDurations] = useState<{ [treatmentName: string]: string }>({});

  const t = {
    en: {
      title: "Our Treatment Menu",
      subtitle: "Complete Guide to Our Massage Offerings & Rituals",
      introMain: "At Brahakmi, every treatment is an immersive restorative experience crafted to alleviate chronic muscular tension, restore physical balance, and nurture deep mental tranquility.",
      introDetails: "Our menu encompasses four distinct healing dimensions: gentle full-body treatments and calming aromatherapy for full-body relaxation, focused ergonomic relief for neck, shoulder, and cranial strain, dynamic sports and bamboo therapies for deep athletic recovery, and heated basalt stones with botanical exfoliating oil treatments for restorative whole-body renewal.",
      pillars: [
        {
          title: "Full-Body Relaxation",
          desc: "Classic relaxing strokes, soothing effleurage & aromatic plant oils.",
          icon: Feather,
        },
        {
          title: "Targeted Postural Relief",
          desc: "Ergonomic neck, back, desk tension release & foot reflexology.",
          icon: HeartHandshake,
        },
        {
          title: "Deep Recovery & Flow",
          desc: "Athletic recovery, warm bamboo rolling & jade Gua Sha detox.",
          icon: Activity,
        },
        {
          title: "Thermal & Body Polish Rituals",
          desc: "Heated volcanic basalt stones, steamed herbal compresses & natural exfoliating oil massages.",
          icon: Flame,
        },
      ],
      include: "Every session includes a complimentary 10-minute scalp & cranial tension release.",
      selectDuration: "Select Duration & Booking Option:",
      bookSelected: "Book This Session",
      bookNow: "Book",
      popular: "Popular",
    },
    fi: {
      title: "Hoitovalikoimamme",
      subtitle: "Kattava opas hierontahoitoihimme ja rituaaleihimme",
      introMain: "Brahakmissa jokainen hoito on kokonaisvaltainen ja rauhoittava elämys, joka laukaisee kroonisia lihasjumeja, palauttaa kehon luonnollisen tasapainon ja tuo syvän mielenrauhan.",
      introDetails: "Valikoimamme jakautuu neljään hoitokokonaisuuteen: rentouttavaan ruotsalaiseen klassiseen ja aromahierontaan, niska-hartiaseudun ja päähieronnan täsmähoitoihin, urheiluhierontaan ja bambu-syvähoitoihin sekä kuumakivien ja luonnollisten vartalokuorintojen lämpörituaaleihin.",
      pillars: [
        {
          title: "Kokovartalon Rentoutus",
          desc: "Klassinen hieronta, hellivät otteet & puhtaat kasviöljyt.",
          icon: Feather,
        },
        {
          title: "Täsmähoito & Ryhti",
          desc: "Niska-, hartia- ja pääkivun laukaisu sekä jalkarefleksologia.",
          icon: HeartHandshake,
        },
        {
          title: "Syvä Lihashuolto",
          desc: "Urheiluhieronta, lämmin bamburullaus & jade Gua Sha -aineenvaihdunta.",
          icon: Activity,
        },
        {
          title: "Lämpö- & Kuorintahoidot",
          desc: "Lämpimät basalttikivet, höyryävät yrttinyytit & luonnolliset kuorintaöljyhoidot.",
          icon: Flame,
        },
      ],
      include: "Jokaiseen hoitoon sisältyy ilmainen 10 minuutin päähieronta.",
      selectDuration: "Valitse kesto & varausvaihtoehto:",
      bookSelected: "Varaa Tämä Hoito",
      bookNow: "Varaa",
      popular: "Suosittu",
    },
  }[lang];

  const getActiveOption = (treatment: Treatment) => {
    const chosenDuration = selectedDurations[treatment.name] || treatment.options[0]?.duration;
    return treatment.options.find((opt) => opt.duration === chosenDuration) || treatment.options[0];
  };

  return (
    <div className="relative animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-3xl overflow-hidden shadow-2xl border border-mineral-500 p-6 sm:p-10 md:p-12 bg-gradient-to-b from-mineral-100 via-mineral-300 to-mineral-100 my-2">
      {/* Ambient background glow accents based on the palette */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-mineral-900/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-mineral-700/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 w-[30rem] h-[30rem] bg-mineral-500/35 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="mb-10 text-center">
          <div className="inline-block mb-3 px-5 py-1.5 rounded-full bg-mineral-500/40 border border-mineral-500 text-mineral-900 text-xs uppercase tracking-widest font-semibold">
            {t.subtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-mineral-900 mb-4 tracking-wide font-bold">
            {t.title}
          </h2>
          <p className="text-mineral-900/90 max-w-3xl mx-auto font-normal text-base sm:text-lg leading-relaxed mb-3">
            {t.introMain}
          </p>
          <p className="text-mineral-900/75 max-w-3xl mx-auto font-normal text-xs sm:text-sm leading-relaxed mb-6">
            {t.introDetails}
          </p>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
            {t.pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={`menu-pillar-${idx}-${pillar.title.replace(/\s+/g, "_")}`}
                  className="bg-mineral-100 border border-mineral-500 p-4 rounded-2xl flex flex-col justify-between shadow-sm hover:border-mineral-700 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-mineral-900/20 flex items-center justify-center text-mineral-900">
                      <IconComp size={16} />
                    </div>
                    <h4 className="text-mineral-900 font-bold text-xs sm:text-sm tracking-wide font-serif">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-mineral-900/80 text-xs font-normal leading-snug">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {treatments.map((treatment, idx) => {
            const activeOption = getActiveOption(treatment);

            return (
              <div
                key={`treatment-item-${idx}-${treatment.name.replace(/\s+/g, "_")}`}
                className="border border-mineral-500 bg-mineral-100 hover:border-mineral-700 transition-all duration-300 rounded-3xl overflow-hidden shadow-md hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  {/* Treatment Image Banner */}
                  {treatment.image && (
                    <div className="w-full h-52 overflow-hidden border-b border-mineral-500 relative bg-mineral-300">
                      <img
                        src={treatment.image}
                        alt={treatment.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-mineral-900/85 backdrop-blur-xs text-mineral-100 px-3 py-1 rounded-full text-xs font-bold border border-white/20 shadow-sm">
                        {treatment.price}
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    {/* Header */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-serif text-mineral-900 font-bold">
                        {treatment.name}
                      </h3>
                      <p className="text-mineral-900 text-sm sm:text-base mt-1.5 tracking-wider font-bold">
                        {treatment.duration} • <span className="text-mineral-900 underline decoration-mineral-700 decoration-2">{treatment.price}</span>
                      </p>
                    </div>

                    {/* Short Description */}
                    <p className="text-mineral-900 font-medium text-base sm:text-lg mt-3.5 leading-relaxed">
                      {treatment.shortDesc}
                    </p>

                    {/* Full Detailed Description */}
                    <div className="mt-4 p-4 rounded-2xl bg-mineral-100 border border-mineral-500/80 text-mineral-900 font-normal text-sm sm:text-base leading-relaxed">
                      {treatment.description}
                    </div>

                    {/* Duration Booking Options */}
                    <div className="mt-6 pt-4 border-t border-mineral-500">
                      <p className="text-xs sm:text-sm uppercase tracking-wider text-mineral-900 mb-3 font-bold">
                        {treatment.options.length > 1 ? t.selectDuration : "Session Duration & Pricing:"}
                      </p>
                      <div
                        className={
                          treatment.options.length === 1
                            ? "grid grid-cols-1 gap-3"
                            : "grid grid-cols-2 gap-3"
                        }
                      >
                        {treatment.options.map((opt, optIdx) => {
                          const isSelected = activeOption.duration === opt.duration;
                          return (
                            <button
                              key={`treatment-opt-btn-${treatment.name.replace(/\s+/g, "_")}-${optIdx}-${opt.duration.replace(/\s+/g, "_")}`}
                              type="button"
                              onClick={() => {
                                setSelectedDurations((prev) => ({
                                  ...prev,
                                  [treatment.name]: opt.duration,
                                }));
                              }}
                              className={`px-4 py-3 rounded-xl text-left border transition-all flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? "bg-mineral-900 text-mineral-100 border-mineral-900 shadow-md ring-2 ring-mineral-700"
                                  : "bg-mineral-100 hover:bg-mineral-300 text-mineral-900 border-mineral-500"
                              }`}
                            >
                              <span className="font-bold text-sm sm:text-base flex items-center gap-2">
                                <Clock size={16} className={isSelected ? "text-mineral-700" : "text-mineral-900"} />
                                {opt.duration}
                              </span>
                              <span className={`text-xs sm:text-sm font-bold px-2.5 py-1 rounded-md ${isSelected ? "bg-white/20 text-white" : "bg-mineral-500/40 text-mineral-900"}`}>
                                {opt.price}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Book CTA with chosen duration at bottom of card */}
                <div className="p-6 sm:p-7 pt-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectBooking(
                        treatment.name,
                        activeOption.duration,
                        activeOption.price,
                        activeOption.numericPrice
                      );
                    }}
                    className="w-full py-4 sm:py-5 px-4 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-sm sm:text-base font-bold rounded-2xl hover:bg-mineral-900 active:scale-[0.99] transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2.5 border border-mineral-500/30 cursor-pointer"
                  >
                    <CalendarCheck size={18} />
                    {t.bookNow} {treatment.name} ({activeOption.duration} — {activeOption.price})
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
