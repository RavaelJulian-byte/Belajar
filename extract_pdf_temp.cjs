const { PDFParse } = require('./node_modules/pdf-parse');
const fs = require('fs');

const pdfPath = 'C:/Users/Ravael/.gemini/antigravity/brain/54ac858e-f8e6-4680-b627-67e6aa5053a2/.user_uploaded/media_1796049391197_97e53643.pdf';
const outPath = 'C:/Users/Ravael/.gemini/antigravity/brain/54ac858e-f8e6-4680-b627-67e6aa5053a2/scratch/pdf_uas.txt';

const buf = fs.readFileSync(pdfPath);
const dataArray = new Uint8Array(buf);

// Constructor takes LoadParameters (data or url)
const parser = new PDFParse({ data: dataArray, verbosity: 0 });

parser.getText({ lineEnforce: true, cellSeparator: ' ', pageJoiner: '\n--- PAGE ---\n' }).then(result => {
  const text = result.text;
  fs.writeFileSync(outPath, text, 'utf8');
  console.log('Pages:', result.pages.length);
  console.log(text);
}).catch(e => console.error('Error:', e.message));
