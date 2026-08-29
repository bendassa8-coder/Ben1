const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src/index.css');
let css = fs.readFileSync(cssPath, 'utf8');

const themeSection = `@theme {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
  
  /* Mineral & Watery Color Palette - Centralized for easy updates */
  --color-mineral-900: #0F3F3E; /* Darkest (Text/Primary Bg) */
  --color-mineral-700: #5CAA84; /* Accent (Buttons/Icons) */
  --color-mineral-500: #AFC7C2; /* Medium (Borders/Cards) */
  --color-mineral-300: #DDE6E4; /* Light (Secondary Bg) */
  --color-mineral-100: #EEF2F1; /* Lightest (Canvas Bg) */
}`;

css = css.replace(/@theme\s*{[^}]*}/, themeSection);
fs.writeFileSync(cssPath, css, 'utf8');
console.log('Updated src/index.css');
