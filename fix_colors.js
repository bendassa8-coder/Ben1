import fs from 'fs';
let appCode = fs.readFileSync('src/App.tsx', 'utf8');

// We will change the taupe + white glow back to white + natural dark shadow
appCode = appCode.replace(/text-mineral-900 drop-shadow-\[0_0_15px_rgba\(255\,255\,255\,0\.8\)\]/g, 'text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]');
appCode = appCode.replace(/text-mineral-900 font-medium drop-shadow-\[0_0_10px_rgba\(255\,255\,255\,0\.9\)\]/g, 'text-white/95 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]');

appCode = appCode.replace(/: "py-5 sm:py-6 text-mineral-900 drop-shadow-\[0_0_10px_rgba\(255\,255\,255\,0\.8\)\]"/g, ': "py-5 sm:py-6 text-white drop-shadow-md"');

fs.writeFileSync('src/App.tsx', appCode);
console.log("fixed colors");
