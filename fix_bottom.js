import fs from 'fs';
let appCode = fs.readFileSync('src/App.tsx', 'utf8');
appCode = appCode.replace(/mx-auto text-white\/90/g, 'mx-auto text-mineral-900 font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]');
fs.writeFileSync('src/App.tsx', appCode);
console.log("fixed");
