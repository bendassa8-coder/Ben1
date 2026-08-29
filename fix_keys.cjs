const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Hero key
code = code.replace(/key=\{currentHeroIndex\}/g, 'key={`hero-${currentHeroIndex}`}');

// 2. Word map
code = code.replace(/key=\{i\}/g, 'key={`list-item-${i}`}'); // This handles word-i and gallery-i

// 3. Treatments map
code = code.replace(/\{treatments\.map\(\(treatment\) => \{/g, '{treatments.map((treatment, idx) => {');
code = code.replace(/key=\{treatment\.name\}/g, 'key={`treatment-${idx}`}');

// 4. Therapies summary map
code = code.replace(/key=\{idx\}/g, 'key={`therapy-${idx}`}');

// 5. Oils map
code = code.replace(/\{oils\.map\(\(oil: any\) => \(/g, '{oils.map((oil: any, idx: number) => (');
code = code.replace(/key=\{oil\.name\}/g, 'key={`oil-${idx}`}');

// 6. Booking options map
code = code.replace(/\{treatments\.map\(\(t: any\) => \(/g, '{treatments.map((t: any, idx: number) => (');
code = code.replace(/key=\{t\.name\}/g, 'key={`option-${idx}`}');

fs.writeFileSync('src/App.tsx', code);
console.log("Keys fixed!");
