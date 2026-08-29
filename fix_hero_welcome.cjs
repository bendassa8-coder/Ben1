const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace('{t.hero.welcome}', 'Welcome to');
content = content.replace('{t.teaser.title}', 'Our Awesome Gallery');
content = content.replace('{t.teaser.desc}', 'Step into our sanctuary of relaxation. Every detail is carefully curated to create a peaceful environment where you can unwind, recharge, and find your center.');
content = content.replace('{t.visit.reqSending}', 'Sending Request...');
fs.writeFileSync('src/App.tsx', content);
