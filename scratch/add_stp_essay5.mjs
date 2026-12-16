import fs from 'fs';

const stp = await import('../data/matkul/statprob.js');

const essay5 = [
  {
    id: "uas_stp_essay_1",
    type: "essay",
    topic: "Butir 1 · Pencacahan dan Kombinatorika",
    question: "[Soal Essay 1 - Pencacahan & Kombinatorika]\nDari 8 mahasiswa Teknik Informatika dan 6 mahasiswa Sistem Informasi akan dibentuk tim riset beranggotakan 5 orang.\na) Berapa banyak cara membentuk tim jika anggota tim bebas tanpa syarat prodi?\nb) Berapa banyak cara membentuk tim jika harus terdiri dari 3 mahasiswa TI dan 2 mahasiswa SI?\nc) Dari 5 orang yang sudah terpilih, akan dipilih 1 Ketua, 1 Sekretaris, dan 1 Bendahara. Berapa banyak susunan pengurus yang mungkin?",
    code: "// Data: 8 TI, 6 SI (Total = 14) | Pilih 5 anggota tim | Lalu pilih 3 jabatan berbeda",
    options: ["Tandai sudah dikerjakan & lihat kunci pembahasan"],
    correct: 0,
    explanation: "📌 Langkah Penyelesaian Essay Butir 1:\n\na) Tim bebas (5 dari 14 orang, urutan tidak diperhatikan → Kombinasi):\nC(14, 5) = 14! / (5! · 9!) = (14 × 13 × 12 × 11 × 10) / (5 × 4 × 3 × 2 × 1) = 2.002 cara.\n\nb) 3 TI dan 2 SI (Kaidah Perkalian + Kombinasi):\n• Pilih 3 dari 8 TI: C(8, 3) = (8 × 7 × 6) / 6 = 56 cara.\n• Pilih 2 dari 6 SI: C(6, 2) = (6 × 5) / 2 = 15 cara.\n• Total = 56 × 15 = 840 cara.\n\nc) Memilih 3 jabatan dari 5 anggota terpilih (urutan diperhatikan → Permutasi):\nP(5, 3) = 5! / (5 - 3)! = 5 × 4 × 3 = 60 susunan.\n\n🎯 Kunci Jawaban Akhir:\na) 2.002 cara | b) 840 cara | c) 60 susunan."
  },
  {
    id: "uas_stp_essay_2",
    type: "essay",
    topic: "Butir 2 · Teori Peluang",
    question: "[Soal Essay 2 - Teori Peluang]\nDalam sebuah kotak terdapat 6 komponen kategori A (baik) dan 4 komponen kategori B (perlu kalibrasi). Diambil 2 komponen secara acak.\na) Jika pengambilan dilakukan sekaligus (tanpa pengembalian), hitung peluang terambil 1 komponen A dan 1 komponen B!\nb) Jika pengambilan dilakukan satu per satu DENGAN pengembalian, hitung peluang kedua komponen yang terambil adalah kategori B!\nc) Diketahui peluang server error pada hari hujan P(E) = 0,25 dan peluang gangguan listrik P(L) = 0,15. Jika keduanya saling bebas (independen), berapakah peluang minimal salah satu gangguan terjadi P(E ∪ L)?",
    code: "// Kotak: 6 A, 4 B (Total 10) | Kejadian independen: P(E)=0.25, P(L)=0.15",
    options: ["Tandai sudah dikerjakan & lihat kunci pembahasan"],
    correct: 0,
    explanation: "📌 Langkah Penyelesaian Essay Butir 2:\n\na) 1 A dan 1 B sekaligus (Kombinasi):\n• n(S) = C(10, 2) = 45.\n• n(1A, 1B) = C(6, 1) × C(4, 1) = 6 × 4 = 24.\n• P = 24 / 45 = 8 / 15 ≈ 0,5333.\n\nb) Kedua komponen B dengan pengembalian (Saling Bebas):\n• P(B₁) = 4/10 = 0,4 ; P(B₂) = 4/10 = 0,4.\n• P(B₁ ∩ B₂) = 0,4 × 0,4 = 0,16 (4/25).\n\nc) P(E ∪ L) untuk kejadian saling bebas:\n• P(E ∩ L) = P(E) × P(L) = 0,25 × 0,15 = 0,0375.\n• P(E ∪ L) = P(E) + P(L) - P(E ∩ L) = 0,25 + 0,15 - 0,0375 = 0,3625.\n\n🎯 Kunci Jawaban Akhir:\na) 8/15 (0,5333) | b) 0,16 | c) 0,3625."
  },
  {
    id: "uas_stp_essay_3",
    type: "essay",
    topic: "Butir 3 · Teorema Bayes",
    question: "[Soal Essay 3 - Teorema Bayes]\nSuatu perusahaan logistik menggunakan 3 armada pengiriman: Armada I (45% total paket), Armada II (35% total paket), dan Armada III (20% total paket). Persentase keterlambatan masing-masing armada adalah 2% untuk Armada I, 4% untuk Armada II, dan 7% untuk Armada III.\na) Hitunglah peluang total sebuah paket yang dipilih secara acak mengalami keterlambatan!\nb) Jika seorang pelanggan melapor paketnya TERLAMBAT, berapakah peluang paket tersebut dikirim melalui Armada III?",
    code: "// P(A1)=0.45, P(T|A1)=0.02 | P(A2)=0.35, P(T|A2)=0.04 | P(A3)=0.20, P(T|A3)=0.07",
    options: ["Tandai sudah dikerjakan & lihat kunci pembahasan"],
    correct: 0,
    explanation: "📌 Langkah Penyelesaian Essay Butir 3:\n\na) Hitung Peluang Total Keterlambatan P(T):\n• P(A₁ ∩ T) = 0,45 × 0,02 = 0,0090\n• P(A₂ ∩ T) = 0,35 × 0,04 = 0,0140\n• P(A₃ ∩ T) = 0,20 × 0,07 = 0,0140\n• P(T) = 0,0090 + 0,0140 + 0,0140 = 0,0370 (3,70%).\n\nb) Peluang Posterior P(A₃ | T) dengan Teorema Bayes:\nP(A₃ | T) = P(A₃ ∩ T) / P(T) = 0,0140 / 0,0370 = 14 / 37 ≈ 0,3784 (37,84%).\n\n🎯 Kunci Jawaban Akhir:\na) P(T) = 0,0370 (3,70%) | b) P(A₃ | T) = 0,3784 (37,84%)."
  },
  {
    id: "uas_stp_essay_4",
    type: "essay",
    topic: "Butir 4 · Regresi Linier Sederhana",
    question: "[Soal Essay 4 - Regresi Linier Sederhana]\nSebuah studi mengamati hubungan antara jumlah RAM laptop dalam GB (X) dan kecepatan kompilasi proyek dalam detik (Y) dari 5 laptop:\nData (X, Y): (4, 52), (8, 42), (12, 34), (16, 24), (20, 18).\na) Buatlah tabel bantu ΣX, ΣY, ΣX², dan ΣXY!\nb) Tentukan persamaan garis regresi linier sederhana Ŷ = a + bX dengan metode kuadrat terkecil (OLS)!\nc) Prediksikan waktu kompilasi (Ŷ) jika digunakan laptop dengan RAM 24 GB!",
    code: "// Data (X,Y): (4,52), (8,42), (12,34), (16,24), (20,18) | n = 5",
    options: ["Tandai sudah dikerjakan & lihat kunci pembahasan"],
    correct: 0,
    explanation: "📌 Langkah Penyelesaian Essay Butir 4:\n\na) Tabel Bantu:\n• (4, 52) → X²=16, XY=208\n• (8, 42) → X²=64, XY=336\n• (12, 34) → X²=144, XY=408\n• (16, 24) → X²=256, XY=384\n• (20, 18) → X²=400, XY=360\nTotal: n = 5, ΣX = 60, ΣY = 170, ΣX² = 880, ΣXY = 1696.\n\nb) Menghitung Slope (b) dan Intersep (a):\n• b = [5(1696) - 60(170)] / [5(880) - 60²] = [8480 - 10200] / [4400 - 3600] = -1720 / 800 = -2,15\n• a = (170 - (-2,15)(60)) / 5 = (170 + 129) / 5 = 299 / 5 = 59,8\n• Persamaan Regresi: Ŷ = 59,8 - 2,15X.\n\nc) Prediksi untuk X = 24 GB:\nŶ = 59,8 - 2,15(24) = 59,8 - 51,6 = 8,2 detik.\n\n🎯 Kunci Jawaban Akhir:\na) ΣX=60, ΣY=170, ΣX²=880, ΣXY=1696 | b) Ŷ = 59,8 - 2,15X | c) 8,2 detik."
  },
  {
    id: "uas_stp_essay_5",
    type: "essay",
    topic: "Butir 5 · Korelasi Pearson & Determinasi",
    question: "[Soal Essay 5 - Korelasi]\nMenggunakan data pada Soal Essay 4 (n = 5, ΣX = 60, ΣY = 170, ΣX² = 880, ΣXY = 1696), serta diketahui ΣY² = 6524:\na) Hitunglah koefisien korelasi Pearson (r)!\nb) Jelaskan arah dan kekuatan hubungan antara kapasitas RAM (X) dan waktu kompilasi (Y)!\nc) Hitunglah koefisien determinasi (R²) dan berikan interpretasinya!",
    code: "// n=5 | ΣX=60, ΣY=170, ΣX²=880, ΣY²=6524, ΣXY=1696",
    options: ["Tandai sudah dikerjakan & lihat kunci pembahasan"],
    correct: 0,
    explanation: "📌 Langkah Penyelesaian Essay Butir 5:\n\na) Koefisien Korelasi Pearson (r):\n• Pembilang = 5(1696) - 60(170) = 8480 - 10200 = -1720\n• Bagian X = 5(880) - 60² = 4400 - 3600 = 800\n• Bagian Y = 5(6524) - 170² = 32620 - 28900 = 3720\n• Penyebut = √(800 × 3720) = √2976000 ≈ 1725,1087\n• r = -1720 / 1725,1087 ≈ -0,9970.\n\nb) Interpretasi:\nNilai r = -0,9970 menunjukkan korelasi NEGATIF SANGAT KUAT: semakin besar RAM laptop (X), waktu kompilasi (Y) semakin singkat secara linier.\n\nc) Koefisien Determinasi (R²):\nR² = (-0,9970)² × 100% ≈ 99,41%.\nArtinya, 99,41% variasi waktu kompilasi dijelaskan oleh kapasitas RAM melalui model regresi linier, dan 0,59% sisanya dipengaruhi faktor lain.\n\n🎯 Kunci Jawaban Akhir:\na) r ≈ -0,9970 | b) Korelasi negatif sangat kuat | c) R² ≈ 99,41%."
  }
];

// Verify Essay 4 & 5 arithmetic in JS
{
  const X = [4, 8, 12, 16, 20], Y = [52, 42, 34, 24, 18], n = 5;
  const sX = X.reduce((a, b) => a + b, 0);
  const sY = Y.reduce((a, b) => a + b, 0);
  const sX2 = X.reduce((a, b) => a + b * b, 0);
  const sY2 = Y.reduce((a, b) => a + b * b, 0);
  const sXY = X.reduce((a, x, i) => a + x * Y[i], 0);
  const b = (n * sXY - sX * sY) / (n * sX2 - sX * sX);
  const a = (sY - b * sX) / n;
  const r = (n * sXY - sX * sY) / Math.sqrt((n * sX2 - sX * sX) * (n * sY2 - sY * sY));
  const r2 = (r * r * 100).toFixed(2);
  console.log('Verified Essay 4 & 5:', { sX, sY, sX2, sY2, sXY, b, a, pred24: a + b * 24, r: r.toFixed(4), r2 });
}

const newBankSoal = {
  uas_stp_essay: essay5,
  ...stp.BANK_SOAL
};

const newModuleNames = {
  uas_stp_essay: "📝 Prediksi 5 Soal Essay UAS STP",
  ...stp.MODULE_NAMES
};

const out = `export const BANK_SOAL = ${JSON.stringify(newBankSoal, null, 2)};\nexport const MODULE_NAMES = ${JSON.stringify(newModuleNames, null, 2)};\nexport const DIKTAT = ${JSON.stringify(stp.DIKTAT, null, 2)};\n`;
fs.writeFileSync('data/matkul/statprob.js', out);
console.log('Added uas_stp_essay (5 pure essay questions) to data/matkul/statprob.js!');
