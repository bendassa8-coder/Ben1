const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// There's a stray '{t.hero.welcome}' text instead of the variable
content = content.replace(/>\s*\{t\.hero\.welcome\}\s*<\/motion\.p>/g, '>\n            {t.hero.welcome}\n          </motion.p>');
// Same for teaser title and desc
content = content.replace(/>\s*\{t\.teaser\.title\}\s*<\/h2>/g, '>\n            {t.teaser.title}\n          </h2>');
content = content.replace(/>\s*\{t\.teaser\.desc\}\s*<\/p>/g, '>\n            {t.teaser.desc}\n          </p>');

fs.writeFileSync('src/App.tsx', content);
