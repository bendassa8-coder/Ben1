const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Update global background
content = content.replace('bg-[#F8F4EE]', 'bg-[#F2EAE1]');
content = content.replace('bg-[#F8F4EE]', 'bg-[#F2EAE1]');

// 2. Update Home page gallery teaser background (remove bg-white)
content = content.replace('<div className="py-24 bg-white text-center w-full">', '<div className="py-24 text-center w-full">');

// 3. Rewrite renderTreatments to be light mode without background image
const treatmentsRegex = /const renderTreatments = \(\) => \([\s\S]*?(?=const renderGallery)/;
const newTreatments = `const renderTreatments = () => (
    <div className="animate-in fade-in duration-700 w-full pt-10 pb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-serif text-[#35231D] mb-4 tracking-widest uppercase">Our Treatment Menu</h2>
        <p className="text-[#35231D]/70 max-w-2xl mx-auto px-4 font-light text-base sm:text-lg leading-relaxed">
          At Brahakmi, every massage is a personalized journey. Browse our full selection below and find the treatment that calls to you.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 bg-[#EBE7DF] text-[#35231D] border border-[#D4C7B5] px-6 py-3 rounded-full text-sm font-medium">
          <Sparkles size={16} className="text-[#D49B6F]" />
          Every massage includes a complimentary 10-minute head massage.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4 sm:px-0">
        {treatments.map((treatment) => {
          const isExpanded = expandedTreatment === treatment.name;
          return (
            <div 
              key={treatment.name}
              className={\`border transition-all duration-300 rounded-3xl overflow-hidden cursor-pointer \${
                isExpanded ? 'border-[#D4C7B5] shadow-lg bg-white/60' : 'border-[#D4C7B5]/40 bg-white/40 hover:border-[#D4C7B5] hover:bg-white/60'
              }\`}
              onClick={() => setExpandedTreatment(isExpanded ? null : treatment.name)}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-serif text-[#35231D] mb-1">{treatment.name}</h3>
                    {/* @ts-ignore */}
                    <p className="text-[#D49B6F] text-xs sm:text-sm tracking-widest uppercase font-medium">{treatment.duration} | {treatment.price}</p>
                  </div>
                  <div className={\`w-8 h-8 shrink-0 rounded-full flex items-center justify-center border border-[#D4C7B5] text-[#35231D] transition-transform \${isExpanded ? 'rotate-180 bg-[#EBE7DF]' : ''}\`}>
                    <ChevronDown size={16} />
                  </div>
                </div>
                <p className="text-[#35231D]/70 font-light leading-relaxed mt-4">{treatment.shortDesc}</p>
                
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-[#D4C7B5]/40 text-[#35231D]/80 leading-relaxed animate-in fade-in slide-in-from-top-2">
                    {/* @ts-ignore */}
                    {treatment.image && (
                      <div className="mb-6 rounded-2xl overflow-hidden shadow-sm border border-[#D4C7B5]/30">
                        {/* @ts-ignore */}
                        <img src={treatment.image} alt={treatment.name} className="w-full h-56 object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                    <p className="font-light">{treatment.description}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCategory('booking');
                      }}
                      className="mt-8 px-8 py-3 bg-[#35231D] text-white tracking-[0.2em] uppercase text-xs hover:bg-[#D49B6F] transition-colors rounded-xl font-medium w-full sm:w-auto"
                    >
                      Book This Treatment
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  `;
content = content.replace(treatmentsRegex, newTreatments);

// 4. Rewrite renderBooking to be light mode without background image
const bookingRegex = /const renderBooking = \(\) => \{[\s\S]*?(?=return \(\n    <div className="min-h-screen)/;
const newBooking = `const renderBooking = () => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setBookingState('submitting');
      setTimeout(() => {
        setBookingState('success');
      }, 1500);
    };

    if (bookingState === 'success') {
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-24 px-6 max-w-2xl mx-auto">
          <div className="w-24 h-24 bg-[#EBE7DF] text-[#D49B6F] border border-[#D4C7B5] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
            <CalendarCheck size={40} />
          </div>
          <h2 className="text-4xl font-serif mb-6 text-[#35231D] tracking-widest uppercase">Request Received</h2>
          <p className="text-[#35231D]/70 mb-10 text-lg font-light leading-relaxed">
            Thank you for choosing Brahakmi. We've received your booking request and will contact you shortly to confirm your appointment.
          </p>
          <button 
            onClick={() => setBookingState('idle')}
            className="px-10 py-4 bg-[#D49B6F] text-white rounded-xl font-medium hover:bg-[#C28A5E] transition-colors uppercase tracking-[0.2em] text-xs shadow-sm"
          >
            Book Another Session
          </button>
        </div>
      );
    }

    return (
    <div className="animate-in fade-in duration-700 w-full pt-10 pb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-serif text-[#35231D] mb-4 tracking-widest uppercase">Visit Brahakmi</h2>
        <p className="text-[#35231D]/70 max-w-2xl mx-auto px-4 font-light text-base sm:text-lg leading-relaxed">
          Schedule your session and begin your journey to relaxation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto px-4 sm:px-0">
        <div className="order-2 md:order-1">
          <div className="bg-white/40 border border-[#D4C7B5]/40 p-10 rounded-3xl h-full shadow-sm">
            <h3 className="text-2xl font-serif text-[#35231D] mb-8">Location & Hours</h3>
            <p className="text-[#35231D]/70 mb-10 leading-relaxed font-light">
              We are located in the heart of the city, in a quiet, easily accessible space designed to feel like a retreat from the moment you arrive.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="mt-1 p-3 bg-white/60 border border-[#D4C7B5]/50 rounded-xl text-[#D49B6F]">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-medium text-[#35231D] tracking-wide mb-1">Address</h4>
                  <p className="text-[#35231D]/70 font-light">123 Wellness Way<br/>Calm City, ST 12345</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="mt-1 p-3 bg-white/60 border border-[#D4C7B5]/50 rounded-xl text-[#D49B6F]">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-medium text-[#35231D] tracking-wide mb-1">Phone</h4>
                  <p className="text-[#35231D]/70 font-light">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="mt-1 p-3 bg-white/60 border border-[#D4C7B5]/50 rounded-xl text-[#D49B6F]">
                  <Clock size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-medium text-[#35231D] tracking-wide mb-1">Hours</h4>
                  <p className="text-[#35231D]/70 font-light leading-relaxed">Monday – Friday: 9am – 8pm<br/>Saturday: 10am – 6pm<br/>Sunday: By Appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="bg-white/60 border border-[#D4C7B5] p-10 rounded-3xl shadow-sm relative overflow-hidden">
            <h3 className="text-2xl font-serif text-[#35231D] mb-8 relative z-10">Book an Appointment</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div>
                <label className="block text-sm font-medium text-[#35231D] tracking-wide mb-2">Full Name</label>
                <input required type="text" className="w-full p-4 rounded-xl border border-[#D4C7B5] bg-white text-[#35231D] placeholder-[#35231D]/40 focus:outline-none focus:border-[#D49B6F] focus:ring-1 focus:ring-[#D49B6F] transition-all font-light" placeholder="Your Name" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#35231D] tracking-wide mb-2">Phone Number</label>
                <input required type="tel" className="w-full p-4 rounded-xl border border-[#D4C7B5] bg-white text-[#35231D] placeholder-[#35231D]/40 focus:outline-none focus:border-[#D49B6F] focus:ring-1 focus:ring-[#D49B6F] transition-all font-light" placeholder="Your Phone Number" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#35231D] tracking-wide mb-2">Select Treatment</label>
                <select required className="w-full p-4 rounded-xl border border-[#D4C7B5] bg-white text-[#35231D] focus:outline-none focus:border-[#D49B6F] focus:ring-1 focus:ring-[#D49B6F] transition-all font-light">
                  <option value="">Choose a treatment...</option>
                  {treatments.map((t: any) => (
                    <option key={t.name} value={t.name}>{t.name} - {t.duration} ({t.price})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#35231D] tracking-wide mb-2">Date</label>
                  <input required type="date" className="w-full p-4 rounded-xl border border-[#D4C7B5] bg-white text-[#35231D] focus:outline-none focus:border-[#D49B6F] focus:ring-1 focus:ring-[#D49B6F] transition-all font-light" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#35231D] tracking-wide mb-2">Time</label>
                  <input required type="time" className="w-full p-4 rounded-xl border border-[#D4C7B5] bg-white text-[#35231D] focus:outline-none focus:border-[#D49B6F] focus:ring-1 focus:ring-[#D49B6F] transition-all font-light" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={bookingState === 'submitting'}
                className="w-full mt-6 py-4 bg-[#D49B6F] text-white rounded-xl font-medium hover:bg-[#C28A5E] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 uppercase tracking-[0.2em] text-xs shadow-sm"
              >
                {bookingState === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending Request...
                  </>
                ) : 'Request Booking'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
  }

  `;
content = content.replace(bookingRegex, newBooking);

fs.writeFileSync('src/App.tsx', content);
