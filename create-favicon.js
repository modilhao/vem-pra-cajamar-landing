const fs = require('fs');
const path = require('path');

// Criar um favicon simples baseado no logo existente
// Como não temos ImageMagick, vamos criar um favicon SVG simples
const faviconSvg = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="4" fill="#2563eb"/>
  <text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="12" font-weight="bold">VP</text>
  <circle cx="16" cy="10" r="3" fill="#f97316"/>
</svg>`;

// Salvar o SVG
fs.writeFileSync(path.join(__dirname, 'public', 'favicon.svg'), faviconSvg);

// Criar um favicon.ico básico (formato simplificado)
// Para um favicon ICO real, seria necessário uma biblioteca específica
// Por enquanto, vamos usar o SVG como fallback
console.log('Favicon SVG criado com sucesso!');

// Também vamos criar um apple-touch-icon
const appleTouchIcon = `<svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="20" fill="#2563eb"/>
  <text x="90" y="110" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="60" font-weight="bold">VP</text>
  <circle cx="90" cy="60" r="15" fill="#f97316"/>
</svg>`;

fs.writeFileSync(path.join(__dirname, 'public', 'apple-touch-icon.png'), appleTouchIcon);
console.log('Apple touch icon criado!');