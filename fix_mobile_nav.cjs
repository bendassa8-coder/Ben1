const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace('hover:text-[#F1D6BF]', 'text-[#35231D] hover:text-[#D49B6F]');
content = content.replace(/hover:text-\[#F1D6BF\]/g, 'text-[#35231D] hover:text-[#D49B6F]');
fs.writeFileSync('src/App.tsx', content);
