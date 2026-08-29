const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src/index.css');
let css = fs.readFileSync(cssPath, 'utf8');

css = css.replace(
  /background:\s*linear-gradient\(.*?\);/s,
  'background: linear-gradient(120deg, var(--color-mineral-100), var(--color-mineral-300), var(--color-mineral-500), var(--color-luxury-500), var(--color-luxury-300), var(--color-luxury-100), var(--color-mineral-300), var(--color-mineral-100));'
);

fs.writeFileSync(cssPath, css, 'utf8');
console.log('Updated index.css gradient');
