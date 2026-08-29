const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace('bg-[#221612]', 'bg-[#F2EAE1] text-[#35231D]');
fs.writeFileSync('src/App.tsx', content);
