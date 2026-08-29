const fs = require('fs');
const path = require('path');

const map = {
  '#2D2522': '#0F3F3E',
  '#2B2521': '#0F3F3E',
  '#35231D': '#0F3F3E',
  '#30482B': '#0F3F3E',
  '#4B6646': '#0F3F3E',
  '#6D7862': '#0F3F3E',
  '#67735D': '#0F3F3E',
  '#9B8D82': '#0F3F3E',
  '#5C6851': '#0F3F3E',
  '#6E4F32': '#0F3F3E',
  
  '#D49B6F': '#5CAA84',
  '#C39A8D': '#5CAA84',
  '#B95D55': '#5CAA84',
  '#C49285': '#5CAA84',
  '#B88A7D': '#5CAA84',
  
  '#C28A5E': '#AFC7C2',
  '#D4C7B5': '#AFC7C2',
  '#D2C4B0': '#AFC7C2',
  '#B2877A': '#AFC7C2',
  '#75816B': '#AFC7C2',
  '#D8CAB9': '#AFC7C2',
  
  '#F3EDE4': '#DDE6E4',
  '#EFE7DC': '#DDE6E4',
  '#E5DACB': '#DDE6E4',
  '#D2DECA': '#DDE6E4',
  
  '#FAF7F2': '#EEF2F1',
  '#F1D6BF': '#EEF2F1',
  '#F5EFE6': '#EEF2F1',
  '#F4F1ED': '#EEF2F1'
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.css') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      for (const [oldColor, newColor] of Object.entries(map)) {
        // case insensitive replace for oldColor
        const regex = new RegExp(oldColor, 'gi');
        if (regex.test(content)) {
          content = content.replace(regex, newColor);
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
