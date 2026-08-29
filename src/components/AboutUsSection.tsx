import React from "react";
import {
  User,
  ShieldCheck,
  Target,
  Sparkles,
  MapPin,
  FileText,
  CalendarCheck,
  Globe,
  Award,
  Heart,
  Clock,
  Briefcase,
  CheckCircle2,
  Leaf,
  Flower,
  Sprout,
  Users,
} from "lucide-react";
import wellnessBannerImg from "../assets/images/brahakmi_wellness_banner_1787682280650.jpg";
import logoImg from "../assets/images/brahakmi_plum_inside_logo_1786696992592.jpg";

interface AboutUsSectionProps {
  onBookNow: () => void;
  lang: "en" | "fi";
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({ onBookNow, lang }) => {
  const t = {
    en: {
      badge: "About Us • Brahakmi Massage & Wellness",
      title: "Brahakmi Massage & Wellness",
      subtitle: "Authentic Holistic Massage & Natural Wellbeing in Helsinki, Finland",
      location: "Helsinki, Finland",
      ownerRole: "Founder & Master Massage Therapist",
      ownerName: "Dilum Asiri Dassanayake",
      ownerBio:
        "Dilum Asiri Dassanayake earned his Professional Diploma in Massage Therapy in Italy in 2010. He honed his craft as a dedicated therapist at the renowned Parco Negombo Thermal Spa in Italy for 3 years, and at Namina Oy Asian Spa in Finland for 3 years. Since founding Brahakmi in 2020, Dilum has united European clinical excellence, authentic Asian bodywork, and Ayurvedic healing wisdom—delivering deeply restorative, highly personalized therapy rooted in over a decade of hands-on expertise.",
      diplomaTitle: "Professional Diploma in Massage Therapy (Italy, 2010)",
      timelineTitle: "Career Milestones & Proven Experience",
      exp1Year: "2010",
      exp1Title: "Professional Diploma in Massage Therapy",
      exp1Place: "Italy",
      exp1Desc: "Comprehensive clinical training in anatomy, therapeutic bodywork, and muscle rehabilitation.",
      exp2Year: "3 Years",
      exp2Title: "Thermal Spa Massage Therapist",
      exp2Place: "Parco Negombo Hydrothermal Spa (Ischia, Italy)",
      exp2Desc: "Specialized in luxury hydrothermal wellness, deep restorative massage, and European relaxation therapies.",
      exp3Year: "3 Years",
      exp3Title: "Asian Spa Massage Therapist",
      exp3Place: "Namina Oy Asian Spa (Helsinki, Finland)",
      exp3Desc: "Practiced authentic traditional Asian therapies, targeted pressure techniques, and bespoke bodywork.",
      exp4Year: "2020 – Present",
      exp4Title: "Founder & Master Therapist",
      exp4Place: "Brahakmi Massage & Wellness (Helsinki)",
      exp4Desc: "Bringing together European, Asian, and Ayurvedic therapeutic mastery to provide personalized holistic healing.",
      execSummaryTitle: "Executive Summary",
      execSummaryDesc:
        "Brahakmi Massage & Wellness provides high-quality massage and wellness services in Helsinki with a dedicated focus on deep relaxation, pain relief, stress management, and customer wellbeing.",
      visionTitle: "Our Vision",
      visionDesc:
        "To become a trusted, premier massage and wellness sanctuary in Helsinki, renowned for authentic traditional treatments, attentive service, and genuine therapeutic excellence.",
      missionTitle: "Our Mission",
      missionDesc:
        "To elevate and improve our customers' physical and mental wellbeing through safe, compassionate, and masterfully delivered professional massage therapy.",
      standardsTitle: "Operations & Quality Standards",
      standard1Title: "Appointment-Based Privacy",
      standard1Desc: "Unrushed, private one-on-one sessions in a quiet sanctuary.",
      standard2Title: "Hygienic Environment",
      standard2Desc: "Impeccably clean treatment rooms, fresh luxury linens, and sanitized equipment.",
      standard3Title: "100% Pure Botanical Oils",
      standard3Desc: "Authentic herbal oils including Brahmi, Sesame, Virgin Coconut, Almond, and natural essential botanicals.",
      standard4Title: "Exemplary Customer Care",
      standard4Desc: "Personalized consultations tailored to your individual muscle tension and posture needs.",
      targetTitle: "Who We Serve",
      targetDesc: "Personalized care designed for your specific lifestyle and body requirements:",
      target1: "Office Workers & Professionals",
      target1Sub: "Relief from computer posture, neck stiffness, and upper back knots",
      target2: "Active Athletes & Fitness Enthusiasts",
      target2Sub: "Targeted deep tissue recovery, trigger-point release, and lactic flush",
      target3: "Adults Seeking Stress Relief",
      target3Sub: "Calming nervous system tension and restoring inner peace",
      target4: "Seniors & Joint Care",
      target4Sub: "Gentle circulation boost, joint lubrication, and mobility support",
      target5: "Tourists & Visitors to Helsinki",
      target5Sub: "An unforgettable authentic wellness experience in Finland",
      welcomeTitle: "Welcome to Brahakmi Treatments",
      welcomeDesc:
        "We warmly invite you to experience the healing touch, peaceful sanctuary, and personalized holistic care at Brahakmi. Whether you seek relief from muscular tension, recovery after sport, or a tranquil space to recharge body and mind, we are here to support your wellbeing.",
      bookCta: "Book Your Appointment",
    },
    fi: {
      badge: "Tietoa Meistä • Brahakmi Massage & Wellness",
      title: "Brahakmi Massage & Wellness",
      subtitle: "Autenttista kokonaisvaltaista hierontaa ja luonnollista hyvinvointia Helsingissä",
      location: "Helsinki, Suomi",
      ownerRole: "Perustaja & Pääterapeutti",
      ownerName: "Dilum Asiri Dassanayake",
      ownerBio:
        "Dilum Asiri Dassanayake suoritti ammatillisen hierojan tutkinnon (Professional Diploma in Massage Therapy) Italiassa vuonna 2010. Hän työskenteli hierojana arvostetussa Parco Negombo -kylpylässä Italiassa 3 vuotta sekä Namina Oy Asian Spassa Suomessa 3 vuotta. Perustettuaan Brahakmin vuonna 2020, Dilum yhdistää eurooppalaisen ammattitaidon, aasialaisen hoitoperinteen ja ayurvedisen viisauden tarjoten syvävaikutteista ja yksilöllistä hoitoa vankalla yli vuosikymmenen asiantuntemuksella.",
      diplomaTitle: "Ammattitutkinto: Professional Diploma in Massage Therapy (Italia 2010)",
      timelineTitle: "Uran Virstanpylväät & Kokemus",
      exp1Year: "2010",
      exp1Title: "Hierojan Ammattitutkinto",
      exp1Place: "Italia",
      exp1Desc: "Kattava lääketieteellis-anatominen koulutus lihashuoltoon ja terapeuttiseen hierontaan.",
      exp2Year: "3 Vuotta",
      exp2Title: "Kylpylähieroja",
      exp2Place: "Parco Negombo Hydrothermal Spa (Ischia, Italia)",
      exp2Desc: "Hydrotermistä kylpylähoitoa, syvärentouttavaa hierontaa ja eurooppalaisia hoitomenetelmiä.",
      exp3Year: "3 Vuotta",
      exp3Title: "Aasialainen Spa-hieroja",
      exp3Place: "Namina Oy Asian Spa (Helsinki, Suomi)",
      exp3Desc: "Autenttisia perinteisiä aasialaisia hierontahoitoja ja täsmällistä lihasjännitysten vapauttamista.",
      exp4Year: "2020 – Nykyhetki",
      exp4Title: "Perustaja & Pääterapeutti",
      exp4Place: "Brahakmi Massage & Wellness (Helsinki)",
      exp4Desc: "Eurooppalaisen, aasialaisen ja ayurvedisen hoitotaidon yhdistäminen kokonaisvaltaiseksi hyvinvoinniksi.",
      execSummaryTitle: "Toiminnan Ydin",
      execSummaryDesc:
        "Brahakmi Massage & Wellness tarjoaa korkealaatuisia hieronta- ja hyvinvointipalveluita Helsingissä keskittyen syvään rentoutumiseen, kivunlievitykseen, stressinhallintaan ja asiakkaan kokonaisvaltaiseen hyvinvointiin.",
      visionTitle: "Visiomme",
      visionDesc:
        "Olla Helsingin luotetuin ja arvostetuin hieronta- ja hyvinvointikeskus, joka tunnetaan ammattitaitoisesta palvelusta ja aidoista, vaikuttavista hoidoista.",
      missionTitle: "Missiomme",
      missionDesc:
        "Parantaa asiakkaidemme fyysistä ja henkistä hyvinvointia turvallisen, ammattitaitoisen ja huolehtivan hierontaterapian avulla.",
      standardsTitle: "Toimintaperiaatteet & Laatustandardit",
      standard1Title: "Ajanvarauspohjainen Rauha",
      standard1Desc: "Yksilöllistä ja rauhallista hoitoa ilman kiirettä omassa rauhassa.",
      standard2Title: "Hygieeninen Hoitoympäristö",
      standard2Desc: "Huippuhygienia, puhtaat pehmeät pyyhkeet ja desinfioidut hoitovälineet.",
      standard3Title: "100 % Puhtaat Kasviöljyt",
      standard3Desc: "Aitoja yrttiöljyjä kuten Brahmi, seesami-, kookos- ja mantelikasviöljyjä.",
      standard4Title: "Erinomainen Asiakaspalvelu",
      standard4Desc: "Yksilöllinen hoitosuunnitelma kunkin asiakkaan lihasjumeille ja toiveille.",
      targetTitle: "Kenelle Palvelumme On Suunnattu",
      targetDesc: "Räätälöityä hoitoa eri elämäntilanteisiin ja kehon tarpeisiin:",
      target1: "Toimistotyöntekijät & Päätetyöläiset",
      target1Sub: "Niska-hartiaseudun jännitysten ja huonon työasennon avaamiseen",
      target2: "Urheilijat & Liikkujat",
      target2Sub: "Lihashuoltoon, palautumiseen ja liikkuvuuden ylläpitoon",
      target3: "Stressistä Palautuvat",
      target3Sub: "Hermoston rauhoittamiseen ja unenlaadun parantamiseen",
      target4: "Seniorit & Nivelkivuista Kärsivät",
      target4Sub: "Verenkierron vilkastuttamiseen ja lempeään nivelhuoltoon",
      target5: "Matkailijat & Helsingin Vieraat",
      target5Sub: "Rentouttavaan ja elvyttävään hemmotteluhetkeen lomalla",
      welcomeTitle: "Lämpimästi Tervetuloa Brahakmin Hoitoihin",
      welcomeDesc:
        "Toivotamme sinut lämpimästi tervetulleeksi kokemaan hoitavan kosketuksen, seesteisen tunnelman ja yksilöllisen kokonaisvaltaisen huolenpidon Brahakmissa. Etsitpä helpotusta lihasjumeihin, palautumista urheilusta tai rauhoittavaa hemmotteluhetkeä keholle ja mielelle, olemme täällä hyvinvointisi tueksi.",
      bookCta: "Varaa Aika",
    },
  }[lang];

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-6xl mx-auto py-8 px-4 sm:px-6">
      {/* Hero Visual Card */}
      <div className="bg-mineral-100 rounded-3xl border border-mineral-500 shadow-xl overflow-hidden mb-10">
        <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden bg-mineral-300">
          <img
            src={wellnessBannerImg}
            alt="Brahakmi Massage & Wellness"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mineral-900/90 via-mineral-900/40 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs uppercase tracking-widest font-semibold w-fit mb-3">
              <Sparkles size={13} className="text-mineral-700" />
              {t.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-wide mb-2">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-mineral-100/90 max-w-2xl font-light">
              {t.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs sm:text-sm text-mineral-100/80 font-medium">
              <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-white/15">
                <MapPin size={14} className="text-mineral-900" />
                {t.location}
              </span>
            </div>
          </div>
        </div>

        {/* Founder & Lead Therapist Spotlight */}
        <div className="p-6 sm:p-10 bg-mineral-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center p-6 bg-mineral-100 rounded-2xl border border-mineral-500 shadow-sm">
              <div className="w-28 h-28 rounded-full border-3 border-mineral-700 p-1 bg-white shadow-md mb-4 overflow-hidden">
                <img
                  src={logoImg}
                  alt="Dilum Asiri Dassanayake - Brahakmi"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs uppercase tracking-widest text-mineral-900 font-bold mb-1">
                {t.ownerRole}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-mineral-900 mb-2">
                {t.ownerName}
              </h2>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-mineral-700 font-bold bg-mineral-700/10 px-3.5 py-1.5 rounded-full border border-mineral-700/30 mb-3">
                <Award size={16} />
                <span>10+ Years International Experience</span>
              </div>
              <p className="text-sm text-mineral-900/80 leading-relaxed font-medium">
                Sri Lanka • Italy • France • Finland
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-serif text-mineral-900 font-bold">
                Meet Your Therapist
              </h3>
              <p className="text-mineral-900 font-normal text-base sm:text-lg leading-relaxed">
                {t.ownerBio}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
                  <Award className="text-mineral-900 shrink-0 mt-0.5" size={18} />
                  <div>
                    <strong className="block text-xs font-bold text-mineral-900">{t.exp1Title} ({t.exp1Year})</strong>
                    <span className="text-[11px] text-mineral-900/75">{t.exp1Place} • {t.exp1Desc}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
                  <Briefcase className="text-mineral-700 shrink-0 mt-0.5" size={18} />
                  <div>
                    <strong className="block text-xs font-bold text-mineral-900">{t.exp2Title} ({t.exp2Year})</strong>
                    <span className="text-[11px] text-mineral-900/75">{t.exp2Place}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
                  <Globe className="text-mineral-900 shrink-0 mt-0.5" size={18} />
                  <div>
                    <strong className="block text-xs font-bold text-mineral-900">{t.exp3Title} ({t.exp3Year})</strong>
                    <span className="text-[11px] text-mineral-900/75">{t.exp3Place}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
                  <Sparkles className="text-mineral-700 shrink-0 mt-0.5" size={18} />
                  <div>
                    <strong className="block text-xs font-bold text-mineral-900">{t.exp4Title} ({t.exp4Year})</strong>
                    <span className="text-[11px] text-mineral-900/75">{t.exp4Place}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision, Mission & Executive Summary Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-mineral-100 p-6 sm:p-8 rounded-3xl border border-mineral-500 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-mineral-900/15 text-mineral-900 flex items-center justify-center mb-4">
              <Target size={24} />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-mineral-900 mb-2">
              {t.visionTitle}
            </h3>
            <p className="text-xs sm:text-sm text-mineral-900/80 leading-relaxed">
              {t.visionDesc}
            </p>
          </div>
        </div>

        <div className="bg-mineral-100 p-6 sm:p-8 rounded-3xl border border-mineral-500 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-mineral-700/15 text-mineral-700 flex items-center justify-center mb-4">
              <Heart size={24} />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-mineral-900 mb-2">
              {t.missionTitle}
            </h3>
            <p className="text-xs sm:text-sm text-mineral-900/80 leading-relaxed">
              {t.missionDesc}
            </p>
          </div>
        </div>

        <div className="bg-mineral-100 p-6 sm:p-8 rounded-3xl border border-mineral-500 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-mineral-900/10 text-mineral-900 flex items-center justify-center mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-mineral-900 mb-2">
              {t.execSummaryTitle}
            </h3>
            <p className="text-xs sm:text-sm text-mineral-900/80 leading-relaxed">
              {t.execSummaryDesc}
            </p>
          </div>
        </div>
      </div>

      {/* Operations & Standards of Quality */}
      <div className="bg-mineral-100 p-6 sm:p-10 rounded-3xl border border-mineral-500 shadow-md mb-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-widest text-mineral-900 font-bold block mb-1">
            Excellence in Practice
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-mineral-900">
            {t.standardsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-mineral-100 rounded-2xl border border-mineral-500/80">
            <Clock className="text-mineral-900 mb-3" size={22} />
            <h4 className="font-bold text-sm text-mineral-900 mb-1">{t.standard1Title}</h4>
            <p className="text-xs text-mineral-900/75 leading-relaxed">{t.standard1Desc}</p>
          </div>

          <div className="p-5 bg-mineral-100 rounded-2xl border border-mineral-500/80">
            <ShieldCheck className="text-mineral-700 mb-3" size={22} />
            <h4 className="font-bold text-sm text-mineral-900 mb-1">{t.standard2Title}</h4>
            <p className="text-xs text-mineral-900/75 leading-relaxed">{t.standard2Desc}</p>
          </div>

          <div className="p-5 bg-mineral-100 rounded-2xl border border-mineral-500/80">
            <Leaf className="text-mineral-900 mb-3" size={22} />
            <h4 className="font-bold text-sm text-mineral-900 mb-1">{t.standard3Title}</h4>
            <p className="text-xs text-mineral-900/75 leading-relaxed">{t.standard3Desc}</p>
          </div>

          <div className="p-5 bg-mineral-100 rounded-2xl border border-mineral-500/80">
            <Heart className="text-mineral-700 mb-3" size={22} />
            <h4 className="font-bold text-sm text-mineral-900 mb-1">{t.standard4Title}</h4>
            <p className="text-xs text-mineral-900/75 leading-relaxed">{t.standard4Desc}</p>
          </div>
        </div>
      </div>

      {/* Target Customers / Who We Help */}
      <div className="bg-mineral-100 p-6 sm:p-10 rounded-3xl border border-mineral-500 shadow-md mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-4 border-b border-mineral-500">
          <div>
            <div className="flex items-center gap-2 text-mineral-900 text-xs font-bold uppercase tracking-widest mb-1">
              <Users size={16} />
              <span>Tailored Care</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-mineral-900">
              {t.targetTitle}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-mineral-900/70 max-w-md mt-2 sm:mt-0 font-light">
            {t.targetDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
            <CheckCircle2 className="text-mineral-900 shrink-0 mt-0.5" size={18} />
            <div>
              <strong className="block text-xs font-bold text-mineral-900">{t.target1}</strong>
              <span className="text-[11px] text-mineral-900/75">{t.target1Sub}</span>
            </div>
          </div>

          <div className="p-4 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
            <CheckCircle2 className="text-mineral-700 shrink-0 mt-0.5" size={18} />
            <div>
              <strong className="block text-xs font-bold text-mineral-900">{t.target2}</strong>
              <span className="text-[11px] text-mineral-900/75">{t.target2Sub}</span>
            </div>
          </div>

          <div className="p-4 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
            <CheckCircle2 className="text-mineral-900 shrink-0 mt-0.5" size={18} />
            <div>
              <strong className="block text-xs font-bold text-mineral-900">{t.target3}</strong>
              <span className="text-[11px] text-mineral-900/75">{t.target3Sub}</span>
            </div>
          </div>

          <div className="p-4 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3">
            <CheckCircle2 className="text-mineral-700 shrink-0 mt-0.5" size={18} />
            <div>
              <strong className="block text-xs font-bold text-mineral-900">{t.target4}</strong>
              <span className="text-[11px] text-mineral-900/75">{t.target4Sub}</span>
            </div>
          </div>

          <div className="p-4 bg-mineral-100 rounded-xl border border-mineral-500/80 flex items-start gap-3 sm:col-span-2 lg:col-span-2">
            <CheckCircle2 className="text-mineral-900 shrink-0 mt-0.5" size={18} />
            <div>
              <strong className="block text-xs font-bold text-mineral-900">{t.target5}</strong>
              <span className="text-[11px] text-mineral-900/75">{t.target5Sub}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome to Brahakmi Treatments CTA */}
      <div className="bg-mineral-900 text-mineral-100 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl border border-mineral-700/40">
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="w-14 h-14 rounded-full bg-mineral-100/10 border border-white/20 flex items-center justify-center mx-auto mb-2 text-[#D4AF37]">
            <Sparkles size={28} />
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-mineral-100 tracking-wide">
            {t.welcomeTitle}
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-mineral-100/90 leading-relaxed font-normal">
            {t.welcomeDesc}
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-mineral-700 hover:bg-mineral-500 text-white font-bold text-sm sm:text-base uppercase tracking-widest rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer active:scale-95 border border-white/20"
            >
              <CalendarCheck size={20} />
              <span>{t.bookCta}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
