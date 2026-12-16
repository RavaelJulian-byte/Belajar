import fs from 'fs';

const existing = await import('../data/matkul/pkk.js');

// Keep ONLY uas_pkk (50 questions from today's Kisi-Kisi & Rangkuman Lengkap COM60016)
const cleanBankSoal = {
  uas_pkk: existing.BANK_SOAL.uas_pkk
};

const cleanModuleNames = {
  uas_pkk: "🎓 Prediksi UAS PKK (50 Soal - Sesuai Kisi-Kisi)"
};

// Keep ONLY DIKTAT from today's Rangkuman Lengkap COM60016 (9 Modules)
const cleanDiktat = [
  {
    title: "Modul 1 (PKK-00): Etika Akademik, Presensi & Strategi Belajar PFR",
    points: [
      "Bobot Penilaian COM60016: Studi Kasus (40%), Tugas Individu (20%), Aktivitas Partisipatif (15%), UAS (15%), UTS (10%).",
      "Presensi minimal 80% (maks. absen 2x untuk MK 2–3 SKS); kurang dari 80% otomatis nilai E.",
      "Prinsip PFR (1 SKS = 170 menit/minggu): 60 menit Preview (belajar mandiri), 50 menit Focus (di kelas), 60 menit Review (penugasan).",
      "Kecurangan Akademik: menyontek, copy-paste tanpa kutipan, self-plagiarism (daur ulang tugas lama), ghostwriting (joki), patchwork, manipulasi referensi."
    ]
  },
  {
    title: "Modul 2 (PKK-01-26): Evolusi Komputasi, Disiplin & KKNI",
    points: [
      "Siklus Komputasi: Data/Input → Algoritma/Proses → Program/Output.",
      "5 Generasi Komputer: Gen 1 (Vacuum Tube: ENIAC, EDVAC), Gen 2 (Transistor), Gen 3 (IC), Gen 4 (Mikroprosesor), Gen 5 (AI & Kuantum).",
      "Post-1990s: pemisahan CS (teoretis) vs SE (rekayasa perangkat lunak sistematis), serta IS (demand/organisasi) vs IT (supply/infrastruktur).",
      "KKNI (Perpres No. 8 Tahun 2012): kepanjangan Kerangka Kualifikasi Nasional Indonesia, terdiri dari 9 jenjang; lulusan S1 berada di Level 6."
    ]
  },
  {
    title: "Modul 3 (PKK-03): Hardskill, BoK & Profesi Bidang IT",
    points: [
      "Disiplin Keilmuan (objek kajian & epistemologi) vs Body of Knowledge / BoK (kumpulan standar area pengetahuan & praktik komputasi seperti SWEBOK, CS BoK, CyBOK).",
      "Area Pengetahuan Computing: Algoritma, Struktur Data (Stack LIFO, Queue FIFO), Sistem Operasi, Jaringan Komputer, Basis Data, Kecerdasan Buatan.",
      "Profesi IT: Database Administrator (mengelola, mengamankan, optimasi & backup basis data) & System Analyst (menganalisis kebutuhan pengguna menjadi spesifikasi sistem)."
    ]
  },
  {
    title: "Modul 4 & 5 (PKK-05 s.d. 07): Softskill & Thinking Systems",
    points: [
      "4C Learning Skills: Critical Thinking, Creativity, Collaboration, Communication. Life Skills (FLIPS): Flexibility, Leadership, Initiative, Productivity, Social Skills.",
      "Computational Thinking (4 Pilar): Decomposition (memecah masalah), Pattern Recognition (mengenali pola), Abstraction (menyaring detail relevan), Algorithm Design (langkah logis).",
      "System Thinking: melihat elemen yang saling berinteraksi menuju tujuan, hubungan antarkomponen, dan Feedback Loop sebab-akibat.",
      "Critical Thinking: menganalisis akar masalah sebelum merancang solusi, serta mengevaluasi alternatif berdasarkan manfaat, biaya total, risiko, dan keberlanjutan."
    ]
  },
  {
    title: "Modul 6 & 7 (PKK26-09 & 10): Literasi Digital, Privasi & Social Engineering",
    points: [
      "Digital Literacy (mengakses, mengevaluasi, membuat, mengomunikasikan informasi), Information Literacy, dan Digital Citizenship.",
      "Social Engineering: manipulasi psikologis agar korban membocorkan informasi/tindakan; Pretexting (identitas/skenario palsu, misal mengaku petugas meminta OTP).",
      "Phishing: selalu abaikan tautan mencurigakan dan verifikasi melalui kanal resmi.",
      "Data Minimization (UU PDP): hanya mengumpulkan data yang relevan dan diperlukan sesuai tujuan pengolahan informasi."
    ]
  },
  {
    title: "Modul 8 & 9 (PKK26-11 & 12): Emerging Tech & Career Planning",
    points: [
      "Emerging Tech: AI (pengenalan pola, bahasa, keputusan), IoT (perangkat fisik terhubung), Cloud Computing (sumber daya fleksibel), Big Data 3V (Volume, Variety, Velocity), Blockchain (distributed ledger), Cybersecurity (CIA Triad).",
      "Etika AI: evaluasi data/model, pengujian bias, dan pengawasan manusia (human-in-the-loop).",
      "Future Job Profile & Career Planning: Hard Skills (teknis) + Soft Skills (perilaku/interpersonal); roadmap Data Scientist, Cybersecurity Analyst, dan Software Engineer."
    ]
  }
];

const out = `export const BANK_SOAL = ${JSON.stringify(cleanBankSoal, null, 2)};\nexport const MODULE_NAMES = ${JSON.stringify(cleanModuleNames, null, 2)};\nexport const DIKTAT = ${JSON.stringify(cleanDiktat, null, 2)};\n`;

fs.writeFileSync('data/matkul/pkk.js', out);
console.log('Cleaned data/matkul/pkk.js: only today\'s 50 UAS PKK questions + 6-part COM60016 DIKTAT!');
