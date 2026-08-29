import React from "react";
import { Leaf, Flower, Sprout, Heart, CheckCircle2, Quote } from "lucide-react";
import buddhaImg from "../assets/images/buddha_ancient_wisdom_1787674056027.jpg";

interface PhilosophySectionProps {
  onBookNow: () => void;
  lang: "en" | "fi";
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ onBookNow, lang }) => {
  return (
    <div className="animate-in fade-in duration-700 w-full relative bg-gradient-to-b from-mineral-100 via-mineral-300 to-mineral-100 rounded-3xl border border-mineral-500 shadow-2xl overflow-hidden my-2">
      {/* Ambient background glow accents based on the palette */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-mineral-900/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-mineral-700/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-1/4 w-[32rem] h-[32rem] bg-mineral-500/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 pt-8 pb-8">
        {/* Topic at the Top */}
        <div className="text-center pt-4 pb-8 px-6 flex flex-col items-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center p-3.5 bg-mineral-900/15 backdrop-blur-sm rounded-full mb-4 shadow-sm border border-mineral-900/25">
            <Sprout className="text-mineral-900 w-7 h-7" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-mineral-900 tracking-wide uppercase mb-3 font-semibold">
            Ancient Wisdom. Natural Healing.
          </h2>
          <div className="inline-block bg-mineral-100 border border-mineral-500 px-7 py-2.5 rounded-full shadow-sm">
            <p className="text-mineral-900 font-medium tracking-wide text-xs sm:text-sm">
              Rooted in Tradition. Focused on Wellness.
            </p>
          </div>
        </div>

        {/* Buddha Sanctuary Visual Banner */}
        <div className="px-6 sm:px-12 mb-12">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-mineral-500 min-h-[380px] sm:min-h-[460px] md:min-h-[540px] flex items-center justify-center">
            <img
              src={buddhaImg}
              alt="Ancient Wisdom & Natural Healing Meditation Sanctuary"
              className="absolute inset-0 w-full h-full object-cover object-center scale-100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="px-6 sm:px-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* Philosophy of Brahakmi */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-mineral-900 flex items-center justify-center text-mineral-100 shadow-md mt-1">
                  <Leaf size={28} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-mineral-900 mb-3 uppercase tracking-wider font-bold">
                    Philosophy of Brahakmi
                  </h3>
                  <p className="text-mineral-900/90 leading-relaxed mb-4 text-base sm:text-lg font-normal">
                    In ancient times, it is believed that Lord Brahma created
                    the universe, symbolizing creation, wisdom, and the
                    beginning of life.
                  </p>
                  <p className="text-mineral-900/90 leading-relaxed text-base sm:text-lg font-normal">
                    Brahakmi is inspired by Lord Brahma and the sacred Brahmi
                    plant. Our philosophy is to nurture the body, mind, and
                    spirit through traditional Marma therapy, helping restore
                    harmony, relaxation, and natural well-being.
                  </p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-mineral-500" />

              {/* Meaning of Brahakmi */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-mineral-700 flex items-center justify-center text-mineral-100 shadow-md mt-1">
                  <Flower size={28} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-mineral-900 mb-3 uppercase tracking-wider font-bold">
                    Meaning of Brahakmi
                  </h3>
                  <p className="text-mineral-900/90 leading-relaxed mb-3 text-base sm:text-lg font-normal">
                    The name Brahakmi is inspired by Brahma, the creator, and it
                    means:
                  </p>
                  <div className="bg-mineral-100 border-l-4 border-mineral-700 p-5 rounded-r-2xl my-3 shadow-sm border-y border-r border-mineral-500/50">
                    <p className="text-2xl font-serif text-mineral-700 font-bold tracking-wide mb-1">
                      "Brahman elämä"{" "}
                      <span className="text-lg font-normal text-mineral-900">(Brahman voima)</span>
                    </p>
                    <p className="text-mineral-900 font-medium text-base sm:text-lg">
                      The life of Brahma, the life force of creation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] w-full bg-mineral-500" />

              {/* Brahmi The Sacred Herb */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-mineral-900 flex items-center justify-center text-mineral-100 shadow-md mt-1">
                  <Sprout size={28} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-mineral-900 mb-3 uppercase tracking-wider font-bold">
                    Brahmi – The Sacred Herb
                  </h3>
                  <p className="text-mineral-900/90 leading-relaxed text-base sm:text-lg font-normal">
                    Brahmi is a powerful Ayurvedic herb traditionally known to
                    support mental clarity, memory, relaxation and overall
                    well-being.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 space-y-8">
              {/* Benefits */}
              <div className="bg-mineral-100 rounded-3xl p-8 border border-mineral-500 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-mineral-500">
                  <Heart className="text-mineral-700" size={30} />
                  <h3 className="text-xl sm:text-2xl font-serif text-mineral-900 uppercase tracking-wider font-bold">
                    Benefits of Therapy
                  </h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 text-mineral-900">
                    <CheckCircle2
                      className="text-mineral-900 shrink-0 mt-0.5"
                      size={22}
                    />
                    <span className="text-base sm:text-lg font-medium">Reduces Stress & Anxiety</span>
                  </li>
                  <li className="flex items-start gap-4 text-mineral-900">
                    <CheckCircle2
                      className="text-mineral-900 shrink-0 mt-0.5"
                      size={22}
                    />
                    <span className="text-base sm:text-lg font-medium">Improves Sleep & Relaxation</span>
                  </li>
                  <li className="flex items-start gap-4 text-mineral-900">
                    <CheckCircle2
                      className="text-mineral-900 shrink-0 mt-0.5"
                      size={22}
                    />
                    <span className="text-base sm:text-lg font-medium">Relieves Pain & Tension</span>
                  </li>
                  <li className="flex items-start gap-4 text-mineral-900">
                    <CheckCircle2
                      className="text-mineral-900 shrink-0 mt-0.5"
                      size={22}
                    />
                    <span className="text-base sm:text-lg font-medium">
                      Enhances Energy & Circulation
                    </span>
                  </li>
                  <li className="flex items-start gap-4 text-mineral-900">
                    <CheckCircle2
                      className="text-mineral-900 shrink-0 mt-0.5"
                      size={22}
                    />
                    <span className="text-base sm:text-lg font-medium">
                      Promotes Inner Balance & Wellness
                    </span>
                  </li>
                </ul>
              </div>

              {/* Philosophy Quote */}
              <div className="bg-gradient-to-br from-mineral-100 via-mineral-300 to-mineral-300 rounded-3xl p-8 border border-mineral-500 shadow-lg relative mt-8 overflow-hidden">
                <Quote
                  className="absolute top-4 left-4 text-mineral-700/25"
                  size={64}
                />
                <div className="relative z-10 text-center pt-2">
                  <p className="text-2xl sm:text-3xl font-serif text-mineral-900 italic leading-snug font-semibold mb-3">
                    "Rooted in Nature. Guided by Ancient Wisdom. Dedicated to
                    Your Well-being."
                  </p>
                  <p className="text-mineral-700 font-bold tracking-widest uppercase text-xs sm:text-sm">
                    Brahakmi Wellness Philosophy
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Therapies Summary */}
          <div className="mt-16 bg-mineral-300 rounded-3xl p-8 sm:p-12 border border-mineral-500 shadow-xl">
            <h3 className="text-center text-2xl sm:text-3xl font-serif text-mineral-900 mb-3 uppercase tracking-widest font-bold">
              Our Marma Massage Therapies
            </h3>
            <p className="text-center text-mineral-900 font-medium text-sm sm:text-base mb-10 max-w-2xl mx-auto">
              Harmonizing the body's energy channels through specialized traditional techniques
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Head Massage",
                  desc: "Stimulates meridian points on the head, face, neck & shoulders. Relieves stress, improves sleep & mental clarity.",
                },
                {
                  title: "Full Body Massage",
                  desc: "Balances marma points and meridians to release tension, improve circulation & restore energy flow.",
                },
                {
                  title: "Back & Neck Therapy",
                  desc: "Focuses on back, neck & shoulder points to relieve pain, stiffness & improve posture.",
                },
                {
                  title: "Foot Marma Therapy",
                  desc: "Activates vital points in the feet to reduce fatigue, relieve stress & promote overall well-being.",
                },
              ].map((item, idx) => (
                <div
                  key={`philosophy-therapy-item-${item.title}-${idx}`}
                  className="bg-mineral-100 p-6 rounded-2xl border border-mineral-500 shadow-md text-center hover:shadow-xl hover:border-mineral-700 transition-all hover:-translate-y-1"
                >
                  <h4 className="font-serif text-mineral-900 font-bold text-base uppercase tracking-wider mb-3">
                    {item.title}
                  </h4>
                  <p className="text-mineral-900/85 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={onBookNow}
                className="bg-mineral-900 text-mineral-100 px-10 py-4 rounded-2xl font-bold tracking-[0.14em] uppercase text-sm sm:text-base hover:bg-mineral-900 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer border border-mineral-500/40"
              >
                Book Your Session Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
