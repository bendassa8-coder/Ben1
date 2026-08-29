const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace('text-[#D4C7B5]', 'text-[#35231D]/80');
content = content.replace('text-white">Brahakmi', 'text-[#35231D]">Brahakmi');
fs.writeFileSync('src/App.tsx', content);
