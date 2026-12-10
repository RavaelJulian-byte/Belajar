export const BANK_SOAL = {
  "limit_turunan": [
    {
      "id": "kal_1",
      "topic": "Limit Bentuk Tak Tentu 0/0",
      "question": "Berapakah nilai dari limit berikut: lim (x -> 3) (x^2 - 9) / (x - 3)?",
      "code": "// lim (x -> 3) (x^2 - 9) / (x - 3)",
      "options": [
        "0",
        "3",
        "6",
        "Tak Hingga"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nJika x = 3 disubstitusi langsung: (3^2 - 9)/(3 - 3) = 0/0 (bentuk tak tentu).\nMaka kita harus memfaktorkan pembilangnya terlebih dahulu!\n\n🔍 Langkah Pengerjaan:\n1. Faktorkan: (x^2 - 9) = (x - 3)(x + 3).\n2. Sederhanakan: (x - 3)(x + 3) / (x - 3) = (x + 3).\n3. Masukkan x = 3: 3 + 3 = 6!\n\n🎯 Jawaban Akhir:\n6."
    },
    {
      "id": "kal_2",
      "topic": "Limit Trigonometri Dasar",
      "question": "Berapakah nilai dari lim (x -> 0) sin(4x) / (2x)?",
      "code": "// lim (x -> 0) sin(4x) / (2x)",
      "options": [
        "1",
        "2",
        "4",
        "0"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nIngat rumus paten limit trigonometri:\nlim (x -> 0) sin(ax) / (bx) = a / b.\n\n🔍 Langkah Pengerjaan:\nDi sini a = 4 dan b = 2.\nMaka hasilnya: 4 / 2 = 2.\n\n🎯 Jawaban Akhir:\n2."
    },
    {
      "id": "kal_3",
      "topic": "Aturan Perkalian Turunan (Product Rule)",
      "question": "Jika f(x) = (x^2 + 1) * (3x - 2), berapakah turunan pertama f'(x)?",
      "code": "// f(x) = u * v -> f'(x) = u'v + uv'",
      "options": [
        "6x^2 - 4x",
        "9x^2 - 4x + 3",
        "6x + 3",
        "3x^2 - 4x + 3"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Rumus Perkalian Turunan):\nf'(x) = u'v + uv'\n\n🔍 Langkah Pengerjaan:\n• Misalkan u = x^2 + 1 -> u' = 2x\n• Misalkan v = 3x - 2 -> v' = 3\n• f'(x) = (2x)(3x - 2) + (x^2 + 1)(3)\n• f'(x) = (6x^2 - 4x) + (3x^2 + 3)\n• f'(x) = 9x^2 - 4x + 3.\n\n🎯 Jawaban Akhir:\n9x^2 - 4x + 3."
    },
    {
      "id": "kal_4",
      "topic": "Aturan Rantai (Chain Rule)",
      "question": "Turunan pertama dari y = (2x - 5)^4 terhadap x adalah...",
      "code": "// y = (u(x))^n -> y' = n * u^(n-1) * u'",
      "options": [
        "4(2x - 5)^3",
        "8(2x - 5)^3",
        "8(2x - 5)^4",
        "2(2x - 5)^3"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Aturan Rantai):\nTurunkan kulit luarnya, lalu kalikan dengan turunan isi dalamnya!\n• Kulit luar: pangkat 4 turun ke depan -> 4(2x - 5)^3\n• Isi dalam: turunan dari (2x - 5) adalah 2\n• Kalikan keduanya: 4 * 2 * (2x - 5)^3 = 8(2x - 5)^3.\n\n🎯 Jawaban Akhir:\n8(2x - 5)^3."
    }
  ],
  "integral": [
    {
      "id": "kal_5",
      "topic": "Integral Tentu Dasar",
      "question": "Berapakah hasil dari integral tentu: ∫ [dari 0 sampai 2] (3x^2 + 4) dx?",
      "code": "// Integral dari 0 sampai 2: (3x^2 + 4) dx",
      "options": [
        "16",
        "12",
        "14",
        "20"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n1. Cari antiturunan (integral tak tentu):\n   ∫ (3x^2 + 4) dx = x^3 + 4x\n2. Masukkan batas atas (x = 2):\n   (2)^3 + 4(2) = 8 + 8 = 16\n3. Masukkan batas bawah (x = 0):\n   (0)^3 + 4(0) = 0\n4. Selisih batas atas dikurangi batas bawah:\n   16 - 0 = 16.\n\n🎯 Jawaban Akhir:\n16."
    },
    {
      "id": "kal_6",
      "topic": "Titik Stasioner & Nilai Ekstrim",
      "question": "Pada titik berapakah fungsi f(x) = x^2 - 6x + 8 mencapai nilai minimum?",
      "code": "// Syarat stasioner: f'(x) = 0",
      "options": [
        "x = 3",
        "x = 6",
        "x = -3",
        "x = 0"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nFungsi mencapai titik ekstrim (stasioner) ketika turunan pertamanya sama dengan nol: f'(x) = 0.\n\n🔍 Langkah Pengerjaan:\n• f(x) = x^2 - 6x + 8\n• f'(x) = 2x - 6 = 0\n• 2x = 6 -> x = 3.\n\n🎯 Jawaban Akhir:\nx = 3."
    }
  ],
  "prediksi_uas_kalkulus": [
    {
      "id": "kal_uas_1",
      "topic": "UAS: Rekonstruksi Fungsi dari Laju Perubahan",
      "question": "Sebuah sistem pencatatan mengalami kerusakan sehingga hanya menyimpan model laju perubahan F'(x) = 6x^2 - 4x + 3. Dari data cadangan diketahui bahwa F(1) = 7. Tentukan nilai fungsi pada x = -2.",
      "code": "// Integralkan F'(x), lalu masukkan F(1) = 7 untuk cari C",
      "options": [
        "-26",
        "-22",
        "-18",
        "-30"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"F(x) = ∫ F'(x) dx = 2x^3 - 2x^2 + 3x + C.\"\n\n🔍 Langkah Pengerjaan:\n1. F(1) = 2(1)^3 - 2(1)^2 + 3(1) + C = 3 + C = 7 menghasilkan C = 4.\n2. F(-2) = 2(-8) - 2(4) + 3(-2) + 4 = -16 - 8 - 6 + 4 = -26.\n\n🎯 Jawaban Akhir:\n-26."
    },
    {
      "id": "kal_uas_2",
      "topic": "UAS: Akumulasi Data Server (Substitusi)",
      "question": "Laju akumulasi data suatu server dimodelkan oleh D'(x) = (4x + 2)(2x^2 + 2x + 1)^2. Diketahui kondisi awal D(0) = 3. Tentukan nilai D(1).",
      "code": "// u = 2x^2 + 2x + 1 -> du = (4x + 2) dx",
      "options": [
        "133/3",
        "125/3",
        "44",
        "136/3"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"D(x) = ∫ u^2 du = (1/3)(2x^2 + 2x + 1)^3 + C.\"\n\n🔍 Langkah Pengerjaan:\n1. D(0) = (1/3)(1)^3 + C = 3 menghasilkan C = 8/3.\n2. D(1) = (1/3)(2 + 2 + 1)^3 + 8/3 = 125/3 + 8/3 = 133/3.\n\n🎯 Jawaban Akhir:\n133/3."
    },
    {
      "id": "kal_uas_3",
      "topic": "UAS: Sensitivitas Algoritma (Rantai 3 Lapis)",
      "question": "Indikator sensitivitas algoritma diberikan oleh K(t) = [(3t - 2)^2 + 1]^3. Tim menganalisis sensitivitas sesaat pada t = 1. Tentukan nilai K'(1).",
      "code": "// Kupas 3 lapis: pangkat 3 -> pangkat 2 -> (3t - 2)",
      "options": [
        "72",
        "36",
        "24",
        "108"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"K'(t) = 3[(3t-2)^2 + 1]^2 * 2(3t-2) * 3.\"\n\n🔍 Langkah Pengerjaan:\n- Pada t = 1: 3(1) - 2 = 1.\n- K'(1) = 3(1^2 + 1)^2 * 2(1) * 3 = 3(4) * 6 = 72.\n\n🎯 Jawaban Akhir:\n72."
    },
    {
      "id": "kal_uas_4",
      "topic": "UAS: Sensitivitas Rasio Jaringan (Pembagian)",
      "question": "Kecepatan pemrosesan jaringan mengikuti model P(t) berikut. Tentukan laju perubahan sesaat P'(1).",
      "code": "       (t^2 + 3)^2\nP(t) = ───────────\n       (2t - 1)^3\n// Rumus: P'(t) = (u'v - uv') / v^2",
      "options": [
        "-80",
        "80",
        "-64",
        "-112"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Hitung u(1), u'(1), v(1), v'(1) terlebih dahulu lalu masukkan rumus pembagian.\"\n\n🔍 Langkah Pengerjaan:\n- u(1) = 4^2 = 16; u'(1) = 2(4)(2) = 16.\n- v(1) = 1^3 = 1; v'(1) = 3(1)^2(2) = 6.\n- P'(1) = (16*1 - 16*6) / 1^2 = 16 - 96 = -80.\n\n🎯 Jawaban Akhir:\n-80."
    },
    {
      "id": "kal_uas_5",
      "topic": "UAS: Urutan Proses Maksimum Global",
      "question": "Model efisiensi energi E(x) = -x^3 + 6x^2 - 9x + 15 diamati pada interval [0, 5]. Urutkan langkah yang tepat untuk menentukan nilai maksimum global:\nA. Membandingkan semua nilai E(x) yang diperoleh untuk memilih nilai terbesar.\nB. Menghitung turunan pertama E'(x) = -3x^2 + 12x - 9.\nC. Mengevaluasi E(x) pada titik kritis dalam interval serta ujung x = 0 dan x = 5.\nD. Menentukan kandidat titik kritis dari E'(x) = 0.",
      "code": "// Urutan: Turunkan -> Cari titik kritis -> Evaluasi -> Bandingkan",
      "options": [
        "B -> D -> C -> A",
        "D -> B -> C -> A",
        "B -> C -> D -> A",
        "C -> B -> D -> A"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Prosedur baku ekstrem global pada interval [a, b]: B menghasilkan D menghasilkan C menghasilkan A.\"\n\n🎯 Jawaban Akhir:\nB menghasilkan D menghasilkan C menghasilkan A."
    },
    {
      "id": "kal_uas_6",
      "topic": "UAS: Biaya Minimum Global pada Interval [1, 5]",
      "question": "Biaya operasional layanan komputasi dimodelkan oleh C(x) = x^3 - 6x^2 + 9x + 12 pada interval kapasitas [1, 5]. Pada nilai x berapakah biaya mencapai minimum global?",
      "code": "// C'(x) = 3x^2 - 12x + 9 = 0 -> uji x=1, x=3, x=5",
      "options": [
        "x = 3",
        "x = 1",
        "x = 5",
        "x = 2"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Bandingkan nilai C(x) di titik kritis dan kedua ujung interval [1, 5].\"\n\n🔍 Langkah Pengerjaan:\n- C'(x) = 3(x - 1)(x - 3) = 0 menghasilkan x = 1, 3.\n- C(1) = 16, C(3) = 27 - 54 + 27 + 12 = 12, C(5) = 32.\n- Terkecil adalah 12 pada x = 3.\n\n🎯 Jawaban Akhir:\nx = 3."
    },
    {
      "id": "kal_uas_7",
      "topic": "UAS: Sifat Pemecahan & Pembalikan Batas",
      "question": "Diketahui ∫ [0..3] f(x) dx = 5 dan ∫ [0..8] f(x) dx = -7. Manakah pernyataan yang BENAR?\n(1) ∫ [3..8] f(x) dx = -12\n(2) ∫ [8..3] f(x) dx = 12\n(3) ∫ [3..8] 3f(x) dx = 36",
      "code": "// ∫[0..8] = ∫[0..3] + ∫[3..8]",
      "options": [
        "(1) dan (2) benar",
        "(1) dan (3) benar",
        "(2) dan (3) benar",
        "Semua benar"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"∫[3..8] = -7 - 5 = -12. Membalik batas ke [8..3] mengubah tanda jadi +12.\"\n\n🔍 Langkah Pengerjaan:\n- (1) benar (-12), (2) benar (+12), (3) salah karena 3*(-12) = -36.\n\n🎯 Jawaban Akhir:\n(1) dan (2) benar."
    },
    {
      "id": "kal_uas_8",
      "topic": "UAS: Tinggi Geometris & Luas Total",
      "question": "Model fluktuasi performa dinyatakan oleh f(x) = x^2 - 9 pada interval [-3, 3]. Berapakah tinggi geometris tak negatif |f(x)| pada x = 0 dan berapakah luas geometris total pada [-3, 3]?",
      "code": "// Tinggi = |f(0)|; Luas = ∫ [-3..3] (9 - x^2) dx",
      "options": [
        "Tinggi = 9 dan Luas total = 36",
        "Tinggi = -9 dan Luas total = -36",
        "Tinggi = 9 dan Luas total = 18",
        "Tinggi = 0 dan Luas total = 36"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Tinggi geometris = |f(0)| = |-9| = 9. Karena di bawah sumbu x pada [-3, 3], integralkan (9 - x^2).\"\n\n🔍 Langkah Pengerjaan:\n- Luas = 2 * [9x - (1/3)x^3] dari 0..3 = 2 * (27 - 9) = 36.\n\n🎯 Jawaban Akhir:\nTinggi = 9 dan Luas total = 36."
    },
    {
      "id": "kal_uas_9",
      "topic": "UAS: Akumulasi Sinyal Periodik cos(x)sin^3(x)",
      "question": "Sebuah sistem membaca sinyal periodik dengan akumulasi I = ∫ [dari 0 sampai π/2] cos(x) * sin^3(x) dx. Tentukan nilai eksak I.",
      "code": "// u = sin(x) -> du = cos(x) dx, batas 0 sampai 1",
      "options": [
        "1/4",
        "1/3",
        "-1/4",
        "1/2"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Batas sin(0)=0 dan sin(π/2)=1.\"\n\n🔍 Langkah Pengerjaan:\n- I = ∫ [0..1] u^3 du = [(1/4)u^4] dari 0..1 = 1/4.\n\n🎯 Jawaban Akhir:\n1/4."
    },
    {
      "id": "kal_uas_10",
      "topic": "UAS: Fungsi Akumulasi A(x)",
      "question": "Fungsi akumulasi perubahan sistem diberikan oleh A(x) = ∫ [dari 2 sampai x] (4t^3 - 6t + 2) dt. Tentukan posisi titik (x, A(x)) pada grafik ketika x = 3.",
      "code": "// Integralkan terhadap t, evaluasi batas 2 sampai 3",
      "options": [
        "(3, 52)",
        "(3, 60)",
        "(3, 44)",
        "(3, 8)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"A(3) = [t^4 - 3t^2 + 2t] dari 2 sampai 3.\"\n\n🔍 Langkah Pengerjaan:\n- t = 3: 81 - 27 + 6 = 60.\n- t = 2: 16 - 12 + 4 = 8.\n- A(3) = 60 - 8 = 52 menghasilkan titik (3, 52).\n\n🎯 Jawaban Akhir:\n(3, 52)."
    },
    {
      "id": "kal_uas_11",
      "topic": "UAS: Optimasi Penampang Persegi Panjang",
      "question": "Penampang ruang penyimpanan berbentuk persegi panjang simetris terhadap sumbu y dibuat di bawah atap lengkung y = 27 - x^2 dengan alas pada sumbu x. Tentukan koordinat sudut kanan atas (x, y) agar luas penampang maksimum.",
      "code": "// L(x) = 2x(27 - x^2) = 54x - 2x^3 -> L'(x) = 0",
      "options": [
        "(3, 18)",
        "(3, 9)",
        "(2, 23)",
        "(3, 27)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"L'(x) = 54 - 6x^2 = 0 menghasilkan x^2 = 9 menghasilkan x = 3.\"\n\n🔍 Langkah Pengerjaan:\n- x = 3 menghasilkan y = 27 - 9 = 18.\n- Koordinat sudut kanan atas: (3, 18) dengan luas maksimum 108.\n\n🎯 Jawaban Akhir:\n(3, 18)."
    },
    {
      "id": "kal_uas_12",
      "topic": "UAS: Penampang Cincin Terbesar A(x)/π",
      "question": "Komponen mesin dibuat dengan memutar daerah di antara kurva y = 6 dan y = x^2 + 2 terhadap sumbu x. Tentukan titik maksimum grafik A(x)/π, dengan A(x) adalah luas penampang cincin.",
      "code": "// A(x)/π = 6^2 - (x^2 + 2)^2",
      "options": [
        "(0, 32)",
        "(0, 36)",
        "(2, 0)",
        "(0, 28)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"36 - (x^2 + 2)^2 mencapai maksimum saat (x^2 + 2) sekecil mungkin, yaitu x = 0.\"\n\n🔍 Langkah Pengerjaan:\n- Pada x = 0: 36 - 2^2 = 32 menghasilkan titik (0, 32).\n\n🎯 Jawaban Akhir:\n(0, 32)."
    },
    {
      "id": "kal_uas_13",
      "topic": "UAS: Anti-Turunan & Kondisi Awal",
      "question": "Sebuah fungsi akumulasi kinerja memiliki laju perubahan F'(x) = (6x - 4)(3x^2 - 4x + 5)^2. Diketahui kondisi awal F(1) = 2. Tentukan nilai F(2).",
      "code": "// Kata Kunci: u = 3x^2 - 4x + 5 -> du = (6x - 4) dx",
      "options": [
        "671/3",
        "729/3",
        "64/3",
        "243"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Substitusi u = 3x^2 - 4x + 5 langsung mencoret (6x - 4).\"\n\n🔍 Langkah Pengerjaan:\n1. F(x) = ∫ u^2 du = (1/3)(3x^2 - 4x + 5)^3 + C.\n2. F(1) = (1/3)(4)^3 + C = 64/3 + C = 2 menghasilkan C = -58/3.\n3. F(2) = (1/3)(12 - 8 + 5)^3 - 58/3 = (729 - 58)/3 = 671/3.\n\n🎯 Jawaban Akhir:\n671/3."
    },
    {
      "id": "kal_uas_14",
      "topic": "UAS: Urutan Proses Minimum Global",
      "question": "Model biaya C(x) = x^3 - 9x^2 + 15x + 20 pada interval [0, 6]. Urutkan proses menentukan minimum global biaya:\nA. Membandingkan seluruh nilai biaya yang telah dievaluasi.\nB. Mencari kandidat titik kritis dari C'(x) = 0.\nC. Menghitung turunan pertama fungsi biaya.\nD. Mengevaluasi fungsi pada titik kritis dan kedua ujung interval.",
      "code": "// Urutan: Turunan -> Titik Kritis -> Evaluasi -> Bandingkan",
      "options": [
        "C -> B -> D -> A",
        "B -> C -> D -> A",
        "C -> D -> B -> A",
        "D -> C -> B -> A"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Untuk mencari minimum/maksimum global pada interval tertutup [a, b]: Turunkan (C) menghasilkan Nol-kan (B) menghasilkan Uji semua titik (D) menghasilkan Bandingkan (A).\"\n\n🎯 Jawaban Akhir:\nC menghasilkan B menghasilkan D menghasilkan A."
    },
    {
      "id": "kal_uas_15",
      "topic": "UAS: Tinggi Geometris Tak Negatif",
      "question": "Sebuah model dinyatakan oleh f(x) = x^3 - 4x. Luas antara kurva dan sumbu x dihitung dengan tinggi geometris yang tidak negatif. Pada x = -1 dan x = 1, berapakah tinggi geometris masing-masing?",
      "code": "// Tinggi geometris = |f(x)|",
      "options": [
        "3 dan -3",
        "3 dan 3",
        "-3 dan 3",
        "5 dan 5"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Tinggi geometris selalu bernilai mutlak |f(x)| >= 0.\"\n\n🔍 Langkah Pengerjaan:\n- x = -1 menghasilkan f(-1) = -1 + 4 = 3 menghasilkan |f(-1)| = 3.\n- x = 1 menghasilkan f(1) = 1 - 4 = -3 menghasilkan |f(1)| = 3.\n\n🎯 Jawaban Akhir:\n3 dan 3."
    },
    {
      "id": "kal_uas_16",
      "topic": "UAS: Akumulasi Beban (Integral Substitusi)",
      "question": "Total beban komputasi dinyatakan oleh B = ∫ [dari 0 sampai 2] x(x^2 + 1)^3 dx. Berapakah nilai akumulasi beban B?",
      "code": "// u = x^2 + 1 -> du = 2x dx",
      "options": [
        "64",
        "78",
        "156",
        "312"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Ganti batas x=0..2 menjadi u=1..5.\"\n\n🔍 Langkah Pengerjaan:\n- B = (1/2) ∫ [1..5] u^3 du = (1/8) [u^4] dari 1..5\n- = (625 - 1)/8 = 624/8 = 78.\n\n🎯 Jawaban Akhir:\n78."
    },
    {
      "id": "kal_uas_17",
      "topic": "UAS: Total Keluaran Sistem Eksak",
      "question": "Total keluaran sistem adalah T = ∫ [dari 1 sampai 3] (3x^2 - 2x)(x^3 - x^2 + 2)^2 dx. Tentukan nilai eksak T.",
      "code": "// u = x^3 - x^2 + 2 -> du = (3x^2 - 2x) dx",
      "options": [
        "2664",
        "2666",
        "7992",
        "8000"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Batas baru: x=1 menghasilkan u=2; x=3 menghasilkan u=20.\"\n\n🔍 Langkah Pengerjaan:\n- T = ∫ [2..20] u^2 du = (1/3)(20^3 - 2^3) = (8000 - 8)/3 = 7992/3 = 2664.\n\n🎯 Jawaban Akhir:\n2664."
    },
    {
      "id": "kal_uas_18",
      "topic": "UAS: Volume Benda Putar (Satu Kurva)",
      "question": "Daerah tertutup antara kurva y = 2x - x^2 dan sumbu x diputar satu putaran penuh terhadap sumbu x. Tentukan volume benda putar yang terbentuk.",
      "code": "// Akar: x=0 dan x=2. V = π ∫ (2x - x^2)^2 dx",
      "options": [
        "(16/15)π",
        "(32/15)π",
        "(8/15)π",
        "(4/3)π"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Jabarkan dulu (2x - x^2)^2 = 4x^2 - 4x^3 + x^4 sebelum diintegralkan.\"\n\n🔍 Langkah Pengerjaan:\n- V = π [(4/3)x^3 - x^4 + (1/5)x^5] dari 0..2\n- = π (32/3 - 16 + 32/5) = (16/15)π.\n\n🎯 Jawaban Akhir:\n(16/15)π."
    },
    {
      "id": "kal_uas_19",
      "topic": "UAS: Rekonstruksi Fungsi dari F'(x)",
      "question": "Diketahui F'(x) = 6x^2 - 12x + 4 dengan kondisi awal F(0) = -3. Tentukan nilai F(2).",
      "code": "// Integralkan F'(x), masukkan F(0) = -3 untuk cari C",
      "options": [
        "-3",
        "3",
        "-5",
        "5"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"F(x) = 2x^3 - 6x^2 + 4x + C.\"\n\n🔍 Langkah Pengerjaan:\n- F(0) = -3 menghasilkan C = -3.\n- F(2) = 2(8) - 6(4) + 4(2) - 3 = 16 - 24 + 8 - 3 = -3.\n\n🎯 Jawaban Akhir:\n-3 (titik (2, -3))."
    },
    {
      "id": "kal_uas_20",
      "topic": "UAS: Akumulasi Sinyal Periodik",
      "question": "Tentukan hasil eksak dari I = ∫ [dari 0 sampai π/2] sin(x) * cos^2(x) dx.",
      "code": "// u = cos(x) -> du = -sin(x) dx",
      "options": [
        "1/3",
        "-1/3",
        "1/2",
        "1"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Integral dari -u^2 du dengan batas cos(0)=1 sampai cos(π/2)=0.\"\n\n🔍 Langkah Pengerjaan:\n- I = [-(1/3)cos^3(x)] dari 0..π/2 = 0 - (-1/3) = 1/3.\n\n🎯 Jawaban Akhir:\n1/3."
    },
    {
      "id": "kal_uas_21",
      "topic": "UAS: Aturan Rantai Tiga Lapis",
      "question": "Diketahui indikator kinerja K(t) = [(2t - 1)^3 + 2]^4. Berapakah nilai K'(1)?",
      "code": "// Kupas 3 lapis: pangkat 4 -> pangkat 3 -> (2t-1)",
      "options": [
        "648",
        "324",
        "216",
        "108"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"K'(t) = 4[(2t-1)^3 + 2]^3 * 3(2t-1)^2 * 2.\"\n\n🔍 Langkah Pengerjaan:\n- Pada t = 1: 2t - 1 = 1.\n- K'(1) = 4 * (1 + 2)^3 * 3(1)^2 * 2 = 24 * 27 = 648.\n\n🎯 Jawaban Akhir:\n648."
    },
    {
      "id": "kal_uas_22",
      "topic": "UAS: Titik Perpotongan Dua Kurva",
      "question": "Dua model keluaran f(x) = 6x - x^2 dan g(x) = x + 4. Di titik manakah keduanya menghasilkan keluaran identik?",
      "code": "// Syarat identik: f(x) = g(x)",
      "options": [
        "(1, 5) dan (4, 8)",
        "(1, 4) dan (4, 9)",
        "(-1, 3) dan (4, 8)",
        "(2, 6) dan (3, 7)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"6x - x^2 = x + 4 menghasilkan x^2 - 5x + 4 = 0.\"\n\n🔍 Langkah Pengerjaan:\n- (x - 1)(x - 4) = 0 menghasilkan x = 1 dan x = 4.\n- g(1) = 5 dan g(4) = 8.\n\n🎯 Jawaban Akhir:\n(1, 5) dan (4, 8)."
    },
    {
      "id": "kal_uas_23",
      "topic": "UAS: Energi Proses Komputasi",
      "question": "Perubahan energi dimodelkan oleh E'(x) = 12x^2(x^3 + 2)^3 dengan energi awal E(0) = 5. Tentukan nilai E(1).",
      "code": "// u = x^3 + 2 -> du = 3x^2 dx",
      "options": [
        "70",
        "81",
        "65",
        "76"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"E(x) = ∫ 4u^3 du = u^4 + C = (x^3 + 2)^4 + C.\"\n\n🔍 Langkah Pengerjaan:\n- E(0) = 2^4 + C = 16 + C = 5 menghasilkan C = -11.\n- E(1) = 3^4 - 11 = 81 - 11 = 70.\n\n🎯 Jawaban Akhir:\n70."
    },
    {
      "id": "kal_uas_24",
      "topic": "UAS: Aturan Pembagian & Rantai",
      "question": "Diketahui indikator sensitivitas S(x) berikut. Berapakah nilai S'(1)?",
      "code": "       (x^2 - 2x + 3)^4\nS(x) = ────────────────\n         (3x - 1)^2\n// Rumus: S'(x) = (u'v - uv') / v^2",
      "options": [
        "-12",
        "12",
        "-6",
        "0"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Pada x = 1, turunan pembilang u'(1) = 0 karena 2(1) - 2 = 0!\"\n\n🔍 Langkah Pengerjaan:\n- u(1) = 2^4 = 16, u'(1) = 0.\n- v(1) = 2^2 = 4, v'(1) = 2(2)(3) = 12.\n- S'(1) = (0*4 - 16*12) / 16 = -12.\n\n🎯 Jawaban Akhir:\n-12."
    },
    {
      "id": "kal_uas_25",
      "topic": "UAS: Luas Geometris vs Integral Tentu",
      "question": "Untuk f(x) = x^3 - 4x pada interval [-2, 2], manakah pernyataan yang BENAR?\n(1) Luas geometris dari -2 sampai 0 adalah 4.\n(2) Luas geometris dari 0 sampai 2 adalah 8.\n(3) Integral tentu dari -2 sampai 2 bernilai 0.\n(4) Luas geometris total dari -2 sampai 2 adalah 0.",
      "code": "// f(x) fungsi ganjil: luas kiri = 4, luas kanan = 4",
      "options": [
        "(1) dan (3) benar",
        "(2) dan (4) benar",
        "(1) dan (2) benar",
        "Semua benar"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Fungsi ganjil f(-x) = -f(x) menghasilkan integral tentu 0 pada [-a, a], namun luas geometrisnya = 4 + 4 = 8.\"\n\n🎯 Jawaban Akhir:\n(1) dan (3) benar."
    },
    {
      "id": "kal_uas_26",
      "topic": "UAS: Titik Stasioner Polinom",
      "question": "Model kinerja f(x) = x^3 - 6x^2 + 9x + 2. Tentukan kedua titik stasioner (x, y) fungsi tersebut.",
      "code": "// Syarat stasioner: f'(x) = 0",
      "options": [
        "(1, 6) dan (3, 2)",
        "(1, 2) dan (3, 6)",
        "(-1, -14) dan (3, 2)",
        "(0, 2) dan (3, 2)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0.\"\n\n🔍 Langkah Pengerjaan:\n- x = 1 menghasilkan f(1) = 1 - 6 + 9 + 2 = 6 menghasilkan (1, 6).\n- x = 3 menghasilkan f(3) = 27 - 54 + 27 + 2 = 2 menghasilkan (3, 2).\n\n🎯 Jawaban Akhir:\n(1, 6) dan (3, 2)."
    },
    {
      "id": "kal_uas_27",
      "topic": "UAS: Sifat Pemecahan & Pembalikan Batas",
      "question": "Diketahui ∫ [1..4] f(x) dx = 9 dan ∫ [1..7] f(x) dx = -3. Manakah pernyataan yang BENAR?\n(1) ∫ [4..7] f(x) dx = -12\n(2) ∫ [7..4] f(x) dx = 12\n(3) ∫ [4..7] 2f(x) dx = 24",
      "code": "// ∫[1..7] = ∫[1..4] + ∫[4..7]",
      "options": [
        "(1) dan (2) benar",
        "(1) dan (3) benar",
        "(2) dan (3) benar",
        "Hanya (1) benar"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"∫[4..7] = -3 - 9 = -12. Membalik batas [7..4] membalik tanda jadi +12.\"\n\n🎯 Jawaban Akhir:\n(1) dan (2) benar."
    },
    {
      "id": "kal_uas_28",
      "topic": "UAS: Volume Metode Cincin (y=4 & y=x^2)",
      "question": "Daerah tertutup antara y = 4 dan y = x^2 diputar 360° mengelilingi sumbu x. Tentukan volume komponen yang dihasilkan.",
      "code": "// Potong di x = -2 dan x = 2. R = 4, r = x^2",
      "options": [
        "(256/5)π",
        "(128/5)π",
        "(64/5)π",
        "(512/15)π"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"V = π ∫ [-2..2] (4^2 - (x^2)^2) dx = 2π ∫ [0..2] (16 - x^4) dx.\"\n\n🔍 Langkah Pengerjaan:\n- = 2π [16x - (1/5)x^5] dari 0..2 = 2π(32 - 32/5) = (256/5)π.\n\n🎯 Jawaban Akhir:\n(256/5)π."
    },
    {
      "id": "kal_uas_29",
      "topic": "UAS: Titik Maksimum Laju Perubahan P'(x)",
      "question": "Keuntungan dimodelkan oleh P(x) = -x^3 + 6x^2 - 9x + 4. Tentukan titik maksimum dari grafik laju perubahan P'(x).",
      "code": "// Maksimum P'(x) terjadi saat P''(x) = 0",
      "options": [
        "(2, 3)",
        "(2, 2)",
        "(1, 0)",
        "(3, 0)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"P'(x) = -3x^2 + 12x - 9. Puncak P'(x) saat P''(x) = -6x + 12 = 0 menghasilkan x = 2.\"\n\n🔍 Langkah Pengerjaan:\n- P'(2) = -3(4) + 12(2) - 9 = 3.\n\n🎯 Jawaban Akhir:\n(2, 3)."
    },
    {
      "id": "kal_uas_30",
      "topic": "UAS: Fungsi Akumulasi A(x)",
      "question": "Diketahui fungsi akumulasi A(x) = ∫ [dari 1 sampai x] (3t^2 - 4t + 1) dt. Berapakah nilai A(2)?",
      "code": "// Integralkan terhadap t, masukkan batas 1 sampai 2",
      "options": [
        "2",
        "4",
        "0",
        "1"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"A(2) = [t^3 - 2t^2 + t] dari 1 sampai 2.\"\n\n🔍 Langkah Pengerjaan:\n- = (8 - 8 + 2) - (1 - 2 + 1) = 2 - 0 = 2.\n\n🎯 Jawaban Akhir:\n2."
    },
    {
      "id": "kal_uas_31",
      "topic": "UAS: Titik Potong Sebelum Hitung Luas",
      "question": "Sebuah area dibatasi oleh f(x) = 3x - 1 dan g(x) = x^2 + 1. Tentukan kedua titik perpotongannya.",
      "code": "// x^2 + 1 = 3x - 1 -> x^2 - 3x + 2 = 0",
      "options": [
        "(1, 2) dan (2, 5)",
        "(1, 3) dan (2, 5)",
        "(-1, -4) dan (2, 5)",
        "(0, -1) dan (2, 5)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"(x - 1)(x - 2) = 0 menghasilkan x = 1 dan x = 2.\"\n\n🔍 Langkah Pengerjaan:\n- f(1) = 2 menghasilkan (1, 2).\n- f(2) = 5 menghasilkan (2, 5).\n\n🎯 Jawaban Akhir:\n(1, 2) dan (2, 5)."
    },
    {
      "id": "kal_uas_32",
      "topic": "UAS: Optimasi Persegi Panjang di Bawah Kurva",
      "question": "Persegi panjang simetris terhadap sumbu y dibuat di bawah kurva y = 12 - x^2 dengan alas pada sumbu x. Tentukan luas maksimumnya.",
      "code": "// Lebar = 2x, Tinggi = 12 - x^2 -> L(x) = 2x(12 - x^2)",
      "options": [
        "32",
        "24",
        "16",
        "48"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"L'(x) = 24 - 6x^2 = 0 menghasilkan x = 2.\"\n\n🔍 Langkah Pengerjaan:\n- L(2) = 2(2)(12 - 4) = 4 * 8 = 32.\n\n🎯 Jawaban Akhir:\n32."
    },
    {
      "id": "kal_uas_33",
      "topic": "UAS: Perubahan Sesaat f'(1)",
      "question": "Diketahui f(x) = (x^2 - 4)^2. Tentukan nilai turunan pertama f'(1).",
      "code": "// f'(x) = 2(x^2 - 4)(2x)",
      "options": [
        "-12",
        "12",
        "-6",
        "9"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"f'(x) = 4x(x^2 - 4).\"\n\n🔍 Langkah Pengerjaan:\n- f'(1) = 4(1)(1 - 4) = -12.\n\n🎯 Jawaban Akhir:\n-12."
    },
    {
      "id": "kal_uas_34",
      "topic": "UAS: Kontribusi Maksimum Kulit Tabung",
      "question": "Fungsi kontribusi volume kulit tabung dinyatakan oleh h(x) = 2πx(12 - 4x^2) pada kuadran I. Tentukan nilai x yang menghasilkan kontribusi maksimum.",
      "code": "// h'(x) = 2π(12 - 12x^2) = 0",
      "options": [
        "x = 1",
        "x = 2",
        "x = √3",
        "x = 0"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"h'(x) = 0 menghasilkan 12 - 12x^2 = 0 menghasilkan x = 1 (kuadran I).\"\n\n🎯 Jawaban Akhir:\nx = 1."
    },
    {
      "id": "kal_uas_35",
      "topic": "UAS: Biaya Minimum Global pada Interval",
      "question": "Biaya operasional C(x) = x^3 - 12x^2 + 36x + 10 pada interval [1, 7]. Nilai x berapakah yang menghasilkan biaya paling rendah secara global?",
      "code": "// Cek x=1, x=7, dan titik kritis C'(x) = 0",
      "options": [
        "x = 6",
        "x = 2",
        "x = 1",
        "x = 7"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"C'(x) = 3(x-2)(x-6) = 0 menghasilkan kandidat: x = 1, 2, 6, 7.\"\n\n🔍 Langkah Pengerjaan:\n- C(1) = 35, C(2) = 42, C(6) = 10, C(7) = 17.\n- Paling rendah adalah 10 saat x = 6.\n\n🎯 Jawaban Akhir:\nx = 6."
    },
    {
      "id": "kal_uas_36",
      "topic": "UAS: Laju Perubahan Sesaat P'(1)",
      "question": "Kecepatan pemrosesan P(t) mengikuti model berikut. Tentukan nilai P'(1).",
      "code": "       (t^2 + 1)^3\nP(t) = ───────────\n        (t + 2)^2\n// Rumus: P'(t) = (u'v - uv') / v^2",
      "options": [
        "56/27",
        "168/27",
        "24/9",
        "8/9"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"u(1)=8, u'(1)=3(4)(2)=24, v(1)=9, v'(1)=2(3)(1)=6.\"\n\n🔍 Langkah Pengerjaan:\n- P'(1) = (24*9 - 8*6) / 81 = (216 - 48) / 81 = 168/81 = 56/27.\n\n🎯 Jawaban Akhir:\n56/27."
    },
    {
      "id": "kal_uas_37",
      "topic": "UAS: Urutan Metode Substitusi",
      "question": "Urutkan langkah menentukan antiturunan dari ∫ 6x(x^2 + 4)^2 dx:\nA. Mengintegralkan bentuk 3 ∫ u^2 du.\nB. Mengembalikan hasil ke x dan menambahkan konstanta.\nC. Mengidentifikasi hubungan du = 2x dx.\nD. Menentukan substitusi u = x^2 + 4.",
      "code": "// Pilih u -> Cari du -> Integralkan u -> Kembalikan ke x",
      "options": [
        "D -> C -> A -> B",
        "C -> D -> A -> B",
        "D -> A -> C -> B",
        "A -> D -> C -> B"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Urutan baku substitusi: D menghasilkan C menghasilkan A menghasilkan B.\"\n\n🎯 Jawaban Akhir:\nD menghasilkan C menghasilkan A menghasilkan B."
    },
    {
      "id": "kal_uas_38",
      "topic": "UAS: Urutan Aturan Rantai (Dalam ke Luar)",
      "question": "Untuk y = [sin(2x^2 + 1)]^3, urutkan dari identifikasi fungsi dalam hingga penggabungan turunan:\nA. Menentukan v = sin(u)\nB. Menggabungkan dy/dx = (dy/dv)(dv/du)(du/dx)\nC. Menentukan u = 2x^2 + 1\nD. Menentukan y = v^3",
      "code": "// Dari paling dalam (u) -> tengah (v) -> luar (y) -> gabung",
      "options": [
        "C -> A -> D -> B",
        "D -> A -> C -> B",
        "C -> D -> A -> B",
        "A -> C -> D -> B"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Identifikasi dari dalam ke luar: u (C) menghasilkan v (A) menghasilkan y (D) menghasilkan gabung (B).\"\n\n🎯 Jawaban Akhir:\nC menghasilkan A menghasilkan D menghasilkan B."
    },
    {
      "id": "kal_uas_39",
      "topic": "UAS: Penampang Cincin Terbesar",
      "question": "Daerah antara y = 5 dan y = x^2 + 1 diputar terhadap sumbu x. Tentukan titik maksimum grafik A(x)/π, dengan A(x) adalah luas penampang cincin.",
      "code": "// A(x)/π = 5^2 - (x^2 + 1)^2",
      "options": [
        "(0, 24)",
        "(0, 25)",
        "(2, 0)",
        "(0, 16)"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"25 - (x^2 + 1)^2 terbesar saat x^2 + 1 paling kecil, yaitu x = 0.\"\n\n🔍 Langkah Pengerjaan:\n- Pada x = 0: 25 - 1^2 = 24 menghasilkan titik (0, 24).\n\n🎯 Jawaban Akhir:\n(0, 24)."
    },
    {
      "id": "kal_uas_40",
      "topic": "UAS: Luas Tertutup Dua Kurva",
      "question": "Tentukan luas geometris daerah tertutup di antara f(x) = x^2 - 4x + 3 dan g(x) = x + 3.",
      "code": "// Potong di x = 0 dan x = 5. Atas: g(x), Bawah: f(x)",
      "options": [
        "125/6",
        "125/3",
        "25/6",
        "75/2"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"L = ∫ [0..5] ((x + 3) - (x^2 - 4x + 3)) dx = ∫ [0..5] (5x - x^2) dx.\"\n\n🔍 Langkah Pengerjaan:\n- = [(5/2)x^2 - (1/3)x^3] dari 0..5 = 125/2 - 125/3 = 125/6.\n\n🎯 Jawaban Akhir:\n125/6."
    }
  ]
};
export const MODULE_NAMES = {
  "limit_turunan": "1. Limit & Turunan (Kalkulus Diferensial)",
  "integral": "2. Integral & Aplikasi (Kalkulus Integral)",
  "prediksi_uas_kalkulus": "3. Prediksi UAS Kalkulus"
};
export const DIKTAT = [
  {
    "title": "Ringkasan Rumus Penting Kalkulus",
    "points": [
      "Limit 0/0: Selesaikan dengan faktorisasi, perkalian sekawan akar, atau aturan L'Hopital.",
      "Turunan Aljabar: d/dx(x^n) = n * x^(n-1). Aturan rantai (Kupas Bawang): d/dx(f(g(x))) = f'(g(x)) * g'(x).",
      "Aturan Perkalian & Pembagian: (uv)' = u'v + uv', dan (u/v)' = (u'v - uv') / v^2.",
      "Turunan Implisit: Turunkan seperti biasa, tapi setiap habis menurunkan huruf y wajib tempel y'.",
      "Garis Singgung & Normal: Singgung y - y0 = m(x - x0), Normal m_n = -1/m.",
      "Integral Dasar: ∫ x^n dx = (1/(n+1)) * x^(n+1) + C (n != -1); ∫ (1/x) dx = ln|x| + C.",
      "Substitusi vs Parsial: Substitusi jika turunan isi akar/kurung bisa mencoret variabel luar; Parsial (LIATE) jika beda kasta.",
      "Luas & Volume: Luas Δx (Atas - Bawah) atau Δy (Kanan - Kiri). Volume Cincin: π ∫ (R_luar^2 - r_dalam^2) dx."
    ]
  }
];
