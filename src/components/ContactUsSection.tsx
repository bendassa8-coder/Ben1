import React from "react";
import { MapPin, Mail, Phone, Send, Instagram, Globe, ExternalLink } from "lucide-react";

interface ContactUsSectionProps {
  lang: "en" | "fi";
}

export const ContactUsSection: React.FC<ContactUsSectionProps> = ({ lang }) => {
  const t = {
    en: {
      title: "Contact Us",
      subtitle: "Get in touch for inquiries, special requests, or guidance on choosing the right treatment.",
      locationTitle: "Location",
      locationDesc: "Helsinki, Uusimaa Region, Finland",
      addressDesc: "Exact location and studio address will be announced soon.",
      emailTitle: "Email",
      phoneTitle: "Phone",
      instagramTitle: "Instagram",
      googleTitle: "Brahakmi on Google",
      googleDesc: "Find our business profile on Google Search & Maps",
      googleAction: "Brahakmi - Google Search",
      formName: "Your Name",
      formEmail: "Your Email",
      formMessage: "Your Message",
      formSubmit: "Send Message",
    },
    fi: {
      title: "Ota Yhteyttä",
      subtitle: "Ota yhteyttä tiedusteluihin, erityistoiveisiin tai saadaksesi opastusta oikean hoidon valinnassa.",
      locationTitle: "Sijainti",
      locationDesc: "Helsinki, Uusimaa, Suomi",
      addressDesc: "Tarkka sijainti ja studion osoite ilmoitetaan pian.",
      emailTitle: "Sähköposti",
      phoneTitle: "Puhelin",
      instagramTitle: "Instagram",
      googleTitle: "Brahakmi Googlessa",
      googleDesc: "Löydä yritysprofiilimme Google-hausta ja Mapsista",
      googleAction: "Brahakmi - Google-haku",
      formName: "Nimesi",
      formEmail: "Sähköpostisi",
      formMessage: "Viestisi",
      formSubmit: "Lähetä Viesti",
    }
  }[lang];

  return (
    <div className="animate-in fade-in duration-700 w-full relative pt-6 px-4 md:px-12 text-center max-w-5xl mx-auto mb-10">
      <h2 className="text-4xl md:text-5xl font-serif text-mineral-900 mb-5 uppercase tracking-widest drop-shadow-sm font-normal">
        {t.title}
      </h2>
      <p className="text-base sm:text-lg text-mineral-900/85 font-light leading-relaxed max-w-2xl mx-auto mb-12">
        {t.subtitle}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
        {/* Contact Info */}
        <div className="bg-white/80 backdrop-blur-md border border-mineral-500/40 rounded-3xl p-8 shadow-sm h-full flex flex-col justify-center gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-mineral-300/50 text-mineral-700 rounded-full shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-mineral-900 font-serif text-xl sm:text-2xl font-bold mb-1">{t.locationTitle}</h3>
              <p className="text-mineral-900 font-semibold text-base sm:text-lg mb-1">{t.locationDesc}</p>
              <p className="text-mineral-900/80 text-sm sm:text-base italic">{t.addressDesc}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-mineral-300/50 text-mineral-700 rounded-full shrink-0">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-mineral-900 font-serif text-xl sm:text-2xl font-bold mb-1">{t.googleTitle}</h3>
              <p className="text-mineral-900/80 text-sm mb-2">{t.googleDesc}</p>
              <a
                href="https://share.google/brahz4XDI1mtSdqTH"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mineral-900 text-mineral-100 hover:bg-mineral-700 transition-colors text-xs sm:text-sm font-semibold tracking-wider shadow-sm"
              >
                <span>{t.googleAction}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-mineral-300/50 text-mineral-700 rounded-full shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="text-mineral-900 font-serif text-xl sm:text-2xl font-bold mb-1">{t.emailTitle}</h3>
              <a href="mailto:Brhakmi888@gmail.com" className="text-mineral-900 font-semibold text-base sm:text-lg hover:text-mineral-700 transition-colors">
                Brhakmi888@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-mineral-300/50 text-mineral-700 rounded-full shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-mineral-900 font-serif text-xl sm:text-2xl font-bold mb-1">{t.phoneTitle}</h3>
              <a href="tel:0402425509" className="text-mineral-900 font-bold text-lg sm:text-xl hover:text-mineral-700 transition-colors">
                040 242 5509
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3.5 bg-mineral-300/50 text-mineral-700 rounded-full shrink-0">
              <Instagram size={24} />
            </div>
            <div>
              <h3 className="text-mineral-900 font-serif text-xl sm:text-2xl font-bold mb-1">{t.instagramTitle}</h3>
              <a 
                href="https://www.instagram.com/brahakmimassage" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-mineral-900 hover:text-mineral-700 font-bold text-base sm:text-lg transition-colors inline-flex items-center gap-1.5"
              >
                @brahakmimassage
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/80 backdrop-blur-md border border-mineral-500/40 rounded-3xl p-8 shadow-sm">
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold">{t.formName}</label>
              <input 
                type="text" 
                className="w-full bg-mineral-100/50 border border-mineral-500/50 rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-mineral-700 transition-colors font-medium text-mineral-900"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold">{t.formEmail}</label>
              <input 
                type="email" 
                className="w-full bg-mineral-100/50 border border-mineral-500/50 rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-mineral-700 transition-colors font-medium text-mineral-900"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm sm:text-base uppercase tracking-wider text-mineral-900 font-bold">{t.formMessage}</label>
              <textarea 
                rows={4}
                className="w-full bg-mineral-100/50 border border-mineral-500/50 rounded-xl px-4 py-3.5 text-base focus:outline-none focus:border-mineral-700 transition-colors resize-none font-medium text-mineral-900"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="mt-2 inline-flex items-center justify-center gap-2.5 w-full py-4 sm:py-5 bg-mineral-900 text-mineral-100 tracking-[0.14em] uppercase text-sm sm:text-base font-bold hover:bg-mineral-900 transition-all duration-300 rounded-2xl shadow-lg cursor-pointer border border-mineral-500/30"
            >
              <span>{t.formSubmit}</span>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
