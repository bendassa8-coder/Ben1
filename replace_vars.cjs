const fs = require('fs');
const path = require('path');

const map = {
  '#0F3F3E': 'mineral-900',
  '#0f3f3e': 'mineral-900',
  '#5CAA84': 'mineral-700',
  '#5caa84': 'mineral-700',
  '#AFC7C2': 'mineral-500',
  '#afc7c2': 'mineral-500',
  '#DDE6E4': 'mineral-300',
  '#dde6e4': 'mineral-300',
  '#EEF2F1': 'mineral-100',
  '#eef2f1': 'mineral-100'
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      for (const [hex, cssVar] of Object.entries(map)) {
        // We match pattern like: text-[#0F3F3E] -> text-mineral-900
        // and also handle opacity text-[#0F3F3E]/50 -> text-mineral-900/50
        const regex = new RegExp(`\\[${hex}\\]`, 'g');
        if (regex.test(content)) {
          content = content.replace(regex, cssVar);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDir(path.join(__dirname, 'src'));
