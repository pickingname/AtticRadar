const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, '..', 'index.css');
const jsFile = path.join(__dirname, '..', 'dist', 'bundle.js');
const outputFile = path.join(__dirname, 'size.txt');

const sizes = {
  [path.basename(cssFile)]: fs.statSync(cssFile).size,
  [path.basename(jsFile)]: fs.statSync(jsFile).size,
};

fs.writeFileSync(outputFile, `${JSON.stringify(sizes)}\n`);
console.log(`File sizes written to ${outputFile}.`);
