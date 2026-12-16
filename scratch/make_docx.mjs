import fs from 'fs';
import path from 'path';

const buildDir = 'scratch/docx_build';
fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(path.join(buildDir, '_rels'), { recursive: true });
fs.mkdirSync(path.join(buildDir, 'word'), { recursive: true });

// 1. [Content_Types].xml
const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

// 2. _rels/.rels
const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function pTitle(text) {
  return `<w:p>
    <w:pPr><w:spacing w:before="0" w:after="40"/></w:pPr>
    <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="00036E"/><w:sz w:val="30"/></w:rPr><w:t>${esc(text)}</w:t></w:r>
  </w:p>`;
}

function pSub(text) {
  return `<w:p>
    <w:pPr><w:spacing w:before="0" w:after="120"/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="0055CB"/></w:pBdr></w:pPr>
    <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr><w:t>${esc(text)}</w:t></w:r>
  </w:p>`;
}

function sectionBox(heading, lines) {
  const rows = lines.map((line, i) => {
    const isLast = i === lines.length - 1;
    const boldIdx = line.indexOf(':');
    let runs = '';
    if (boldIdx > 0 && boldIdx < 36) {
      const label = line.slice(0, boldIdx + 1);
      const rest = line.slice(boldIdx + 1);
      runs = `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="00174F"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(label)}</w:t></w:r>` +
             `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="111111"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(rest)}</w:t></w:r>`;
    } else {
      runs = `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="111111"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(line)}</w:t></w:r>`;
    }
    return `<w:p><w:pPr><w:spacing w:before="15" w:after="${isLast ? 30 : 20}" w:line="230" w:lineRule="auto"/></w:pPr>${runs}</w:p>`;
  }).join('');

  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="10466" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:left w:val="single" w:sz="12" w:space="0" w:color="0055CB"/>
        <w:bottom w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:right w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="70" w:type="dxa"/><w:left w:w="120" w:type="dxa"/>
        <w:bottom w:w="70" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tr>
      <w:tc>
        <w:tcPr><w:tcW w:w="10466" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FBFF"/></w:tcPr>
        <w:p>
          <w:pPr><w:spacing w:before="0" w:after="40"/></w:pPr>
          <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="00036E"/><w:sz w:val="20"/></w:rPr><w:t>${esc(heading)}</w:t></w:r>
        </w:p>
        ${rows}
      </w:tc>
    </w:tr>
  </w:tbl>
  <w:p><w:pPr><w:spacing w:before="0" w:after="70"/></w:pPr></w:p>`;
}

const sections = [
  sectionBox('1. PENCACAHAN & KOMBINATORIKA', [
    '• Kaidah Perkalian (Filling Slots): Jika tahap 1 ada k₁ cara dan tahap 2 ada k₂ cara → total = k₁ × k₂ cara. Isi slot bersyarat lebih dulu (mis. digit satuan genap/ganjil).',
    '• Permutasi (URUTAN PENTING — jabatan/kode): P(n, r) = n! / (n - r)!',
    '• Permutasi Unsur Sama: P = n! / (n₁! · n₂! · ... · nₖ!)   |   Permutasi Siklis (melingkar): Psiklis = (n - 1)!   (jika 2 orang berdampingan, ikat jadi 1 blok × 2!).',
    '• Kombinasi (URUTAN BEBAS — tim/delegasi): C(n, r) = n! / [ r! · (n - r)! ]'
  ]),
  sectionBox('2. TEORI PELUANG', [
    '• Peluang Dasar & Komplemen: P(A) = n(A) / n(S)   |   P(A\') = 1 - P(A)   |   0 ≤ P(A) ≤ 1.',
    '• Aturan Penjumlahan: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).   Jika Saling Lepas (disjoint): P(A ∩ B) = 0 → P(A ∪ B) = P(A) + P(B).',
    '• Kejadian Saling Bebas (Independen): P(A ∩ B) = P(A) × P(B).   (Ciri: pengambilan DENGAN pengembalian, atau 2 kejadian tidak saling memengaruhi).',
    '• Peluang Bersyarat: P(A | B) = P(A ∩ B) / P(B)   →   P(A ∩ B) = P(B) × P(A | B)   (untuk pengambilan TANPA pengembalian berturut-turut).'
  ]),
  sectionBox('3. TEOREMA BAYES', [
    '• Hukum Peluang Total: P(B) = Σ [ P(Aⱼ) · P(B | Aⱼ) ] = P(A₁)·P(B|A₁) + P(A₂)·P(B|A₂) + ... + P(Aₙ)·P(B|Aₙ).',
    '• Rumus Bayes (Posterior): P(Aᵢ | B) = [ P(Aᵢ) · P(B | Aᵢ) ] / P(B).',
    '• Langkah Hitung Cepat: (1) Kalikan tiap prior × likelihood tiap cabang; (2) Jumlahkan semua hasil cabang menjadi penyebut P(B); (3) Bagi nilai cabang yang ditanya dengan P(B).'
  ]),
  sectionBox('4. REGRESI LINIER SEDERHANA (Ŷ = a + bX) — METODE OLS', [
    '• Koefisien Arah (Slope): b = [ n·ΣXY - (ΣX)(ΣY) ] / [ n·ΣX² - (ΣX)² ].   (Tanda + berarti searah; tanda - berarti berlawanan).',
    '• Konstanta (Intersep): a = (ΣY - b·ΣX) / n   atau   a = Ȳ - b·X̄.   (a = prediksi Y saat X = 0; b = perubahan Y tiap X naik 1 satuan).',
    '• Langkah Tabel Bantu Kalkulator: Buat 5 kolom (X, Y, X², Y², XY), jumlahkan tiap kolom ke bawah → dapat n, ΣX, ΣY, ΣX², ΣY², ΣXY sebelum masuk rumus.'
  ]),
  sectionBox('5. KORELASI & KOEFISIEN DETERMINASI', [
    '• Korelasi Pearson (r): r = [ n·ΣXY - (ΣX)(ΣY) ] / √( [ n·ΣX² - (ΣX)² ] · [ n·ΣY² - (ΣY)² ] ).',
    '• Rentang & Kekuatan (-1 ≤ r ≤ +1): 0,00–0,19 sangat lemah | 0,20–0,39 lemah | 0,40–0,59 sedang | 0,60–0,79 kuat | 0,80–1,00 sangat kuat.',
    '• Koefisien Determinasi (R²): R² = r² × 100%  (persentase variasi Y yang dijelaskan oleh X; sisanya 100% - R² dijelaskan faktor lain).',
    '• Korelasi Peringkat Spearman (ρ): ρ = 1 - [ 6 · Σdᵢ² ] / [ n(n² - 1) ],   di mana dᵢ = selisih ranking Xᵢ dan Yᵢ.'
  ])
];

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${pTitle('CHEAT SHEET UAS — STATISTIKA & TEORI PELUANG (STP)')}
    ${pSub('Ketentuan Ujian: Open 1 Lembar A4 · Boleh Kalkulator (Non-HP) · 5 Soal Essay (Kombinatorika, Peluang, Bayes, Regresi, Korelasi)')}
    ${sections.join('\n')}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="620" w:right="720" w:bottom="620" w:left="720" w:header="360" w:footer="360" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

fs.writeFileSync(path.join(buildDir, '[Content_Types].xml'), contentTypes);
fs.writeFileSync(path.join(buildDir, '_rels', '.rels'), rels);
fs.writeFileSync(path.join(buildDir, 'word', 'document.xml'), documentXml);
console.log('OOXML files written cleanly!');
