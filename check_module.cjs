// Use pdfjs-dist from pdf-parse worker bundle
// The pdf-parse package bundles pdfjs internally - let's check the source
const fs = require('fs');
const pdfParsePkg = require('./node_modules/pdf-parse/package.json');
console.log('version:', pdfParsePkg.version);
console.log('main:', pdfParsePkg.main);
console.log('exports:', JSON.stringify(pdfParsePkg.exports, null, 2));
