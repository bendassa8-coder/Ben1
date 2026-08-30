import fs from 'fs';

let appCode = fs.readFileSync('src/App.tsx', 'utf8');

appCode = appCode.replace(/className={\`text-base sm:text-lg md:text-xl tracking-\[0\.22em\] font-bold uppercase mb-4 drop-shadow-sm text-center \$\{dynamicTextSub\}\`}/g, 'className={`text-base sm:text-lg md:text-xl tracking-[0.22em] font-bold uppercase mb-4 drop-shadow-sm text-center text-white/90`}');
appCode = appCode.replace(/className={\`max-w-3xl text-lg sm:text-xl md:text-2xl mb-10 font-normal leading-relaxed drop-shadow text-center mx-auto \$\{dynamicTextSub\}\`}/g, 'className={`max-w-3xl text-lg sm:text-xl md:text-2xl mb-10 font-normal leading-relaxed drop-shadow text-center mx-auto text-white/90`}');

appCode = appCode.replace(/isDarkBg \n                  \? "bg-white\/15 backdrop-blur-md text-white border border-white\/40 hover:bg-white\/30 hover:border-white\/80" \n                  : "bg-mineral-900\/10 backdrop-blur-md text-mineral-900 border border-mineral-900\/40 hover:bg-mineral-900\/20 hover:border-mineral-900\/80"/g, '"bg-white/15 backdrop-blur-md text-white border border-white/40 hover:bg-white/30 hover:border-white/80"');

appCode = appCode.replace(/isDarkBg \? 'bg-black\/30 border-white\/20' : 'bg-white\/30 border-mineral-900\/20'/g, "'bg-black/30 border-white/20'");
appCode = appCode.replace(/isDarkBg \? "w-8 bg-white" : "w-8 bg-mineral-900"/g, '"w-8 bg-white"');
appCode = appCode.replace(/isDarkBg \? "w-2\.5 bg-white\/50 hover:bg-white\/80" : "w-2\.5 bg-mineral-900\/40 hover:bg-mineral-900\/70"/g, '"w-2.5 bg-white/50 hover:bg-white/80"');

fs.writeFileSync('src/App.tsx', appCode);

console.log("Hero fixed!");
