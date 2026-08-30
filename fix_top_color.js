import fs from 'fs';

let appCode = fs.readFileSync('src/App.tsx', 'utf8');

// Change Hero text colors from text-white to a beautiful blush pink or taupe
appCode = appCode.replace(/text-center text-white\`/g, 'text-center text-mineral-900 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]`');
appCode = appCode.replace(/text-center text-white\/90\`/g, 'text-center text-mineral-900 font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]`');

// Also update the header so it's readable at the top if it's over images
appCode = appCode.replace(/: "py-5 sm:py-6"/g, ': "py-5 sm:py-6 text-mineral-900 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"');

fs.writeFileSync('src/App.tsx', appCode);
console.log("Updated colors");
