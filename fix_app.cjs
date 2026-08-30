const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const bgGradientsStr = `const backgroundGradients = [
  // --- FLORAL PASTELS ---
  // 1: Dark Dusty Rose
  {
    color: "#C67C7A",
    image: "radial-gradient(at 0% 0%, rgba(240, 200, 200, 0.3) 0px, transparent 60%), radial-gradient(at 100% 0%, rgba(200, 100, 100, 0.2) 0px, transparent 55%), radial-gradient(at 50% 100%, rgba(150, 80, 80, 0.2) 0px, transparent 65%)"
  },
  // 2: Blush Pink
  {
    color: "#DE9C9D",
    image: "radial-gradient(at 100% 0%, rgba(250, 220, 220, 0.4) 0px, transparent 60%), radial-gradient(at 0% 100%, rgba(200, 130, 130, 0.2) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(180, 100, 100, 0.1) 0px, transparent 70%)"
  },
  // 3: Soft Pink
  {
    color: "#EBB5B5",
    image: "radial-gradient(at 0% 0%, rgba(255, 240, 240, 0.4) 0px, transparent 60%), radial-gradient(at 100% 100%, rgba(220, 160, 160, 0.3) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(200, 140, 140, 0.1) 0px, transparent 70%)"
  },
  // 4: Pale Pink
  {
    color: "#F4E1DD",
    image: "radial-gradient(at 100% 100%, rgba(255, 255, 255, 0.5) 0px, transparent 65%), radial-gradient(at 0% 0%, rgba(230, 200, 200, 0.3) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(220, 180, 180, 0.1) 0px, transparent 70%)"
  },
  // 5: Warm Cream
  {
    color: "#F3E5DC",
    image: "radial-gradient(at 0% 100%, rgba(255, 255, 255, 0.5) 0px, transparent 65%), radial-gradient(at 100% 0%, rgba(240, 210, 200, 0.3) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(220, 190, 180, 0.1) 0px, transparent 70%)"
  },
  // --- MOODY DARKS ---
  // 6: Jet Black
  {
    color: "#1B1C1E",
    image: "radial-gradient(at 0% 0%, rgba(50, 50, 55, 0.4) 0px, transparent 60%), radial-gradient(at 100% 100%, rgba(20, 20, 25, 0.6) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(10, 10, 15, 0.3) 0px, transparent 70%)"
  },
  // 7: Charcoal
  {
    color: "#313335",
    image: "radial-gradient(at 100% 0%, rgba(70, 70, 75, 0.3) 0px, transparent 60%), radial-gradient(at 0% 100%, rgba(40, 40, 45, 0.5) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(30, 30, 35, 0.2) 0px, transparent 70%)"
  },
  // 8: Dark Slate Navy
  {
    color: "#2B313B",
    image: "radial-gradient(at 0% 100%, rgba(60, 70, 85, 0.3) 0px, transparent 65%), radial-gradient(at 100% 0%, rgba(30, 40, 55, 0.5) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(20, 30, 40, 0.2) 0px, transparent 70%)"
  },
  // 9: Navy Grey
  {
    color: "#323842",
    image: "radial-gradient(at 100% 100%, rgba(70, 80, 95, 0.3) 0px, transparent 65%), radial-gradient(at 0% 0%, rgba(40, 50, 60, 0.4) 0px, transparent 60%), radial-gradient(at 50% 50%, rgba(30, 40, 50, 0.2) 0px, transparent 70%)"
  },
  // 10: Dark Plum
  {
    color: "#5C4E5A",
    image: "radial-gradient(at 0% 0%, rgba(110, 90, 110, 0.3) 0px, transparent 60%), radial-gradient(at 100% 100%, rgba(70, 50, 70, 0.5) 0px, transparent 65%), radial-gradient(at 50% 50%, rgba(50, 30, 50, 0.2) 0px, transparent 70%)"
  }
];`;

const shortBg = /const backgroundGradients = \[\s*\/\/\s*---\s*FLORAL PASTELS\s*---\s*[\s\S]*?color: "#F3E5DC",\s*image: "radial-gradient\(at 0% 100%, rgba\(255, 255, 255, 0\.5\) 0px, transparent 65%\), radial-gradient\(at 100% 0%, rgba\(240, 210, 200, 0\.3\) 0px, transparent 60%\), radial-gradient\(at 50% 50%, rgba\(220, 190, 180, 0\.1\) 0px, transparent 70%\)"\s*}\s*\];/m;

code = code.replace(shortBg, bgGradientsStr);
code = code.replace("const isDarkBg = false;", "const isDarkBg = bgThemeIndex === 0 || bgThemeIndex >= 5;");
fs.writeFileSync('src/App.tsx', code);
