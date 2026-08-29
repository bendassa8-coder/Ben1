const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add Globe to lucide-react import
content = content.replace("import { Leaf", "import { Globe, Leaf");

// Add lang state
const stateInsertion = `  const [bookingState, setBookingState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lang, setLang] = useState<'en' | 'da'>('en');

  const t = {
    en: {
      nav: { home: "Home", treatments: "Treatments", oils: "Oils We Use", gallery: "Gallery", philosophy: "Philosophy", book: "Book" },
      hero: { welcome: "Welcome to", title: "Brahakmi Massage & Wellness", bookBtn: "Book an Appointment" },
      teaser: { title: "Our Awesome Gallery", desc: "Step into our sanctuary of relaxation. Every detail is carefully curated to create a peaceful environment where you can unwind, recharge, and find your center.", viewAll: "View Full Gallery" },
      menu: { title: "Our Treatment Menu", desc: "At Brahakmi, every massage is a personalized journey. Browse our full selection below and find the treatment that calls to you.", include: "Every massage includes a complimentary 10-minute head massage.", bookThis: "Book This Treatment" },
      visit: { title: "Visit Brahakmi", desc: "Schedule your session and begin your journey to relaxation.", locTitle: "Location & Hours", locDesc: "We are located in the heart of the city, in a quiet, easily accessible space designed to feel like a retreat from the moment you arrive.", addr: "Address", phone: "Phone", hours: "Hours", bookTitle: "Book an Appointment", formName: "Full Name", formPhone: "Phone Number", formSelect: "Select Treatment", formChoose: "Choose a treatment...", formDate: "Date", formTime: "Time", reqBooking: "Request Booking", reqSending: "Sending Request...", reqRecv: "Request Received", reqRecvDesc: "Thank you for choosing Brahakmi. We've received your booking request and will contact you shortly to confirm your appointment.", bookAnother: "Book Another Session" },
      footer: { title: "Massage & Wellness", rights: "All rights reserved." }
    },
    da: {
      nav: { home: "Hjem", treatments: "Behandlinger", oils: "Vores Olier", gallery: "Galleri", philosophy: "Filosofi", book: "Bestil" },
      hero: { welcome: "Velkommen til", title: "Brahakmi Massage & Wellness", bookBtn: "Bestil Tid" },
      teaser: { title: "Vores Fantastiske Galleri", desc: "Træd ind i vores afslapningsreservat. Hver detalje er nøje udvalgt for at skabe et fredeligt miljø, hvor du kan slappe af, genoplade og finde dit center.", viewAll: "Se Hele Galleriet" },
      menu: { title: "Vores Behandlingsmenu", desc: "Hos Brahakmi er hver massage en personlig rejse. Gennemse vores fulde udvalg nedenfor og find den behandling, der kalder på dig.", include: "Hver massage inkluderer en gratis 10-minutters hovedmassage.", bookThis: "Bestil Denne Behandling" },
      visit: { title: "Besøg Brahakmi", desc: "Planlæg din session og begynd din rejse mod afslapning.", locTitle: "Beliggenhed og Åbningstider", locDesc: "Vi er beliggende i hjertet af byen, i et roligt, let tilgængeligt rum designet til at føles som et tilflugtssted, fra det øjeblik du ankommer.", addr: "Adresse", phone: "Telefon", hours: "Åbningstider", bookTitle: "Bestil en Tid", formName: "Fulde Navn", formPhone: "Telefonnummer", formSelect: "Vælg Behandling", formChoose: "Vælg en behandling...", formDate: "Dato", formTime: "Tid", reqBooking: "Anmod om Bestilling", reqSending: "Sender Anmodning...", reqRecv: "Anmodning Modtaget", reqRecvDesc: "Tak fordi du valgte Brahakmi. Vi har modtaget din bestillingsanmodning og vil kontakte dig kort for at bekræfte din aftale.", bookAnother: "Bestil en Ny Session" },
      footer: { title: "Massage & Wellness", rights: "Alle rettigheder forbeholdes." }
    }
  }[lang];
`;

content = content.replace(/  const \[bookingState, setBookingState\] = useState<'idle' \| 'submitting' \| 'success'>\('idle'\);\n  const \[showScrollTop, setShowScrollTop\] = useState\(false\);/, stateInsertion);

// 1. Hero
content = content.replace('Welcome to', '{t.hero.welcome}');
content = content.replace(/>\s*Book an Appointment\s*<\/motion.button>/, '>{t.hero.bookBtn}</motion.button>');

// 2. Teaser
content = content.replace(/Our Awesome Gallery/g, '{t.teaser.title}');
content = content.replace(/Step into our sanctuary of relaxation. Every detail is carefully curated to create a peaceful environment where you can unwind, recharge, and find your center./g, '{t.teaser.desc}');
content = content.replace(/>\s*View Full Gallery\s*<\/button>/, '>{t.teaser.viewAll}</button>');

// 3. Treatment Menu
content = content.replace(/>Our Treatment Menu</, '>{t.menu.title}<');
content = content.replace(/>\s*At Brahakmi, every massage is a personalized journey. Browse our full selection below and find the treatment that calls to you.\s*</, '>\n          {t.menu.desc}\n        <');
content = content.replace(/>\s*Every massage includes a complimentary 10-minute head massage.\s*<\/div>/, '>\n          {t.menu.include}\n        </div>');
content = content.replace(/>\s*Book This Treatment\s*<\/button>/g, '>{t.menu.bookThis}</button>');

// 4. Booking
content = content.replace(/>Request Received</, '>{t.visit.reqRecv}<');
content = content.replace(/>\s*Thank you for choosing Brahakmi. We've received your booking request and will contact you shortly to confirm your appointment.\s*</, '>\n            {t.visit.reqRecvDesc}\n          <');
content = content.replace(/>\s*Book Another Session\s*<\/button>/, '>\n            {t.visit.bookAnother}\n          </button>');

content = content.replace(/>Visit Brahakmi</, '>{t.visit.title}<');
content = content.replace(/>\s*Schedule your session and begin your journey to relaxation.\s*</, '>\n          {t.visit.desc}\n        <');
content = content.replace(/>Location & Hours</, '>{t.visit.locTitle}<');
content = content.replace(/>\s*We are located in the heart of the city, in a quiet, easily accessible space designed to feel like a retreat from the moment you arrive.\s*</, '>\n              {t.visit.locDesc}\n            <');
content = content.replace(/>Address</, '>{t.visit.addr}<');
content = content.replace(/>123 Wellness Way<br\/>Calm City, ST 12345</, '>123 Wellness Way<br/>Calm City, ST 12345<');
content = content.replace(/>Phone<\/h4>/, '>{t.visit.phone}</h4>');
content = content.replace(/>Hours<\/h4>/, '>{t.visit.hours}</h4>');
content = content.replace(/>Monday – Friday: 9am – 8pm<br\/>Saturday: 10am – 6pm<br\/>Sunday: By Appointment</, '>Monday – Friday: 9am – 8pm<br/>Saturday: 10am – 6pm<br/>Sunday: By Appointment<');

content = content.replace(/>Book an Appointment<\/h3>/, '>{t.visit.bookTitle}</h3>');
content = content.replace(/>Full Name</, '>{t.visit.formName}<');
content = content.replace(/placeholder="Your Name"/, 'placeholder={t.visit.formName}');
content = content.replace(/>Phone Number</, '>{t.visit.formPhone}<');
content = content.replace(/placeholder="Your Phone Number"/, 'placeholder={t.visit.formPhone}');
content = content.replace(/>Select Treatment</, '>{t.visit.formSelect}<');
content = content.replace(/>Choose a treatment...<\/option>/, '>{t.visit.formChoose}</option>');
content = content.replace(/>Date</, '>{t.visit.formDate}<');
content = content.replace(/>Time</, '>{t.visit.formTime}<');

content = content.replace(/>Request Booking</, '>{t.visit.reqBooking}<');
content = content.replace(/Sending Request.../, '{t.visit.reqSending}');

// 5. Desktop Nav
content = content.replace(/>\s*Home\s*<\/button>/, '>\n            {t.nav.home}\n          </button>');
content = content.replace(/>\s*Treatments\s*<\/button>/, '>\n            {t.nav.treatments}\n          </button>');
content = content.replace(/>\s*Oils We Use\s*<\/button>/, '>\n            {t.nav.oils}\n          </button>');
content = content.replace(/>\s*Gallery\s*<\/button>/, '>\n            {t.nav.gallery}\n          </button>');
content = content.replace(/>\s*Philosophy\s*<\/button>/, '>\n            {t.nav.philosophy}\n          </button>');
content = content.replace(/>\s*Book\s*<\/button>/, '>\n            {t.nav.book}\n          </button>');

// 6. Mobile Nav
content = content.replace(/>Home<\/button>/, '>{t.nav.home}</button>');
content = content.replace(/>Treatments<\/button>/, '>{t.nav.treatments}</button>');
content = content.replace(/>Oils We Use<\/button>/, '>{t.nav.oils}</button>');
content = content.replace(/>Gallery<\/button>/, '>{t.nav.gallery}</button>');
content = content.replace(/>Philosophy<\/button>/, '>{t.nav.philosophy}</button>');
content = content.replace(/>Book<\/button>/, '>{t.nav.book}</button>');

// 7. Language Button (Desktop & Mobile)
// Put the language button in the desktop nav
const desktopNavEnd = /<\/nav>/;
content = content.replace(desktopNavEnd, `
          <button 
            onClick={() => setLang(lang === 'en' ? 'da' : 'en')}
            className="flex items-center gap-1 hover:text-[#D49B6F] transition-colors ml-4"
          >
            <Globe size={16} />
            {lang.toUpperCase()}
          </button>
        </nav>`);

// Put the language button in the mobile nav
const mobileNavEnd = /<button className="hover:text-\[#F1D6BF\] transition-colors" onClick=\{\(\) => \{ setActiveCategory\('booking'\); setIsMobileMenuOpen\(false\); \}\}>\{t\.nav\.book\}<\/button>/;
content = content.replace(mobileNavEnd, `<button className="hover:text-[#F1D6BF] transition-colors" onClick={() => { setActiveCategory('booking'); setIsMobileMenuOpen(false); }}>{t.nav.book}</button>
              <button 
                className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-white/20 text-[#F1D6BF] hover:text-white transition-colors w-full"
                onClick={() => setLang(lang === 'en' ? 'da' : 'en')}
              >
                <Globe size={20} />
                {lang === 'en' ? 'Danish' : 'English'}
              </button>`);

// 8. Footer
content = content.replace(/>Massage & Wellness<\/p>/, '>{t.footer.title}</p>');
content = content.replace(/All rights reserved.</, '{t.footer.rights}<');

fs.writeFileSync('src/App.tsx', content);

