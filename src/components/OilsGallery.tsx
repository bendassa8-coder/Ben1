import React from "react";
import { Leaf, Sparkles, Heart, Droplets } from "lucide-react";
import { oils } from "../data";
import { OilItem } from "../types";

interface OilsGalleryProps {
  lang: "en" | "fi";
}

export const OilsGallery: React.FC<OilsGalleryProps> = ({ lang }) => {
  const t = {
    en: {
      title: "Our Natural Oils & Benefits",
      desc: "We use 100% pure, natural, and organic oils carefully selected to deeply nourish your skin, calm the nervous system, and restore inner equilibrium. Pure botanical wisdom for every treatment.",
      natural: "100% Natural",
      organicOils: "Organic Oils",
      safeSkin: "Safe for All Skin",
      scent: "Scent Profile",
      benefits: "Therapeutic Benefits",
    },
    fi: {
      title: "Luonnolliset Öljymme & Hyödyt",
      desc: "Käytämme 100 % puhtaita, luonnollisia ja luomulaatuisia öljyjä, jotka on huolellisesti valittu ravitsemaan ihoasi, rauhoittamaan hermostoa ja palauttamaan sisäisen tasapainosi.",
      natural: "100% Luonnollinen",
      organicOils: "Luomuöljyt",
      safeSkin: "Sopii Kaikille Ihoille",
      scent: "Tuoksuprofiili",
      benefits: "Terapeuttiset Hyödyt",
    },
  }[lang];

  return (
    <div className="animate-in fade-in duration-700 w-full relative">
      <div className="relative z-10 pt-6 px-4 md:px-12 text-center max-w-4xl mx-auto mb-10">
        <h3 className="font-serif text-3xl sm:text-4xl text-mineral-900 tracking-[0.1em] drop-shadow-md font-medium text-center leading-tight mb-8">
          {t.title}
        </h3>

        <div className="inline-flex items-center justify-center p-3.5 bg-mineral-300/60 backdrop-blur-sm rounded-full mb-6 shadow-sm border border-mineral-900/20">
          <Leaf className="text-mineral-900 w-8 h-8" />
        </div>
        
        <p className="text-base sm:text-lg text-mineral-900/85 font-light leading-relaxed max-w-2xl mx-auto mb-8">
          {t.desc}
        </p>

        {/* Botanical Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
          <div className="flex items-center gap-2 text-mineral-900 text-xs sm:text-sm tracking-widest uppercase font-semibold bg-white/90 px-5 py-2.5 rounded-full border border-mineral-500 shadow-sm">
            <Leaf size={16} className="text-mineral-900" /> {t.natural}
          </div>
          <div className="flex items-center gap-2 text-mineral-900 text-xs sm:text-sm tracking-widest uppercase font-semibold bg-white/90 px-5 py-2.5 rounded-full border border-mineral-500 shadow-sm">
            <Sparkles size={16} className="text-mineral-700" /> {t.organicOils}
          </div>
          <div className="flex items-center gap-2 text-mineral-900 text-xs sm:text-sm tracking-widest uppercase font-semibold bg-white/90 px-5 py-2.5 rounded-full border border-mineral-500 shadow-sm">
            <Heart size={16} className="text-mineral-700" /> {t.safeSkin}
          </div>
        </div>
      </div>

      {/* Colorful Oils Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 relative z-10">
        {oils.map((oil: OilItem, idx: number) => (
          <div
            key={`oil-gallery-card-${oil.name}-${idx}`}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-mineral-500/40 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1"
          >
            <div>
              {/* Colorful Image Header */}
              <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                <img
                  src={oil.image}
                  alt={oil.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                {/* Botanical Tag Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-md text-mineral-900 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/60 shadow-md flex items-center gap-2">
                    <Droplets size={14} className="text-mineral-700" />
                    {oil.tag}
                  </span>
                </div>

                {/* Oil Name Overlay */}
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-wide drop-shadow-lg text-white">
                    {oil.name}
                  </h3>
                  {oil.subtitle && (
                    <p className="text-sm text-mineral-100 italic mt-0.5 drop-shadow">
                      {oil.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7">
                {/* Scent Profile Pill */}
                <div className="flex items-center gap-2 mb-4 text-xs sm:text-sm text-mineral-900 font-medium">
                  <span className="bg-mineral-100 border border-mineral-500 px-4 py-1.5 rounded-full text-mineral-900 font-bold flex items-center gap-2">
                    <Sparkles size={15} className="text-mineral-700" />
                    {oil.scentNote}
                  </span>
                </div>

                <p className="text-mineral-900/90 leading-relaxed font-normal text-base sm:text-lg">
                  {oil.benefits}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
