const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// The main page wrapper has the cream background. That's fine.
// The Philosophy section has bg-[#F8F5EF]. We can make it completely transparent so it inherits the #F2EAE1 background
content = content.replace('bg-[#F8F5EF] rounded-3xl overflow-hidden shadow-xl border border-[#D4C7B5]/40', 'bg-transparent border-t border-[#D4C7B5]/30 pt-10');

// The oils section has bg-[#30482B]. Let's replace it with a transparent or lighter background that blends with the cream
content = content.replace('bg-[#30482B] text-white p-8 sm:p-12 text-center relative overflow-hidden', 'bg-transparent text-[#35231D] p-8 sm:p-12 text-center relative border-t border-[#D4C7B5]/30');
content = content.replace('text-white/80 max-w-2xl mx-auto', 'text-[#35231D]/80 max-w-2xl mx-auto');
content = content.replace(/text-white\/90 text-sm tracking-widest uppercase font-medium bg-\[#35231D\]\/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white\/20/g, 'text-[#35231D] text-sm tracking-widest uppercase font-medium bg-[#EBE7DF] px-4 py-2 rounded-full border border-[#D4C7B5]');

// Treatments card background (already light mode but we can make it more seamless)
// Keep it mostly the same as it's already blending nicely.

// Remove philosophy shadow and make it blend in
content = content.replace('bg-[#EBE7DF] rounded-3xl p-8 border border-[#D4C7B5]/50', 'bg-transparent rounded-3xl p-8 border border-[#D4C7B5]/30');

// Make sure the mobile nav background is the cream one
content = content.replace('bg-[#717D4E]', 'bg-[#F2EAE1]');
// The mobile nav text needs to be dark
content = content.replace('text-[#F1D6BF] hover:text-white', 'text-[#35231D] hover:text-[#D49B6F]');
content = content.replace(/text-\[#F1D6BF\] hover:text-white/g, 'text-[#35231D] hover:text-[#D49B6F]');

// Remove text-white bg-transparent from header if overview
content = content.replace('activeCategory === \'overview\' || isMobileMenuOpen ? \'text-white bg-transparent\' : \'bg-[#F2EAE1] text-[#35231D] shadow-sm\'', 'isMobileMenuOpen ? \'bg-[#F2EAE1] text-[#35231D]\' : activeCategory === \'overview\' ? \'text-white bg-transparent\' : \'bg-[#F2EAE1] text-[#35231D] shadow-sm\'');


fs.writeFileSync('src/App.tsx', content);

