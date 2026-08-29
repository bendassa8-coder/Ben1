const fs = require('fs');

const code = fs.readFileSync('src/App.tsx', 'utf8');

const newRenderPhilosophy = `  const renderPhilosophy = () => (
    <div className="animate-in fade-in duration-700 w-full relative">
      <div className="bg-transparent border-t border-[#D4C7B5]/30 pt-10 mb-12">
        {/* Header section */}
        <div className="text-center pt-8 pb-12 px-6 flex flex-col items-center">
          <div className="mb-10 w-full max-w-4xl h-64 sm:h-80 md:h-[28rem] rounded-3xl overflow-hidden shadow-2xl mx-auto relative group">
            <img 
              src={philosophyBgImg} 
              alt="Brahakmi Philosophy Ambiance" 
              className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
          </div>
          <p className="text-[#30482B] font-serif text-2xl mb-2">Ancient Wisdom. Natural Healing.</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-[#30482B] tracking-widest uppercase mb-6">Balanced You</h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-[#30482B]/30" />
            <p className="text-[#30482B] tracking-[0.3em] uppercase text-sm">Brahakmi Marma Therapies</p>
            <div className="h-[1px] w-12 bg-[#30482B]/30" />
          </div>
          <div className="inline-block bg-[#EBE7DF] border border-[#D4C7B5] px-8 py-3 rounded-full">
             <p className="text-[#35231D]/80 font-medium tracking-wide">Rooted in Tradition. Focused on Wellness.</p>
          </div>
        </div>

        <div className="px-6 sm:px-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Philosophy of Brahakmi */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#30482B] flex items-center justify-center text-white mt-1">
                  <Leaf size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-[#30482B] mb-4 uppercase tracking-wider">Philosophy of Brahakmi</h3>
                  <p className="text-[#35231D]/80 leading-relaxed mb-4">
                    In ancient times, it is believed that Lord Brahma created the universe, symbolizing creation, wisdom, and the beginning of life.
                  </p>
                  <p className="text-[#35231D]/80 leading-relaxed">
                    Brahakmi is inspired by Lord Brahma and the sacred Brahmi plant. Our philosophy is to nurture the body, mind, and spirit through traditional Marma therapy, helping restore harmony, relaxation, and natural well-being.
                  </p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-[#30482B]/10" />

              {/* Meaning of Brahakmi */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#4B6646] flex items-center justify-center text-white mt-1">
                  <Flower size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-[#30482B] mb-4 uppercase tracking-wider">Meaning of Brahakmi</h3>
                  <p className="text-[#35231D]/80 leading-relaxed mb-4">
                    The name Brahakmi is inspired by Brahma, the creator, and it means:
                  </p>
                  <p className="text-xl font-serif text-[#30482B] mb-2">"Brahman elämä" <span className="text-lg opacity-70">(Brahman voima)</span></p>
                  <p className="text-[#35231D]/80 leading-relaxed">
                    The life of Brahma, the life force of creation.
                  </p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-[#30482B]/10" />

              {/* Brahmi The Sacred Herb */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#30482B] flex items-center justify-center text-white mt-1">
                  <Sprout size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-[#30482B] mb-4 uppercase tracking-wider">Brahmi – The Sacred Herb</h3>
                  <p className="text-[#35231D]/80 leading-relaxed">
                    Brahmi is a powerful Ayurvedic herb traditionally known to support mental clarity, memory, relaxation and overall well-being.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Benefits */}
              <div className="bg-white/50 rounded-3xl p-8 border border-[#D4C7B5]/40 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="text-[#30482B]" size={28} />
                  <h3 className="text-xl font-serif text-[#30482B] uppercase tracking-wider">Benefits of Therapy</h3>
                </div>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4 text-[#35231D]/80">
                    <CheckCircle2 className="text-[#4B6646] shrink-0 mt-0.5" size={22} />
                    <span className="text-lg">Reduces Stress & Anxiety</span>
                  </li>
                  <li className="flex items-start gap-4 text-[#35231D]/80">
                    <CheckCircle2 className="text-[#4B6646] shrink-0 mt-0.5" size={22} />
                    <span className="text-lg">Improves Sleep & Relaxation</span>
                  </li>
                  <li className="flex items-start gap-4 text-[#35231D]/80">
                    <CheckCircle2 className="text-[#4B6646] shrink-0 mt-0.5" size={22} />
                    <span className="text-lg">Relieves Pain & Tension</span>
                  </li>
                  <li className="flex items-start gap-4 text-[#35231D]/80">
                    <CheckCircle2 className="text-[#4B6646] shrink-0 mt-0.5" size={22} />
                    <span className="text-lg">Enhances Energy & Circulation</span>
                  </li>
                  <li className="flex items-start gap-4 text-[#35231D]/80">
                    <CheckCircle2 className="text-[#4B6646] shrink-0 mt-0.5" size={22} />
                    <span className="text-lg">Promotes Inner Balance & Wellness</span>
                  </li>
                </ul>
              </div>

              {/* Philosophy Quote */}
              <div className="bg-transparent rounded-3xl p-8 border border-[#D4C7B5]/40 relative mt-8">
                <Quote className="absolute top-4 left-4 text-[#30482B]/10" size={64} />
                <div className="relative z-10 text-center pt-4">
                  <p className="text-2xl font-serif text-[#30482B] italic leading-snug mb-4">
                    "Rooted in Nature. Guided by Ancient Wisdom. Dedicated to Your Well-being."
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Therapies Summary */}
          <div className="mt-16 bg-[#EBE7DF]/50 rounded-3xl p-8 sm:p-12 border border-[#D4C7B5]/40">
            <h3 className="text-center text-2xl font-serif text-[#30482B] mb-10 uppercase tracking-widest">Our Marma Massage Therapies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {[
                { title: "Head Massage", desc: "Stimulates meridian points on the head, face, neck & shoulders. Relieves stress, improves sleep & mental clarity." },
                { title: "Full Body Massage", desc: "Balances marma points and meridians to release tension, improve circulation & restore energy flow." },
                { title: "Back & Neck Therapy", desc: "Focuses on back, neck & shoulder points to relieve pain, stiffness & improve posture." },
                { title: "Foot Marma Therapy", desc: "Activates vital points in the feet to reduce fatigue, relieve stress & promote overall well-being." },
                { title: "Relaxation Therapy", desc: "A gentle therapy to calm the mind, balance emotions & deeply relax your body." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/80 p-6 rounded-2xl shadow-sm text-center">
                  <h4 className="font-serif text-[#30482B] font-bold text-sm uppercase tracking-wider mb-3">{item.title}</h4>
                  <p className="text-[#35231D]/80 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button 
                onClick={() => { setActiveCategory('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-[#30482B] text-white px-8 py-3 rounded-xl font-medium tracking-[0.1em] uppercase text-sm hover:bg-[#20321c] transition-colors"
              >
                Book Your Session Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );`;

const startIndex = code.indexOf('const renderPhilosophy = () => (');
const endIndex = code.indexOf('const renderOils = () => {');

if (startIndex !== -1 && endIndex !== -1) {
  const newCode = code.substring(0, startIndex) + newRenderPhilosophy + '\n\n  ' + code.substring(endIndex);
  fs.writeFileSync('src/App.tsx', newCode);
  console.log('Successfully updated renderPhilosophy!');
} else {
  console.error('Could not find start or end index.');
}
