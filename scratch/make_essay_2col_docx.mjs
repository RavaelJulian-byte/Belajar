import fs from 'fs';
import path from 'path';

const stp = await import('../data/matkul/statprob.js');
const essays = stp.BANK_SOAL.uas_stp_essay;

const buildDir = 'scratch/docx_essay_build';
fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(path.join(buildDir, '_rels'), { recursive: true });
fs.mkdirSync(path.join(buildDir, 'word'), { recursive: true });

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function p(text, { bold = false, color = '111111', sz = '14', before = '10', after = '20', line = '205' } = {}) {
  return `<w:p>
    <w:pPr><w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/></w:pPr>
    <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${bold ? '<w:b/>' : ''}<w:color w:val="${color}"/><w:sz w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r>
  </w:p>`;
}

function renderEssayBlock(q, idx) {
  let xml = p(`${idx + 1}. ${q.topic.replace(/^Butir \d+ · /, '')}`, {
    bold: true, color: '00036E', sz: '16', before: idx === 0 || idx === 3 ? '0' : '70', after: '18'
  });

  const qLines = q.question.split('\n').filter(l => !l.startsWith('[Soal Essay'));
  qLines.forEach((line, li) => {
    xml += p(line, { bold: li === 0, color: '111111', sz: '14', before: '0', after: '12', line: '200' });
  });

  const expLines = q.explanation
    .replace(/📌 /g, '')
    .replace(/🎯 /g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);

  expLines.forEach(line => {
    const isKey = line.startsWith('Kunci Jawaban') || line.startsWith('Langkah Penyelesaian');
    xml += p(line, {
      bold: isKey,
      color: isKey ? '0055CB' : '222222',
      sz: '13',
      before: isKey ? '16' : '0',
      after: '10',
      line: '195'
    });
  });
  return xml;
}

const leftColXml = [0, 1, 2].map(i => renderEssayBlock(essays[i], i)).join('\n');
const rightColXml = [3, 4].map(i => renderEssayBlock(essays[i], i)).join('\n');

const headerXml = `<w:p>
  <w:pPr><w:spacing w:before="0" w:after="15"/></w:pPr>
  <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="00036E"/><w:sz w:val="22"/></w:rPr><w:t>PREDIKSI 5 SOAL ESSAY UAS STP — SOAL, JAWABAN &amp; PEMBAHASAN</w:t></w:r>
</w:p>
<w:p>
  <w:pPr><w:spacing w:before="0" w:after="70"/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="0055CB"/></w:pBdr></w:pPr>
  <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="475569"/><w:sz w:val="15"/></w:rPr><w:t>Open 1 Lembar A4 · Kalkulator (Non-HP) · Kombinatorika, Teori Peluang, Teorema Bayes, Regresi Linier, Korelasi</w:t></w:r>
</w:p>`;

// 1-row, 2-column table dividing the page cleanly into Left (5450 dxa) and Right (5450 dxa)
const twoColTable = `<w:tbl>
  <w:tblPr>
    <w:tblW w:w="10906" w:type="dxa"/>
    <w:tblBorders>
      <w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>
      <w:insideH w:val="none"/>
      <w:insideV w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
    </w:tblBorders>
    <w:tblCellMar>
      <w:top w:w="0" w:type="dxa"/><w:left w:w="110" w:type="dxa"/>
      <w:bottom w:w="0" w:type="dxa"/><w:right w:w="110" w:type="dxa"/>
    </w:tblCellMar>
  </w:tblPr>
  <w:tr>
    <w:tc>
      <w:tcPr><w:tcW w:w="5453" w:type="dxa"/><w:vAlign w:val="top"/></w:tcPr>
      ${leftColXml}
    </w:tc>
    <w:tc>
      <w:tcPr><w:tcW w:w="5453" w:type="dxa"/><w:vAlign w:val="top"/></w:tcPr>
      ${rightColXml}
    </w:tc>
  </w:tr>
</w:tbl>`;

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${headerXml}
    ${twoColTable}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="450" w:right="500" w:bottom="450" w:left="500" w:header="200" w:footer="200" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

fs.writeFileSync(path.join(buildDir, '[Content_Types].xml'), contentTypes);
fs.writeFileSync(path.join(buildDir, '_rels', '.rels'), rels);
fs.writeFileSync(path.join(buildDir, 'word', 'document.xml'), documentXml);
console.log('Clean 2-column table OOXML generated!');
