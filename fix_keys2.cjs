const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const parts = code.split('key={`word-${i}`}');
if (parts.length === 3) {
  code = parts[0] + 'key={`word-${i}`}' + parts[1] + 'key={`gallery-${i}`}' + parts[2];
  fs.writeFileSync('src/App.tsx', code);
  console.log("Fixed gallery key!");
} else {
  console.log("Parts length: " + parts.length);
}
