const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace('Welcome to', '{t.hero.welcome}');
content = content.replace('{t.hero.welcome}: "{t.hero.welcome}"', 'welcome: "Welcome to"'); // Fix accident from before
fs.writeFileSync('src/App.tsx', content);
