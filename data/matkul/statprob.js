export const BANK_SOAL = {
  "uas_stp_essay": [
    {
      "id": "uas_stp_essay_1",
      "type": "essay",
      "topic": "Butir 1 · Pencacahan dan Kombinatorika",
      "question": "[Soal Essay 1 - Pencacahan & Kombinatorika]\nDari 8 mahasiswa Teknik Informatika dan 6 mahasiswa Sistem Informasi akan dibentuk tim riset beranggotakan 5 orang.\na) Berapa banyak cara membentuk tim jika anggota tim bebas tanpa syarat prodi?\nb) Berapa banyak cara membentuk tim jika harus terdiri dari 3 mahasiswa TI dan 2 mahasiswa SI?\nc) Dari 5 orang yang sudah terpilih, akan dipilih 1 Ketua, 1 Sekretaris, dan 1 Bendahara. Berapa banyak susunan pengurus yang mungkin?",
      "code": "// Data: 8 TI, 6 SI (Total = 14) | Pilih 5 anggota tim | Lalu pilih 3 jabatan berbeda",
      "options": [
        "Tandai sudah dikerjakan & lihat kunci pembahasan"
      ],
      "correct": 0,
      "explanation": "📌 Langkah Penyelesaian Essay Butir 1:\n\na) Tim bebas (5 dari 14 orang, urutan tidak diperhatikan → Kombinasi):\nC(14, 5) = 14! / (5! · 9!) = (14 × 13 × 12 × 11 × 10) / (5 × 4 × 3 × 2 × 1) = 2.002 cara.\n\nb) 3 TI dan 2 SI (Kaidah Perkalian + Kombinasi):\n• Pilih 3 dari 8 TI: C(8, 3) = (8 × 7 × 6) / 6 = 56 cara.\n• Pilih 2 dari 6 SI: C(6, 2) = (6 × 5) / 2 = 15 cara.\n• Total = 56 × 15 = 840 cara.\n\nc) Memilih 3 jabatan dari 5 anggota terpilih (urutan diperhatikan → Permutasi):\nP(5, 3) = 5! / (5 - 3)! = 5 × 4 × 3 = 60 susunan.\n\n🎯 Kunci Jawaban Akhir:\na) 2.002 cara | b) 840 cara | c) 60 susunan."
    },
    {
      "id": "uas_stp_essay_2",
      "type": "essay",
      "topic": "Butir 2 · Teori Peluang",
      "question": "[Soal Essay 2 - Teori Peluang]\nDalam sebuah kotak terdapat 6 komponen kategori A (baik) dan 4 komponen kategori B (perlu kalibrasi). Diambil 2 komponen secara acak.\na) Jika pengambilan dilakukan sekaligus (tanpa pengembalian), hitung peluang terambil 1 komponen A dan 1 komponen B!\nb) Jika pengambilan dilakukan satu per satu DENGAN pengembalian, hitung peluang kedua komponen yang terambil adalah kategori B!\nc) Diketahui peluang server error pada hari hujan P(E) = 0,25 dan peluang gangguan listrik P(L) = 0,15. Jika keduanya saling bebas (independen), berapakah peluang minimal salah satu gangguan terjadi P(E ∪ L)?",
      "code": "// Kotak: 6 A, 4 B (Total 10) | Kejadian independen: P(E)=0.25, P(L)=0.15",
      "options": [
        "Tandai sudah dikerjakan & lihat kunci pembahasan"
      ],
      "correct": 0,
      "explanation": "📌 Langkah Penyelesaian Essay Butir 2:\n\na) 1 A dan 1 B sekaligus (Kombinasi):\n• n(S) = C(10, 2) = 45.\n• n(1A, 1B) = C(6, 1) × C(4, 1) = 6 × 4 = 24.\n• P = 24 / 45 = 8 / 15 ≈ 0,5333.\n\nb) Kedua komponen B dengan pengembalian (Saling Bebas):\n• P(B₁) = 4/10 = 0,4 ; P(B₂) = 4/10 = 0,4.\n• P(B₁ ∩ B₂) = 0,4 × 0,4 = 0,16 (4/25).\n\nc) P(E ∪ L) untuk kejadian saling bebas:\n• P(E ∩ L) = P(E) × P(L) = 0,25 × 0,15 = 0,0375.\n• P(E ∪ L) = P(E) + P(L) - P(E ∩ L) = 0,25 + 0,15 - 0,0375 = 0,3625.\n\n🎯 Kunci Jawaban Akhir:\na) 8/15 (0,5333) | b) 0,16 | c) 0,3625."
    },
    {
      "id": "uas_stp_essay_3",
      "type": "essay",
      "topic": "Butir 3 · Teorema Bayes",
      "question": "[Soal Essay 3 - Teorema Bayes]\nSuatu perusahaan logistik menggunakan 3 armada pengiriman: Armada I (45% total paket), Armada II (35% total paket), dan Armada III (20% total paket). Persentase keterlambatan masing-masing armada adalah 2% untuk Armada I, 4% untuk Armada II, dan 7% untuk Armada III.\na) Hitunglah peluang total sebuah paket yang dipilih secara acak mengalami keterlambatan!\nb) Jika seorang pelanggan melapor paketnya TERLAMBAT, berapakah peluang paket tersebut dikirim melalui Armada III?",
      "code": "// P(A1)=0.45, P(T|A1)=0.02 | P(A2)=0.35, P(T|A2)=0.04 | P(A3)=0.20, P(T|A3)=0.07",
      "options": [
        "Tandai sudah dikerjakan & lihat kunci pembahasan"
      ],
      "correct": 0,
      "explanation": "📌 Langkah Penyelesaian Essay Butir 3:\n\na) Hitung Peluang Total Keterlambatan P(T):\n• P(A₁ ∩ T) = 0,45 × 0,02 = 0,0090\n• P(A₂ ∩ T) = 0,35 × 0,04 = 0,0140\n• P(A₃ ∩ T) = 0,20 × 0,07 = 0,0140\n• P(T) = 0,0090 + 0,0140 + 0,0140 = 0,0370 (3,70%).\n\nb) Peluang Posterior P(A₃ | T) dengan Teorema Bayes:\nP(A₃ | T) = P(A₃ ∩ T) / P(T) = 0,0140 / 0,0370 = 14 / 37 ≈ 0,3784 (37,84%).\n\n🎯 Kunci Jawaban Akhir:\na) P(T) = 0,0370 (3,70%) | b) P(A₃ | T) = 0,3784 (37,84%)."
    },
    {
      "id": "uas_stp_essay_4",
      "type": "essay",
      "topic": "Butir 4 · Regresi Linier Sederhana",
      "question": "[Soal Essay 4 - Regresi Linier Sederhana]\nSebuah studi mengamati hubungan antara jumlah RAM laptop dalam GB (X) dan kecepatan kompilasi proyek dalam detik (Y) dari 5 laptop:\nData (X, Y): (4, 52), (8, 42), (12, 34), (16, 24), (20, 18).\na) Buatlah tabel bantu ΣX, ΣY, ΣX², dan ΣXY!\nb) Tentukan persamaan garis regresi linier sederhana Ŷ = a + bX dengan metode kuadrat terkecil (OLS)!\nc) Prediksikan waktu kompilasi (Ŷ) jika digunakan laptop dengan RAM 24 GB!",
      "code": "// Data (X,Y): (4,52), (8,42), (12,34), (16,24), (20,18) | n = 5",
      "options": [
        "Tandai sudah dikerjakan & lihat kunci pembahasan"
      ],
      "correct": 0,
      "explanation": "📌 Langkah Penyelesaian Essay Butir 4:\n\na) Tabel Bantu:\n• (4, 52) → X²=16, XY=208\n• (8, 42) → X²=64, XY=336\n• (12, 34) → X²=144, XY=408\n• (16, 24) → X²=256, XY=384\n• (20, 18) → X²=400, XY=360\nTotal: n = 5, ΣX = 60, ΣY = 170, ΣX² = 880, ΣXY = 1696.\n\nb) Menghitung Slope (b) dan Intersep (a):\n• b = [5(1696) - 60(170)] / [5(880) - 60²] = [8480 - 10200] / [4400 - 3600] = -1720 / 800 = -2,15\n• a = (170 - (-2,15)(60)) / 5 = (170 + 129) / 5 = 299 / 5 = 59,8\n• Persamaan Regresi: Ŷ = 59,8 - 2,15X.\n\nc) Prediksi untuk X = 24 GB:\nŶ = 59,8 - 2,15(24) = 59,8 - 51,6 = 8,2 detik.\n\n🎯 Kunci Jawaban Akhir:\na) ΣX=60, ΣY=170, ΣX²=880, ΣXY=1696 | b) Ŷ = 59,8 - 2,15X | c) 8,2 detik."
    },
    {
      "id": "uas_stp_essay_5",
      "type": "essay",
      "topic": "Butir 5 · Korelasi Pearson & Determinasi",
      "question": "[Soal Essay 5 - Korelasi]\nMenggunakan data pada Soal Essay 4 (n = 5, ΣX = 60, ΣY = 170, ΣX² = 880, ΣXY = 1696), serta diketahui ΣY² = 6524:\na) Hitunglah koefisien korelasi Pearson (r)!\nb) Jelaskan arah dan kekuatan hubungan antara kapasitas RAM (X) dan waktu kompilasi (Y)!\nc) Hitunglah koefisien determinasi (R²) dan berikan interpretasinya!",
      "code": "// n=5 | ΣX=60, ΣY=170, ΣX²=880, ΣY²=6524, ΣXY=1696",
      "options": [
        "Tandai sudah dikerjakan & lihat kunci pembahasan"
      ],
      "correct": 0,
      "explanation": "📌 Langkah Penyelesaian Essay Butir 5:\n\na) Koefisien Korelasi Pearson (r):\n• Pembilang = 5(1696) - 60(170) = 8480 - 10200 = -1720\n• Bagian X = 5(880) - 60² = 4400 - 3600 = 800\n• Bagian Y = 5(6524) - 170² = 32620 - 28900 = 3720\n• Penyebut = √(800 × 3720) = √2976000 ≈ 1725,1087\n• r = -1720 / 1725,1087 ≈ -0,9970.\n\nb) Interpretasi:\nNilai r = -0,9970 menunjukkan korelasi NEGATIF SANGAT KUAT: semakin besar RAM laptop (X), waktu kompilasi (Y) semakin singkat secara linier.\n\nc) Koefisien Determinasi (R²):\nR² = (-0,9970)² × 100% ≈ 99,41%.\nArtinya, 99,41% variasi waktu kompilasi dijelaskan oleh kapasitas RAM melalui model regresi linier, dan 0,59% sisanya dipengaruhi faktor lain.\n\n🎯 Kunci Jawaban Akhir:\na) r ≈ -0,9970 | b) Korelasi negatif sangat kuat | c) R² ≈ 99,41%."
    }
  ],
  "ukuran_pemusatan": [
    {
      "id": "sp_mock_1",
      "topic": "Ukuran Pemusatan Data",
      "question": "Nilai kuis tujuh mahasiswa tercatat sebagai berikut. Tentukan modus dan median dari data tersebut.",
      "dataPills": [
        "6",
        "9",
        "4",
        "7",
        "12",
        "6",
        "10"
      ],
      "options": [
        "Modus 6 dan median 6",
        "Modus 6 dan median 7",
        "Modus 7 dan median 6",
        "Modus 7 dan median 7",
        "Modus 6 dan median 8"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Dasar:\nModus adalah nilai yang paling sering muncul. Median adalah nilai tengah setelah data diurutkan dari yang terkecil.\n\n🔍 Analisis Penyelesaian:\nUrutkan data: 4, 6, 6, 7, 9, 10, 12.\nAngka 6 muncul dua kali, angka lain satu kali, jadi modus = 6.\nJumlah data n = 7 (ganjil), maka median ada di urutan ke-(7 + 1) / 2 = ke-4, yaitu 7.\n\n⚠️ Poin Kritis:\nUrutkan data sebelum mencari median. Untuk n ganjil, median adalah satu nilai tengah, tanpa dirata-rata. Jawaban E muncul dari membulatkan rata-rata (7,71), padahal itu mean.\n\n🎯 Kesimpulan:\nModus 6 dan median 7."
    },
    {
      "id": "sp_1",
      "topic": "Ukuran Pemusatan Data (Mean & Median)",
      "question": "Diberikan data nilai kuis: 4, 7, 7, 8, 9, 10, 11. Berapakah nilai Mean (rata-rata) dan Median dari data tersebut?",
      "dataPills": [
        "4",
        "7",
        "7",
        "8",
        "9",
        "10",
        "11"
      ],
      "options": [
        "Mean = 8, Median = 8",
        "Mean = 8, Median = 7",
        "Mean = 7.5, Median = 8",
        "Mean = 8, Median = 9",
        "Mean = 7, Median = 8"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Dasar:\n• Mean = Jumlah seluruh data dibagi banyaknya data: (4 + 7 + 7 + 8 + 9 + 10 + 11) / 7 = 56 / 7 = 8.\n• Median = Nilai di urutan tengah setelah data terurut: Data ke-4 adalah 8.\n\n🔍 Analisis Penyelesaian:\nData telah berurutan. Posisi tengah (n=7) adalah posisi ke-4, yaitu angka 8.\n\n🎯 Kesimpulan:\nMean = 8, Median = 8."
    },
    {
      "id": "sp_2",
      "topic": "Kombinatorika (Permutasi vs Kombinasi)",
      "question": "Dari 6 orang mahasiswa, berapa banyak susunan berbeda untuk memilih Ketua, Sekretaris, dan Bendahara?",
      "code": "// P(n, r) = n! / (n - r)!",
      "options": [
        "20 susunan",
        "120 susunan",
        "720 susunan",
        "60 susunan",
        "216 susunan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Dasar:\nKarena ada jabatan hierarkis (Ketua, Sekretaris, Bendahara), maka URUTAN BERPENGARUH sehingga menggunakan Permutasi P(n, r).\n\n🔍 Analisis Penyelesaian:\nP(6, 3) = 6! / (6 - 3)! = 6 × 5 × 4 = 120 susunan.\n\n⚠️ Poin Kritis:\nJika tidak ada penugasan jabatan (misal delegasi kelompok), baru menggunakan Kombinasi C(6, 3) = 20.\n\n🎯 Kesimpulan:\n120 susunan."
    },
    {
      "id": "sp_3",
      "topic": "Teori Peluang Saling Lepas vs Saling Bebas",
      "question": "Sebuah dadu bersisi 6 dilempar satu kali. Berapakah peluang munculnya mata dadu prima ATAU mata dadu genap?",
      "code": "// P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
      "options": [
        "5/6",
        "1/2",
        "2/3",
        "1/3",
        "1"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Dasar:\nAturan Penjumlahan Peluang: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).\n\n🔍 Analisis Penyelesaian:\n• Semesta S = {1, 2, 3, 4, 5, 6} -> n(S) = 6.\n• Prima A = {2, 3, 5} -> n(A) = 3.\n• Genap B = {2, 4, 6} -> n(B) = 3.\n• Irisan A ∩ B = {2} -> n = 1.\n• P = (3/6) + (3/6) - (1/6) = 5/6.\n\n🎯 Kesimpulan:\n5/6."
    },
    {
      "id": "sp_4",
      "topic": "Standarisasi Z-Score Distribusi Normal",
      "question": "Nilai ujian memiliki rata-rata (μ) = 70 dan standar deviasi (σ) = 10. Jika seorang mahasiswa mendapat nilai X = 85, berapakah Z-score mahasiswa tersebut?",
      "code": "// Z = (X - μ) / σ",
      "options": [
        "1.5",
        "0.85",
        "1.2",
        "2.0",
        "-1.5"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Dasar:\nZ-Score mengukur seberapa jauh suatu nilai berjarak dari nilai rata-rata dalam satuan simpangan baku.\n\n🔍 Analisis Penyelesaian:\nZ = (85 - 70) / 10 = 15 / 10 = +1.5.\n\n🎯 Kesimpulan:\n1.5."
    }
  ],
  "uas_stp": [
    {
      "id": "uas_stp_1",
      "topic": "Paket 1 · Butir 1: Pencacahan & Kombinatorika",
      "question": "[Essay Paket 1 - Soal 1] Sebuah tim keamanan siber beranggotakan 6 mahasiswa Teknik Informatika dan 4 mahasiswa Sistem Informasi. Akan dibentuk panitia inti yang terdiri dari 1 Ketua (wajib dari TI), 1 Wakil Ketua (wajib dari SI), dan 2 Anggota bebas dari sisa mahasiswa yang ada. Berapa banyak susunan panitia berbeda yang dapat dibentuk?",
      "code": "// Data: 6 TI, 4 SI | Posisi: Ketua (TI), Wakil (SI), 2 Anggota (bebas dari sisa)",
      "options": [
        "504 susunan",
        "720 susunan",
        "1.344 susunan",
        "336 susunan",
        "672 susunan"
      ],
      "correct": 4,
      "explanation": "📌 Konsep:\nGabungan Kaidah Perkalian (untuk posisi berjabatan berbeda) dan Kombinasi (untuk memilih 2 anggota tanpa urutan jabatan).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Pilih Ketua (dari 6 TI) = 6 cara.\n2. Pilih Wakil Ketua (dari 4 SI) = 4 cara.\n3. Sisa mahasiswa = (6 - 1) + (4 - 1) = 8 orang.\n4. Pilih 2 Anggota dari 8 sisa mahasiswa = C(8, 2) = (8 × 7) / (2 × 1) = 28 cara.\n5. Total susunan = 6 × 4 × 28 = 672 susunan.\n\n🎯 Kesimpulan:\n672 susunan."
    },
    {
      "id": "uas_stp_2",
      "topic": "Paket 1 · Butir 2: Teori Peluang",
      "question": "[Essay Paket 1 - Soal 2] Dalam suatu kelas berjumlah 40 mahasiswa, 24 orang menguasai Python, 18 orang menguasai Java, dan 8 orang menguasai keduanya. Jika dipilih 1 mahasiswa secara acak, berapakah peluang mahasiswa tersebut menguasai Python ATAU Java?",
      "code": "// n(S) = 40 | n(P) = 24 | n(J) = 18 | n(P ∩ J) = 8",
      "options": [
        "0,65 (26/40)",
        "0,80 (32/40)",
        "0,75 (30/40)",
        "0,85 (34/40)",
        "0,90 (36/40)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nAturan Penjumlahan Peluang Kejadian Tidak Saling Lepas: P(P ∪ J) = P(P) + P(J) - P(P ∩ J).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(P) = 24/40\n2. P(J) = 18/40\n3. P(P ∩ J) = 8/40\n4. P(P ∪ J) = (24 + 18 - 8) / 40 = 34/40 = 0,85.\n\n🎯 Kesimpulan:\n0,85 (34/40)."
    },
    {
      "id": "uas_stp_3",
      "topic": "Paket 1 · Butir 3: Teorema Bayes",
      "question": "[Essay Paket 1 - Soal 3] Sebuah server menerima trafik dari 2 jalur: Jalur A (60% trafik) dan Jalur B (40% trafik). Diketahui 5% paket dari Jalur A mengalami corrupt, sedangkan dari Jalur B sebesar 10% corrupt. Jika 1 paket diambil acak dan ternyata CORRUPT, berapakah peluang paket tersebut berasal dari Jalur B?",
      "code": "// P(A)=0.6, P(C|A)=0.05 | P(B)=0.4, P(C|B)=0.10 | Hitung P(B|C)",
      "options": [
        "0,6667 (2/3)",
        "0,5714 (4/7)",
        "0,4000 (2/5)",
        "0,2500 (1/4)",
        "0,4286 (3/7)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nTeorema Bayes: P(B|C) = [P(B)·P(C|B)] / [P(A)·P(C|A) + P(B)·P(C|B)].\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(C ∩ A) = 0,60 × 0,05 = 0,030\n2. P(C ∩ B) = 0,40 × 0,10 = 0,040\n3. Peluang Total P(C) = 0,030 + 0,040 = 0,070\n4. Posterior P(B|C) = 0,040 / 0,070 = 4/7 ≈ 0,5714 (57,14%).\n\n🎯 Kesimpulan:\n0,5714 (4/7)."
    },
    {
      "id": "uas_stp_4",
      "topic": "Paket 1 · Butir 4: Regresi Linier Sederhana",
      "question": "[Essay Paket 1 - Soal 4] Diketahui data jam belajar (X) dan nilai kuis (Y) dari 5 mahasiswa: (2, 60), (4, 70), (6, 80), (8, 85), (10, 95). Tentukan persamaan regresi linier Ŷ = a + bX serta prediksi nilai Y jika X = 7 jam!",
      "code": "// n=5 | ΣX=30, ΣY=390, ΣX²=220, ΣXY=2510",
      "options": [
        "Ŷ = 50,0 + 4,50X ; Prediksi(X=7) = 81,50",
        "Ŷ = 55,0 + 3,85X ; Prediksi(X=7) = 81,95",
        "Ŷ = 54,0 + 4,00X ; Prediksi(X=7) = 82,00",
        "Ŷ = 52,5 + 4,25X ; Prediksi(X=7) = 82,25",
        "Ŷ = 48,5 + 4,75X ; Prediksi(X=7) = 81,75"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nb = [nΣXY - (ΣX)(ΣY)] / [nΣX² - (ΣX)²] dan a = (ΣY - bΣX) / n.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. b = [5(2510) - 30(390)] / [5(220) - 30²] = [12550 - 11700] / [1100 - 900] = 850 / 200 = 4,25\n2. a = (390 - 4,25 × 30) / 5 = (390 - 127,5) / 5 = 262,5 / 5 = 52,5\n3. Persamaan: Ŷ = 52,5 + 4,25X\n4. Untuk X = 7: Ŷ = 52,5 + 4,25(7) = 52,5 + 29,75 = 82,25.\n\n🎯 Kesimpulan:\nŶ = 52,5 + 4,25X ; Prediksi(X=7) = 82,25."
    },
    {
      "id": "uas_stp_5",
      "topic": "Paket 1 · Butir 5: Korelasi Pearson",
      "question": "[Essay Paket 1 - Soal 5] Dari data soal regresi sebelumnya (n=5, ΣX=30, ΣY=390, ΣX²=220, ΣY²=31150, ΣXY=2510), hitunglah koefisien korelasi Pearson (r) dan koefisien determinasinya (R²)!",
      "code": "// n=5 | ΣX=30, ΣY=390, ΣX²=220, ΣY²=31150, ΣXY=2510",
      "options": [
        "r = 0,8820 (kuat positif) ; R² = 77,79%",
        "r = 0,9948 (sangat kuat positif) ; R² = 98,97%",
        "r = 0,9615 (sangat kuat positif) ; R² = 92,45%",
        "r = -0,9948 (sangat kuat negatif) ; R² = 98,97%",
        "r = 0,9452 (kuat positif) ; R² = 89,34%"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nr = [nΣXY - ΣXΣY] / √([nΣX² - (ΣX)²][nΣY² - (ΣY)²]).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Pembilang = 5(2510) - 30(390) = 12550 - 11700 = 850.\n2. Bagian X = 5(220) - 900 = 200.\n3. Bagian Y = 5(31150) - 390² = 155750 - 152100 = 3650.\n4. Penyebut = √(200 × 3650) = √730000 ≈ 854,4004.\n5. r = 850 / 854,4004 ≈ 0,9948.\n6. R² = (0.9948)² × 100% ≈ 98,97%.\n\n🎯 Kesimpulan:\nr = 0,9948 ; R² = 98,97%."
    },
    {
      "id": "uas_stp_6",
      "topic": "Paket 2 · Butir 1: Pencacahan & Kombinatorika",
      "question": "[Essay Paket 2 - Soal 1] Berapa banyak kata berbeda (bermakna atau tidak) yang dapat disusun dari huruf-huruf pada kata 'STATISTIKA' jika huruf-huruf identik tidak dibedakan?",
      "code": "// Kata: S-T-A-T-I-S-T-I-K-A (10 huruf: S=2, T=3, A=2, I=2, K=1)",
      "options": [
        "151.200 susunan",
        "302.400 susunan",
        "75.600 susunan",
        "37.800 susunan",
        "3.628.800 susunan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nPermutasi dengan Unsur yang Sama: P = n! / (n₁! · n₂! · ... · nₖ!).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Total huruf n = 10.\n2. Huruf sama: T = 3, S = 2, A = 2, I = 2, K = 1.\n3. P = 10! / (3! × 2! × 2! × 2!) = 3.628.800 / (6 × 2 × 2 × 2) = 3.628.800 / 48 = 75.600 susunan.\n\n🎯 Kesimpulan:\n75.600 susunan."
    },
    {
      "id": "uas_stp_7",
      "topic": "Paket 2 · Butir 2: Teori Peluang",
      "question": "[Essay Paket 2 - Soal 2] Sebuah kotak berisi 5 bola merah dan 3 bola biru. Diambil 2 bola sekaligus secara acak tanpa pengembalian. Berapakah peluang terambilnya 1 bola merah DAN 1 bola biru?",
      "code": "// 5 Merah, 3 Biru (Total 8 bola) | Diambil 2 sekaligus",
      "options": [
        "10/28 (≈ 0,3571)",
        "8/28 (≈ 0,2857)",
        "3/8 (0,3750)",
        "15/28 (≈ 0,5357)",
        "15/56 (≈ 0,2679)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nPeluang dengan Kombinasi: P(A) = n(A) / n(S).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Ruang sampel n(S) = C(8, 2) = (8 × 7) / 2 = 28.\n2. Kejadian 1 Merah & 1 Biru: n(A) = C(5, 1) × C(3, 1) = 5 × 3 = 15.\n3. P(A) = 15 / 28 ≈ 0,5357.\n\n🎯 Kesimpulan:\n15/28 (≈ 0,5357)."
    },
    {
      "id": "uas_stp_8",
      "topic": "Paket 2 · Butir 3: Teorema Bayes",
      "question": "[Essay Paket 2 - Soal 3] Sebuah tes cepat penyakit langka memiliki sensitivitas P(Positif | Sakit) = 98% dan false positive P(Positif | Sehat) = 4%. Diketahui prevalensi penyakit di populasi adalah P(Sakit) = 1%. Jika seseorang dites dan hasilnya POSITIF, berapa peluang orang tersebut benar-benar sakit?",
      "code": "// P(S)=0.01, P(Pos|S)=0.98 | P(S')=0.99, P(Pos|S')=0.04",
      "options": [
        "0,0494 (4,94%)",
        "0,9800 (98,00%)",
        "0,2450 (24,50%)",
        "0,4950 (49,50%)",
        "0,1984 (19,84%)"
      ],
      "correct": 4,
      "explanation": "📌 Konsep:\nTeorema Bayes pada diagnosa medis.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. True Positive: P(S) × P(Pos|S) = 0,01 × 0,98 = 0,0098\n2. False Positive: P(S') × P(Pos|S') = 0,99 × 0,04 = 0,0396\n3. P(Pos) = 0,0098 + 0,0396 = 0,0494\n4. P(S|Pos) = 0,0098 / 0,0494 ≈ 0,19838 (19,84%).\n\n🎯 Kesimpulan:\n0,1984 (19,84%)."
    },
    {
      "id": "uas_stp_9",
      "topic": "Paket 2 · Butir 4: Regresi Linier Sederhana",
      "question": "[Essay Paket 2 - Soal 4] Suatu penelitian mencatat suhu ruangan (°C) sebagai X dan cacat produksi per hari sebagai Y untuk n = 6 hari: ΣX = 150, ΣY = 48, ΣX² = 3850, ΣXY = 1280. Tentukan persamaan regresi Ŷ = a + bX!",
      "code": "// n=6 | ΣX=150, ΣY=48, ΣX²=3850, ΣXY=1280",
      "options": [
        "Ŷ = 8 + 0,8X",
        "Ŷ = -10 + 0,72X",
        "Ŷ = 12 - 0,8X",
        "Ŷ = -8 + 0,64X",
        "Ŷ = -12 + 0,8X"
      ],
      "correct": 4,
      "explanation": "📌 Konsep:\nb = [nΣXY - ΣXΣY] / [nΣX² - (ΣX)²] ; a = (ΣY - bΣX) / n.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. b = [6(1280) - 150(48)] / [6(3850) - 150²] = [7680 - 7200] / [23100 - 22500] = 480 / 600 = 0,8\n2. a = (48 - 0,8 × 150) / 6 = (48 - 120) / 6 = -72 / 6 = -12\n3. Persamaan Regresi: Ŷ = -12 + 0,8X.\n\n🎯 Kesimpulan:\nŶ = -12 + 0,8X."
    },
    {
      "id": "uas_stp_10",
      "topic": "Paket 2 · Butir 5: Korelasi Pearson",
      "question": "[Essay Paket 2 - Soal 5] Melanjutkan data suhu (X) dan cacat produksi (Y) pada Soal 9 (n=6, ΣX=150, ΣY=48, ΣX²=3850, ΣXY=1280), jika diketahui ΣY² = 464, berapakah koefisien korelasi Pearson (r) dan interpretasinya?",
      "code": "// n=6 | ΣX=150, ΣY=48, ΣX²=3850, ΣY²=464, ΣXY=1280",
      "options": [
        "r = 0,6850 (korelasi positif sedang)",
        "r = 0,7619 (korelasi positif kuat)",
        "r = -0,8944 (korelasi negatif sangat kuat)",
        "r = 0,9487 (korelasi positif sangat kuat)",
        "r = 0,8944 (korelasi positif sangat kuat)"
      ],
      "correct": 4,
      "explanation": "📌 Konsep:\nr = [nΣXY - ΣXΣY] / √([nΣX² - (ΣX)²][nΣY² - (ΣY)²]).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Pembilang = 6(1280) - 150(48) = 7680 - 7200 = 480.\n2. Bagian X = 6(3850) - 150² = 23100 - 22500 = 600.\n3. Bagian Y = 6(464) - 48² = 2784 - 2304 = 480.\n4. Penyebut = √(600 × 480) = √288000 ≈ 536,6563.\n5. r = 480 / 536,6563 ≈ 0,8944 (mendekati +1 → korelasi positif sangat kuat).\n\n🎯 Kesimpulan:\nr = 0,8944 (korelasi positif sangat kuat)."
    },
    {
      "id": "uas_stp_11",
      "topic": "Paket 3 · Butir 1: Pencacahan & Kombinatorika",
      "question": "[Essay Paket 3 - Soal 1] Sebuah kode akses laboratorium terdiri dari 4 digit angka yang disusun dari himpunan {1, 2, 3, 4, 5, 6} dengan syarat TIDAK boleh ada angka berulang dan nilainya harus GENAP. Berapa banyak kode akses yang dapat dibuat?",
      "code": "// Digit: {1,2,3,4,5,6} (6 angka) | 4 digit berbeda | Bilangan Genap",
      "options": [
        "90 kode",
        "180 kode",
        "360 kode",
        "240 kode",
        "120 kode"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nAturan Pengisian Tempat (Filling Slots) dari posisi bersyarat terlebih dahulu (digit satuan).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Digit ke-4 (satuan, harus genap {2, 4, 6}): 3 pilihan.\n2. Digit ke-1 (sisa dari 6 angka): 5 pilihan.\n3. Digit ke-2: 4 pilihan.\n4. Digit ke-3: 3 pilihan.\n5. Total = 5 × 4 × 3 × 3 = 180 kode.\n\n🎯 Kesimpulan:\n180 kode."
    },
    {
      "id": "uas_stp_12",
      "topic": "Paket 3 · Butir 2: Teori Peluang",
      "question": "[Essay Paket 3 - Soal 2] Dua buah dadu bersisi 6 dilempar bersama-sama satu kali. Berapakah peluang munculnya jumlah kedua mata dadu sama dengan 8 ATAU kedua mata dadu bernilai kembar?",
      "code": "// n(S) = 36 | A: jumlah 8 | B: mata dadu kembar",
      "options": [
        "6/36 (1/6)",
        "9/36 (1/4)",
        "10/36 (5/18)",
        "11/36",
        "12/36 (1/3)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nP(A ∪ B) = P(A) + P(B) - P(A ∩ B).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. A (jumlah 8) = {(2,6), (3,5), (4,4), (5,3), (6,2)} → n(A) = 5.\n2. B (kembar) = {(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)} → n(B) = 6.\n3. Irisan A ∩ B = {(4,4)} → n(A ∩ B) = 1.\n4. P(A ∪ B) = (5 + 6 - 1) / 36 = 10/36 = 5/18.\n\n🎯 Kesimpulan:\n10/36 (5/18)."
    },
    {
      "id": "uas_stp_13",
      "topic": "Paket 3 · Butir 3: Teorema Bayes",
      "question": "[Essay Paket 3 - Soal 3] Sebuah perusahaan teknologi mempunyai 3 tim QA: Tim X menangani 50% modul, Tim Y menangani 30% modul, dan Tim Z menangani 20% modul. Peluang bug lolos masing-masing tim adalah 1% (X), 2% (Y), dan 5% (Z). Jika ditemukan sebuah modul yang memiliki BUG lolos, berapakah peluang modul tersebut berasal dari Tim Z?",
      "code": "// P(X)=0.5, P(B|X)=0.01 | P(Y)=0.3, P(B|Y)=0.02 | P(Z)=0.2, P(B|Z)=0.05",
      "options": [
        "0,4762 (10/21)",
        "0,5000 (1/2)",
        "0,2857 (6/21)",
        "0,2381 (5/21)",
        "0,3333 (1/3)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nTeorema Bayes 3 Partisi.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(B ∩ X) = 0,50 × 0,01 = 0,005\n2. P(B ∩ Y) = 0,30 × 0,02 = 0,006\n3. P(B ∩ Z) = 0,20 × 0,05 = 0,010\n4. Total P(B) = 0,005 + 0,006 + 0,010 = 0,021\n5. P(Z|B) = 0,010 / 0,021 = 10/21 ≈ 0,4762 (47,62%).\n\n🎯 Kesimpulan:\n0,4762 (10/21)."
    },
    {
      "id": "uas_stp_14",
      "topic": "Paket 3 · Butir 4: Regresi Linier Sederhana",
      "question": "[Essay Paket 3 - Soal 4] Diketahui data biaya promosi (X, dalam juta) dan penjualan (Y, dalam unit) untuk 4 bulan: (1, 20), (2, 25), (3, 35), (4, 40). Tentukan persamaan regresi linier Ŷ = a + bX!",
      "code": "// n=4 | ΣX=10, ΣY=120, ΣX²=30, ΣXY=335",
      "options": [
        "Ŷ = 10,0 + 8,0X",
        "Ŷ = 11,0 + 7,5X",
        "Ŷ = 13,5 + 6,5X",
        "Ŷ = 12,5 + 7,0X",
        "Ŷ = 15,0 + 6,0X"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nRegresi Linier Sederhana (OLS).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. b = [4(335) - 10(120)] / [4(30) - 10²] = [1340 - 1200] / [120 - 100] = 140 / 20 = 7,0\n2. a = (120 - 7,0 × 10) / 4 = 50 / 4 = 12,5\n3. Persamaan: Ŷ = 12,5 + 7,0X.\n\n🎯 Kesimpulan:\nŶ = 12,5 + 7,0X."
    },
    {
      "id": "uas_stp_15",
      "topic": "Paket 3 · Butir 5: Korelasi Pearson",
      "question": "[Essay Paket 3 - Soal 5] Berdasarkan data pada Soal 14 (n=4, ΣX=10, ΣY=120, ΣX²=30, ΣY²=3850, ΣXY=335), hitunglah koefisien korelasi Pearson (r)!",
      "code": "// n=4 | ΣX=10, ΣY=120, ΣX²=30, ΣY²=3850, ΣXY=335",
      "options": [
        "r = 0,9500 (positif sangat kuat)",
        "r = 0,8660 (positif kuat)",
        "r = -0,9899 (negatif sangat kuat)",
        "r = 0,9899 (positif sangat kuat)",
        "r = 0,9250 (positif sangat kuat)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nr = [nΣXY - ΣXΣY] / √([nΣX² - (ΣX)²][nΣY² - (ΣY)²]).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Pembilang = 4(335) - 10(120) = 140.\n2. Bagian X = 4(30) - 100 = 20.\n3. Bagian Y = 4(3850) - 120² = 15400 - 14400 = 1000.\n4. Penyebut = √(20 × 1000) = √20000 ≈ 141,4214.\n5. r = 140 / 141,4214 ≈ 0,9899.\n\n🎯 Kesimpulan:\nr = 0,9899 (positif sangat kuat)."
    },
    {
      "id": "uas_stp_16",
      "topic": "Paket 4 · Butir 1: Pencacahan & Kombinatorika",
      "question": "[Essay Paket 4 - Soal 1] Sebanyak 6 orang (terdiri dari Andi, Budi, dan 4 teman lainnya) akan duduk mengelilingi sebuah meja bundar. Berapa banyak cara duduk berbeda jika Andi dan Budi HARUS selalu duduk berdampingan?",
      "code": "// Permutasi Siklis: (n - 1)! | Andi & Budi diikat menjadi 1 blok",
      "options": [
        "48 cara",
        "24 cara",
        "96 cara",
        "120 cara",
        "720 cara"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPermutasi Siklis = (n - 1)!.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Ikat (Andi, Budi) menjadi 1 objek, sehingga total objek melingkar = 1 + 4 = 5 objek.\n2. Susunan melingkar 5 objek = (5 - 1)! = 4! = 24 cara.\n3. Andi dan Budi bisa bertukar posisi di dalam ikatan = 2! = 2 cara.\n4. Total = 24 × 2 = 48 cara.\n\n🎯 Kesimpulan:\n48 cara."
    },
    {
      "id": "uas_stp_17",
      "topic": "Paket 4 · Butir 2: Teori Peluang",
      "question": "[Essay Paket 4 - Soal 2] Peluang mahasiswa A lulus ujian adalah 0,75 dan peluang mahasiswa B lulus ujian adalah 0,80. Jika kelulusan A dan B saling bebas (independen), berapakah peluang TEPAT SATU dari mereka yang lulus?",
      "code": "// P(A)=0.75, P(B)=0.80 | Independen | Tepat 1 lulus = P(A∩B') + P(A'∩B)",
      "options": [
        "0,15",
        "0,35",
        "0,95",
        "0,20",
        "0,60"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nKejadian Saling Bebas: P(A ∩ B) = P(A) × P(B).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(A') = 1 - 0,75 = 0,25 ; P(B') = 1 - 0,80 = 0,20.\n2. A lulus & B gagal: 0,75 × 0,20 = 0,15.\n3. A gagal & B lulus: 0,25 × 0,80 = 0,20.\n4. Tepat satu lulus = 0,15 + 0,20 = 0,35.\n\n🎯 Kesimpulan:\n0,35."
    },
    {
      "id": "uas_stp_18",
      "topic": "Paket 4 · Butir 3: Teorema Bayes",
      "question": "[Essay Paket 4 - Soal 3] Sebuah filter spam mendeteksi bahwa 30% dari seluruh email masuk adalah Spam (S). Kata 'GRATIS' muncul pada 70% email Spam, tetapi hanya muncul pada 5% email Normal (N). Jika sebuah email baru mengandung kata 'GRATIS' (G), berapakah peluang email tersebut benar-benar Spam?",
      "code": "// P(S)=0.3, P(G|S)=0.70 | P(N)=0.7, P(G|N)=0.05",
      "options": [
        "0,7000 (7/10)",
        "0,6000 (3/5)",
        "0,9333 (14/15)",
        "0,8571 (21/24,5)",
        "0,1429 (1/7)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nTeorema Bayes pada klasifikasi Naive Bayes / Spam Filter.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(G ∩ S) = 0,30 × 0,70 = 0,210\n2. P(G ∩ N) = 0,70 × 0,05 = 0,035\n3. P(G) = 0,210 + 0,035 = 0,245\n4. P(S|G) = 0,210 / 0,245 = 210 / 245 = 6/7 ≈ 0,8571 (85,71%).\n\n🎯 Kesimpulan:\n0,8571 (6/7)."
    },
    {
      "id": "uas_stp_19",
      "topic": "Paket 4 · Butir 4: Regresi Linier Sederhana",
      "question": "[Essay Paket 4 - Soal 4] Diketahui persamaan regresi linier antara usia kendaraan dalam tahun (X) dan harga jual dalam juta rupiah (Y) adalah Ŷ = 240 - 18X. Interpretasi yang paling tepat mengenai nilai konstanta (a) dan slope (b) adalah...",
      "code": "// Persamaan: Ŷ = 240 - 18X",
      "options": [
        "Korelasi antara usia dan harga jual bernilai positif sebesar 0,18",
        "Harga dasar saat X=0 adalah Rp240 juta, dan setiap pertambahan usia 1 tahun menurunkan prediksi harga jual sebesar Rp18 juta",
        "Jika harga jual Rp240 juta maka usia kendaraan pasti 18 tahun",
        "Harga dasar saat X=0 adalah Rp18 juta dan selalu konstan setiap tahun",
        "Setiap pertambahan usia 1 tahun menaikkan harga jual sebesar Rp240 juta"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nDalam Ŷ = a + bX: a adalah intersep (nilai prediksi Y saat X=0), dan b adalah slope (perubahan rata-rata Y setiap X bertambah 1 satuan).\n\n🎯 Kesimpulan:\nOpsi B."
    },
    {
      "id": "uas_stp_20",
      "topic": "Paket 4 · Butir 5: Korelasi Peringkat Spearman",
      "question": "[Essay Paket 4 - Soal 5] Seorang analis menghitung korelasi peringkat Spearman (ρ) antara peringkat kecepatan algoritma dan peringkat efisiensi memori pada n = 5 algoritma. Diperoleh Σdᵢ² = 4 (tanpa peringkat kembar). Berapakah nilai koefisien korelasi Spearman (ρ)?",
      "code": "// ρ = 1 - [6 · Σdᵢ²] / [n(n² - 1)] | n=5, Σdᵢ²=4",
      "options": [
        "-0,80",
        "0,60",
        "0,90",
        "0,80",
        "0,20"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nKorelasi Peringkat Spearman: ρ = 1 - (6·Σdᵢ²) / [n(n² - 1)].\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. 6 · Σdᵢ² = 6 × 4 = 24.\n2. n(n² - 1) = 5(25 - 1) = 5 × 24 = 120.\n3. ρ = 1 - (24 / 120) = 1 - 0,20 = 0,80 (korelasi positif kuat).\n\n🎯 Kesimpulan:\n0,80."
    },
    {
      "id": "uas_stp_21",
      "topic": "Paket 5 · Butir 1: Pencacahan & Kombinatorika",
      "question": "[Essay Paket 5 - Soal 1] Dalam sebuah lomba pemrograman, ada 10 soal tersedia namun peserta hanya boleh memilih 6 soal untuk dikerjakan, dengan ketentuan Soal nomor 1 dan 2 WAJIB dikerjakan. Berapa banyak pilihan kombinasi soal yang dapat diambil peserta?",
      "code": "// 10 soal total | Pilih 6 soal | Soal 1 & 2 wajib dikerjakan",
      "options": [
        "70 cara",
        "28 cara",
        "120 cara",
        "210 cara",
        "56 cara"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nKombinasi dengan Syarat Wajib.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. Karena soal no 1 dan 2 wajib dikerjakan (2 soal sudah terpilih), peserta tinggal memilih 6 - 2 = 4 soal lagi.\n2. Pilihan soal tersisa = 10 - 2 = 8 soal.\n3. Banyak cara = C(8, 4) = (8 × 7 × 6 × 5) / (4 × 3 × 2 × 1) = 70 cara.\n\n🎯 Kesimpulan:\n70 cara."
    },
    {
      "id": "uas_stp_22",
      "topic": "Paket 5 · Butir 2: Teori Peluang",
      "question": "[Essay Paket 5 - Soal 2] Dari sebuah kotak berisi 4 kartu merah dan 6 kartu putih, diambil 2 kartu satu per satu TANPA pengembalian. Berapakah peluang kedua kartu yang terambil berwarna MERAH?",
      "code": "// 4 Merah, 6 Putih (Total 10) | Ambil 2 berturut-turut tanpa pengembalian",
      "options": [
        "4/25 (0,1600)",
        "8/45 (≈ 0,1778)",
        "1/5 (0,2000)",
        "6/15 (0,4000)",
        "2/15 (≈ 0,1333)"
      ],
      "correct": 4,
      "explanation": "📌 Konsep:\nAturan Perkalian Peluang Bersyarat: P(M₁ ∩ M₂) = P(M₁) × P(M₂ | M₁).\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(M₁) = 4/10.\n2. Sisa setelah terambil 1 merah: 3 merah dari 9 total → P(M₂ | M₁) = 3/9.\n3. P(M₁ ∩ M₂) = (4/10) × (3/9) = 12/90 = 2/15 ≈ 0,1333.\n\n🎯 Kesimpulan:\n2/15 (≈ 0,1333)."
    },
    {
      "id": "uas_stp_23",
      "topic": "Paket 5 · Butir 3: Teorema Bayes",
      "question": "[Essay Paket 5 - Soal 3] Terdapat dua kotak komponen: Kotak I berisi 3 resistor bagus dan 2 rusak; Kotak II berisi 4 resistor bagus dan 1 rusak. Sebuah kotak dipilih secara acak (masing-masing peluang 1/2), lalu diambil 1 resistor yang ternyata RUSAK. Berapakah peluang resistor tersebut berasal dari Kotak I?",
      "code": "// Kotak I: 3 Bagus, 2 Rusak | Kotak II: 4 Bagus, 1 Rusak | P(I)=P(II)=0.5",
      "options": [
        "1/3 (≈ 0,3333)",
        "1/2 (0,5000)",
        "2/3 (≈ 0,6667)",
        "3/5 (0,6000)",
        "2/5 (0,4000)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nTeorema Bayes.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. P(R|I) = 2/5 = 0,4 ; P(R|II) = 1/5 = 0,2.\n2. P(R) = (0,5 × 0,4) + (0,5 × 0,2) = 0,2 + 0,1 = 0,3.\n3. P(I|R) = 0,2 / 0,3 = 2/3 ≈ 0,6667.\n\n🎯 Kesimpulan:\n2/3 (≈ 0,6667)."
    },
    {
      "id": "uas_stp_24",
      "topic": "Paket 5 · Butir 4: Regresi Linier Sederhana",
      "question": "[Essay Paket 5 - Soal 4] Pada suatu analisis regresi linier dengan n = 5 data, diketahui rata-rata X̄ = 6, rata-rata Ȳ = 20, dan slope b = 2,5. Berapakah nilai konstanta (a) dan prediksi Ŷ ketika X = 10?",
      "code": "// X̄ = 6, Ȳ = 20, b = 2.5 | Rumus: a = Ȳ - b·X̄",
      "options": [
        "a = -5 ; Prediksi Ŷ(X=10) = 20",
        "a = 15 ; Prediksi Ŷ(X=10) = 40",
        "a = 10 ; Prediksi Ŷ(X=10) = 35",
        "a = 5 ; Prediksi Ŷ(X=10) = 30",
        "a = 2,5 ; Prediksi Ŷ(X=10) = 27,5"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nGaris regresi selalu melewati titik rata-rata (X̄, Ȳ), sehingga a = Ȳ - b·X̄.\n\n🔍 Langkah Penyelesaian (Format Essay):\n1. a = 20 - (2,5 × 6) = 20 - 15 = 5.\n2. Persamaan: Ŷ = 5 + 2,5X.\n3. Untuk X = 10: Ŷ = 5 + 2,5(10) = 30.\n\n🎯 Kesimpulan:\na = 5 ; Prediksi Ŷ(X=10) = 30."
    },
    {
      "id": "uas_stp_25",
      "topic": "Paket 5 · Butir 5: Korelasi & Koefisien Determinasi",
      "question": "[Essay Paket 5 - Soal 5] Diketahui koefisien korelasi Pearson antara jumlah jam latihan (X) dan skor performa (Y) adalah r = -0,85 (negatif) atau pada kasus lain r = +0,85, serta nilai slope b = 1,2 dan kovariansinya positif. Jika r = 0,85, berapakah persentase keragaman Y yang dapat dijelaskan oleh X (Koefisien Determinasi R²) dan artinya?",
      "code": "// r = 0.85 | R² = r² × 100%",
      "options": [
        "R² = 92,20% variasi Y dijelaskan oleh X (sisanya 7,80% oleh faktor lain)",
        "R² = 72,25% variasi Y dijelaskan oleh X (sisanya 27,75% oleh faktor lain)",
        "R² = 42,50% variasi Y dijelaskan oleh X (sisanya 57,50% oleh faktor lain)",
        "R² = 85,00% variasi Y dijelaskan oleh X (sisanya 15,00% oleh faktor lain)",
        "R² = 17,00% variasi Y dijelaskan oleh X (sisanya 83,00% oleh faktor lain)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nKoefisien Determinasi R² = r² × 100%, mengukur proporsi variasi variabel terikat (Y) yang dapat dijelaskan oleh variabel bebas (X) melalui model regresi.\n\n🔍 Langkah Penyelesaian (Format Essay):\nR² = (0,85)² × 100% = 0,7225 × 100% = 72,25%. Sisanya 100% - 72,25% = 27,75% dijelaskan oleh faktor lain di luar model.\n\n🎯 Kesimpulan:\nOpsi B."
    }
  ]
};
export const MODULE_NAMES = {
  "uas_stp_essay": "📝 Prediksi 5 Soal Essay UAS STP",
  "uas_stp": "🎓 Prediksi UAS STP (5 Paket Essay × 5 Bab)",
  "ukuran_pemusatan": "Ukuran Pemusatan Data",
  "penyajian_data": "Penyajian Data",
  "penyebaran_data": "Ukuran Penyebaran Data",
  "peluang_dasar": "Peluang Dasar",
  "distribusi_peluang": "Distribusi Peluang",
  "pengantar_statistika": "Pengantar Statistika"
};
export const DIKTAT = [
  {
    "title": "Cheat Sheet 1 Lembar A4 — UAS STP (5 Bab Inti)",
    "poinTeori": [
      {
        "term": "1. Kombinatorika",
        "desc": "Filling Slots (aturan perkalian), Permutasi memperhatikan urutan P(n,r) = n!/(n-r)!, Permutasi Unsur Sama n!/(n1!n2!...), Permutasi Siklis (n-1)!, Kombinasi tanpa urutan C(n,r) = n!/[r!(n-r)!]."
      },
      {
        "term": "2. Teori Peluang",
        "desc": "P(A) = n(A)/n(S). Komplemen P(A') = 1 - P(A). Penjumlahan: P(A∪B) = P(A)+P(B)-P(A∩B). Saling Lepas: P(A∩B)=0. Saling Bebas: P(A∩B) = P(A)×P(B). Bersyarat: P(A|B) = P(A∩B)/P(B)."
      },
      {
        "term": "3. Teorema Bayes",
        "desc": "Hukum Peluang Total: P(B) = Σ P(Ai)·P(B|Ai). Posterior: P(Ai|B) = [P(Ai)·P(B|Ai)] / P(B). Wajib buat diagram pohon atau rincian irisan agar tidak keliru penyebut."
      },
      {
        "term": "4. Regresi Linier",
        "desc": "Model Ŷ = a + bX (OLS). b = [nΣXY - ΣXΣY] / [nΣX² - (ΣX)²]. a = (ΣY - bΣX)/n = Ȳ - bX̄. a = nilai prediksi saat X=0; b = perubahan Y tiap kenaikan 1 satuan X."
      },
      {
        "term": "5. Korelasi & R²",
        "desc": "Pearson r = [nΣXY - ΣXΣY] / √([nΣX²-(ΣX)²][nΣY²-(ΣY)²]), rentang -1 ≤ r ≤ +1. Determinasi R² = r² × 100%. Spearman ρ = 1 - [6·Σdi²]/[n(n²-1)]."
      }
    ],
    "rumus": [
      {
        "label": "Permutasi & Kombinasi",
        "formula": "P(n,r) = n!/(n-r)!  |  C(n,r) = n!/[r!(n-r)!]"
      },
      {
        "label": "Teorema Bayes",
        "formula": "P(Aᵢ|B) = [P(Aᵢ)·P(B|Aᵢ)] / Σ[P(Aⱼ)·P(B|Aⱼ)]"
      },
      {
        "label": "Slope & Intersep Regresi",
        "formula": "b = [nΣXY - ΣXΣY] / [nΣX² - (ΣX)²]  |  a = Ȳ - bX̄"
      },
      {
        "label": "Korelasi Pearson & R²",
        "formula": "r = [nΣXY - ΣXΣY] / √([nΣX²-(ΣX)²][nΣY²-(ΣY)²])  |  R² = r²"
      },
      {
        "label": "Korelasi Spearman",
        "formula": "ρ = 1 - (6·Σdᵢ²) / [n(n² - 1)]"
      }
    ],
    "points": [
      "Ketentuan Ujian UAS STP: Open 1 lembar A4, boleh menggunakan kalkulator (bukan HP), dan 5 butir soal essay.",
      "Bab 1 (Pencacahan & Kombinatorika): Bedakan soal berjabatan/kode unik (Permutasi/Slot) vs pemilihan kelompok tanpa jabatan (Kombinasi).",
      "Bab 2 (Teori Peluang): Selalu cek apakah dua kejadian Saling Lepas (P(A∩B)=0) atau Ada Irisan, serta Dengan vs Tanpa Pengembalian.",
      "Bab 3 (Teorema Bayes): Hitung P(Aᵢ ∩ B) tiap cabang dulu, jumlahkan sebagai penyebut P(B), lalu bagi cabang yang ditanyakan.",
      "Bab 4 & 5 (Regresi & Korelasi): Buat tabel bantu 5 kolom (X, Y, X², Y², XY) lalu jumlahkan ke bawah sebelum masuk rumus kalkulator."
    ]
  },
  {
    "title": "Ukuran Pemusatan Data",
    "poinTeori": [
      {
        "term": "Mean",
        "desc": "Rata-rata hitung: jumlah seluruh nilai dibagi banyaknya data. Satu nilai ekstrem menggeser mean."
      },
      {
        "term": "Median",
        "desc": "Nilai tengah setelah data diurutkan. Nilai ekstrem tidak banyak memengaruhinya."
      },
      {
        "term": "Modus",
        "desc": "Nilai dengan frekuensi tertinggi. Satu data bisa punya lebih dari satu modus, atau tidak punya sama sekali."
      }
    ],
    "formatMemori": [
      {
        "formula": "Mean = Merata",
        "note": "Semua nilai dibagi rata."
      },
      {
        "formula": "Median = Menengah",
        "note": "Urutkan, ambil yang di tengah."
      },
      {
        "formula": "Modus = Muncul",
        "note": "Yang paling sering muncul."
      }
    ],
    "rumus": [
      {
        "label": "Mean",
        "formula": "x̄ = (x₁ + x₂ + … + xₙ) / n"
      },
      {
        "label": "Median, n ganjil",
        "formula": "Me = x₍ₙ₊₁₎⸝₂"
      },
      {
        "label": "Median, n genap",
        "formula": "Me = (x₍ₙ⸝₂₎ + x₍ₙ⸝₂₊₁₎) / 2"
      }
    ],
    "points": [
      "Mean: Rata-rata hitung data, sensitif terhadap outlier.",
      "Median: Nilai posisi tengah setelah data diurutkan, tahan terhadap outlier.",
      "Modus: Nilai dengan kemunculan paling banyak (bisa unimodal, bimodal, multimodal)."
    ]
  }
];
