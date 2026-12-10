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
      "topic": "UAS: Aturan Rantai (Kupas Bawang)",
      "question": "Diketahui y = (3x^2 - 2x + 1)^15. Berapakah nilai y'(1)? (Boleh pakai kalkulator manual)",
      "code": "// Kata Kunci: Kurung pangkat besar -> Kupas Bawang (Luar * Dalam)",
      "options": [
        "983.040",
        "245.760",
        "16.384",
        "1.966.080"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Kupas kulit bawang dari paling luar ke paling dalam: turunkan bungkus luarnya sambil isi dalamnya tetap utuh, lalu kalikan dengan turunan isi dalamnya!\"\n\n🔍 Langkah Pengerjaan:\n1. Lapis luar: 15 * (3x^2 - 2x + 1)^14\n2. Lapis dalam: turunan (3x^2 - 2x + 1) = (6x - 2)\n3. Gabung: y' = 15(3x^2 - 2x + 1)^14 * (6x - 2)\n4. Substitusi x = 1:\n   • Isi kurung: 3(1)^2 - 2(1) + 1 = 2\n   • Turunan isi: 6(1) - 2 = 4\n   • y'(1) = 15 * 2^14 * 4 = 60 * 16.384 = 983.040\n\n🎯 Jawaban Akhir:\n983.040."
    },
    {
      "id": "kal_uas_2",
      "topic": "UAS: Perkalian + Aturan Rantai",
      "question": "Tentukan nilai y'(1) untuk fungsi y = (x^2 + 1)^3 * sin(2x - 2).",
      "code": "// Kata Kunci: u * v -> u'v + uv' (sin(0) = 0, cos(0) = 1)",
      "options": [
        "8",
        "16",
        "12",
        "0"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Jika dua fungsi dikalikan, wajib pakai u'v + uv' dulu, baru masing-masing diturunkan dengan Aturan Rantai.\"\n\n🔍 Langkah Pengerjaan:\n• u = (x^2 + 1)^3 -> u' = 3(x^2 + 1)^2 * (2x) = 6x(x^2 + 1)^2\n• v = sin(2x - 2) -> v' = 2*cos(2x - 2)\n• y'(1) = 6(1)(2)^2 * sin(0) + (2)^3 * 2*cos(0)\n• y'(1) = 0 + 8 * 2(1) = 16\n\n⚠️ Jebakan:\nJangan mengalikan u' * v' secara langsung!\n\n🎯 Jawaban Akhir:\n16."
    },
    {
      "id": "kal_uas_3",
      "topic": "UAS: Turunan Fungsi Komposisi Abstrak",
      "question": "Diketahui f(1) = 4, f'(1) = 5, g(0) = 1, dan g'(0) = -3. Berapakah nilai (f o g)'(0)?",
      "code": "// (f o g)'(x) = f'(g(x)) * g'(x)",
      "options": [
        "-12",
        "20",
        "-15",
        "15"
      ],
      "correct": 2,
      "explanation": "🔑 Kata Kunci:\n\"Simbol (f o g)'(0) langsung diterjemahkan menjadi f'(g(0)) * g'(0).\"\n\n🔍 Langkah Pengerjaan:\n1. (f o g)'(0) = f'(g(0)) * g'(0)\n2. Diketahui g(0) = 1 dan g'(0) = -3\n3. Maka = f'(1) * (-3) = 5 * (-3) = -15.\n(Data f(1) = 4 hanya pengecoh!)\n\n🎯 Jawaban Akhir:\n-15."
    },
    {
      "id": "kal_uas_4",
      "topic": "UAS: Turunan Implisit & Garis Singgung",
      "question": "Diketahui kurva implisit x^2*y^2 - xy - 6 = 0. Pada absis x = 1, kurva memiliki dua titik potong (1, 3) dan (1, -2). Berapakah gradien garis singgung (m) dan persamaan garis singgung di titik (1, 3)?",
      "code": "// Kata Kunci: Setiap menurunkan y, tempel y' di belakangnya!",
      "options": [
        "m = -3, garis singgung: y = -3x + 6",
        "m = 3, garis singgung: y = 3x",
        "m = 2, garis singgung: y = 2x + 1",
        "m = -1/3, garis singgung: y = -1/3x + 10/3"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Turunkan seperti biasa, tapi setiap habis menurunkan huruf y wajib tempel y'. Untuk garis normal, gradiennya m_n = -1/m.\"\n\n🔍 Langkah Pengerjaan:\n1. Turunkan implisit x^2*y^2 - xy - 6 = 0:\n   (2xy^2 + 2x^2*y*y') - (y + xy') = 0\n   y'(2x^2*y - x) = y - 2xy^2\n   y' = (y - 2xy^2) / (2x^2*y - x)\n2. Masukkan titik (1, 3):\n   m = (3 - 2(1)(9)) / (2(1)(3) - 1) = -15 / 5 = -3\n3. Garis singgung: y - 3 = -3(x - 1) -> y = -3x + 6.\n\n🎯 Jawaban Akhir:\nm = -3, y = -3x + 6."
    },
    {
      "id": "kal_uas_5",
      "topic": "UAS: Hampiran Diferensial",
      "question": "Dengan menggunakan hampiran diferensial f(x + Δx) ≈ f(x) + f'(x)Δx, berapakah taksiran nilai ∛28 (akar pangkat tiga dari 28)?",
      "code": "// Pilih x = 27 karena ∛27 = 3 bulat, dan Δx = 28 - 27 = 1",
      "options": [
        "3,0185",
        "3,0370",
        "3,1111",
        "3,0270"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Cari angka tetangga yang akarnya bulat sebagai x, selisihnya sebagai Δx, lalu pakai: nilai asli + turunan dikali selisih.\"\n\n🔍 Langkah Pengerjaan:\n1. f(x) = x^(1/3) -> f'(x) = 1 / (3 * (∛x)^2)\n2. Pilih x = 27 dan Δx = 1:\n   • f(27) = ∛27 = 3\n   • f'(27) = 1 / (3 * 3^2) = 1/27 ≈ 0,0370\n3. ∛28 ≈ 3 + (1/27)(1) = 3,0370.\n\n🎯 Jawaban Akhir:\n3,0370."
    },
    {
      "id": "kal_uas_6",
      "topic": "UAS: Optimasi Volume Maksimum",
      "question": "Sebuah kotak tanpa tutup dibuat dari karton persegi 12 cm x 12 cm dengan memotong persegi x cm x x cm di keempat sudutnya lalu melipatnya. Berapakah ukuran x agar volume kotak maksimum dan berapa volume maksimumnya?",
      "code": "// V(x) = x(12 - 2x)^2, syarat 0 < x < 6, puncak saat V'(x) = 0",
      "options": [
        "x = 3 cm, V_maks = 108 cm^3",
        "x = 2 cm, V_maks = 128 cm^3",
        "x = 4 cm, V_maks = 64 cm^3",
        "x = 1 cm, V_maks = 100 cm^3"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Maksimum atau minimum pasti terjadi di puncak atau lembah kurva, yaitu saat V'(x) = 0!\"\n\n🔍 Langkah Pengerjaan:\n1. V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x\n2. V'(x) = 12x^2 - 96x + 144 = 0 (bagi 12)\n   x^2 - 8x + 12 = 0 -> (x - 2)(x - 6) = 0\n3. Karena 0 < x < 6, pilih x = 2 cm.\n4. Uji V''(2) = 24(2) - 96 = -48 < 0 (sah maksimum).\n5. V(2) = 2 * (12 - 4)^2 = 2 * 64 = 128 cm^3.\n\n🎯 Jawaban Akhir:\nx = 2 cm, V_maks = 128 cm^3."
    },
    {
      "id": "kal_uas_7",
      "topic": "UAS: Integral Substitusi",
      "question": "Hasil dari ∫ 6x^2 * √(x^3 + 4) dx adalah...",
      "code": "// Kata Kunci: Di luar akar (6x^2) mirip turunan isi akar (3x^2)",
      "options": [
        "(4/3)(x^3 + 4)^(3/2) + C",
        "(2/3)(x^3 + 4)^(3/2) + C",
        "2(x^3 + 4)^(1/2) + C",
        "(4/3)(x^3 + 4)^(1/2) + C"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Jika turunan isi akar bisa mencoret variabel di luar akar, gunakan Metode Substitusi!\"\n\n🔍 Langkah Pengerjaan:\n1. Misal u = x^3 + 4 -> du = 3x^2 dx -> dx = du / (3x^2)\n2. ∫ 6x^2 * u^(1/2) * (du / 3x^2) = ∫ 2 u^(1/2) du\n3. = 2 * (2/3) u^(3/2) + C = (4/3)(x^3 + 4)^(3/2) + C.\n\n🎯 Jawaban Akhir:\n(4/3)(x^3 + 4)^(3/2) + C."
    },
    {
      "id": "kal_uas_8",
      "topic": "UAS: Integral Parsial (LIATE)",
      "question": "Hasil dari ∫ (4x + 2) * cos(2x) dx adalah...",
      "code": "// Kata Kunci: Beda kasta (Aljabar * Trigono) -> ∫ u dv = uv - ∫ v du",
      "options": [
        "(2x + 1)sin(2x) - cos(2x) + C",
        "(2x + 1)sin(2x) + cos(2x) + C",
        "(4x + 2)sin(2x) + 2cos(2x) + C",
        "(2x + 1)cos(2x) + sin(2x) + C"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Pilih u ikut antrean LIATE: Aljabar (4x+2) lebih dulu daripada Trigonometri cos(2x).\"\n\n🔍 Langkah Pengerjaan:\n• u = 4x + 2 -> du = 4 dx\n• dv = cos(2x) dx -> v = (1/2)sin(2x)\n• uv - ∫ v du = (4x + 2)(1/2)sin(2x) - ∫ (1/2)sin(2x) * 4 dx\n• = (2x + 1)sin(2x) - ∫ 2sin(2x) dx\n• = (2x + 1)sin(2x) + cos(2x) + C.\n\n🎯 Jawaban Akhir:\n(2x + 1)sin(2x) + cos(2x) + C."
    },
    {
      "id": "kal_uas_9",
      "topic": "UAS: Integral Pecahan Parsial",
      "question": "Hasil dari ∫ (5x - 1) / (x^2 - x - 2) dx adalah...",
      "code": "// Faktorkan penyebut: (x - 2)(x + 1) -> A/(x-2) + B/(x+1)",
      "options": [
        "2 ln|x - 2| + 3 ln|x + 1| + C",
        "3 ln|x - 2| + 2 ln|x + 1| + C",
        "3 ln|x - 2| - 2 ln|x + 1| + C",
        "5 ln|x^2 - x - 2| + C"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Pecah satu pecahan gemuk menjadi dua pecahan kurus supaya bisa diintegralkan menjadi ln.\"\n\n🔍 Langkah Pengerjaan:\n1. (5x - 1) / ((x - 2)(x + 1)) = A/(x - 2) + B/(x + 1)\n2. 5x - 1 = A(x + 1) + B(x - 2)\n3. Masukkan x = 2: 9 = 3A -> A = 3\n4. Masukkan x = -1: -6 = -3B -> B = 2\n5. ∫ (3/(x-2) + 2/(x+1)) dx = 3 ln|x - 2| + 2 ln|x + 1| + C.\n\n🎯 Jawaban Akhir:\n3 ln|x - 2| + 2 ln|x + 1| + C."
    },
    {
      "id": "kal_uas_10",
      "topic": "UAS: Integral Tentu Pangkat Besar",
      "question": "Hitunglah nilai desimal dari ∫ [dari 1 sampai 3] 3x^2 * (x^3 + 2)^4 dx (gunakan kalkulator manual).",
      "code": "// u = x^3 + 2 -> batas x=1 jadi u=3, batas x=3 jadi u=29",
      "options": [
        "4.102.181,2",
        "4.102.229,8",
        "20.510.906,0",
        "3.984.120,4"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Kalau pakai substitusi pada integral tentu, langsung ganti juga batas bawah dan batas atasnya dari x ke u!\"\n\n🔍 Langkah Pengerjaan:\n1. u = x^3 + 2 -> du = 3x^2 dx\n2. Batas baru: x=1 -> u=3; x=3 -> u=29\n3. ∫ [3..29] u^4 du = [(1/5) u^5] dari 3 ke 29\n4. = (29^5 - 3^5) / 5 = (20.511.149 - 243) / 5 = 20.510.906 / 5 = 4.102.181,2.\n\n🎯 Jawaban Akhir:\n4.102.181,2."
    },
    {
      "id": "kal_uas_11",
      "topic": "UAS: Luas Daerah (Jebakan Bawah Sumbu-X)",
      "question": "Luas daerah yang dibatasi kurva y = x^2 - 4x dan sumbu-x dari x = 0 sampai x = 5 adalah...",
      "code": "// Cek akar: x = 0 dan x = 4! Pada [0,4] kurva di bawah sumbu-x.",
      "options": [
        "8,33 satuan luas",
        "10,67 satuan luas",
        "13 satuan luas",
        "15 satuan luas"
      ],
      "correct": 2,
      "explanation": "🔑 Kata Kunci:\n\"Luas tidak boleh negatif! Jika kurva memotong sumbu-x di tengah jalan (x=4), wajib dipecah jadi dua integral.\"\n\n🔍 Langkah Pengerjaan:\n1. L1 [0..4] (di bawah sumbu-x): ∫ (4x - x^2) dx = [2x^2 - (1/3)x^3] dari 0..4 = 32 - 64/3 = 32/3.\n2. L2 [4..5] (di atas sumbu-x): ∫ (x^2 - 4x) dx = [(1/3)x^3 - 2x^2] dari 4..5 = (-25/3) - (-32/3) = 7/3.\n3. Total = 32/3 + 7/3 = 39/3 = 13 satuan luas.\n\n🎯 Jawaban Akhir:\n13 satuan luas."
    },
    {
      "id": "kal_uas_12",
      "topic": "UAS: Volume Benda Putar (Metode Cincin)",
      "question": "Daerah tertutup yang dibatasi oleh kurva y = x^2 dan garis y = 2x diputar 360° mengelilingi sumbu-x. Berapakah volume benda putar yang terbentuk?",
      "code": "// Metode Cincin: V = π ∫ (R_luar^2 - r_dalam^2) dx",
      "options": [
        "(32/15)π satuan volume",
        "(64/15)π satuan volume",
        "(16/5)π satuan volume",
        "(128/15)π satuan volume"
      ],
      "correct": 1,
      "explanation": "🔑 Kata Kunci:\n\"Rumus Cincin: R_luar dikuadratkan dikurangi r_dalam dikuadratkan: π ∫ (R^2 - r^2) dx.\"\n\n🔍 Langkah Pengerjaan:\n1. Titik potong: x^2 = 2x -> x = 0 dan x = 2.\n2. Uji x = 1: garis y = 2 (R_luar = 2x), parabola y = 1 (r_dalam = x^2).\n3. V = π ∫ [0..2] ((2x)^2 - (x^2)^2) dx = π ∫ [0..2] (4x^2 - x^4) dx\n4. = π [(4/3)x^3 - (1/5)x^5] dari 0..2 = π (32/3 - 32/5) = (64/15)π.\n\n🎯 Jawaban Akhir:\n(64/15)π satuan volume."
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
      "explanation": "🔑 Kata Kunci:\n\"Substitusi u = 3x^2 - 4x + 5 langsung mencoret (6x - 4).\"\n\n🔍 Langkah Pengerjaan:\n1. F(x) = ∫ u^2 du = (1/3)(3x^2 - 4x + 5)^3 + C.\n2. F(1) = (1/3)(4)^3 + C = 64/3 + C = 2 -> C = -58/3.\n3. F(2) = (1/3)(12 - 8 + 5)^3 - 58/3 = (729 - 58)/3 = 671/3.\n\n🎯 Jawaban Akhir:\n671/3."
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
      "explanation": "🔑 Kata Kunci:\n\"Untuk mencari minimum/maksimum global pada interval tertutup [a, b]: Turunkan (C) -> Nol-kan (B) -> Uji semua titik (D) -> Bandingkan (A).\"\n\n🎯 Jawaban Akhir:\nC -> B -> D -> A."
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
      "explanation": "🔑 Kata Kunci:\n\"Tinggi geometris selalu bernilai mutlak |f(x)| >= 0.\"\n\n🔍 Langkah Pengerjaan:\n• x = -1 -> f(-1) = -1 + 4 = 3 -> |f(-1)| = 3.\n• x = 1 -> f(1) = 1 - 4 = -3 -> |f(1)| = 3.\n\n🎯 Jawaban Akhir:\n3 dan 3."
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
      "explanation": "🔑 Kata Kunci:\n\"Ganti batas x=0..2 menjadi u=1..5.\"\n\n🔍 Langkah Pengerjaan:\n• B = (1/2) ∫ [1..5] u^3 du = (1/8) [u^4] dari 1..5\n• = (625 - 1)/8 = 624/8 = 78.\n\n🎯 Jawaban Akhir:\n78."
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
      "explanation": "🔑 Kata Kunci:\n\"Batas baru: x=1 -> u=2; x=3 -> u=20.\"\n\n🔍 Langkah Pengerjaan:\n• T = ∫ [2..20] u^2 du = (1/3)(20^3 - 2^3) = (8000 - 8)/3 = 7992/3 = 2664.\n\n🎯 Jawaban Akhir:\n2664."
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
      "explanation": "🔑 Kata Kunci:\n\"Jabarkan dulu (2x - x^2)^2 = 4x^2 - 4x^3 + x^4 sebelum diintegralkan.\"\n\n🔍 Langkah Pengerjaan:\n• V = π [(4/3)x^3 - x^4 + (1/5)x^5] dari 0..2\n• = π (32/3 - 16 + 32/5) = (16/15)π.\n\n🎯 Jawaban Akhir:\n(16/15)π."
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
      "explanation": "🔑 Kata Kunci:\n\"F(x) = 2x^3 - 6x^2 + 4x + C.\"\n\n🔍 Langkah Pengerjaan:\n• F(0) = -3 -> C = -3.\n• F(2) = 2(8) - 6(4) + 4(2) - 3 = 16 - 24 + 8 - 3 = -3.\n\n🎯 Jawaban Akhir:\n-3 (titik (2, -3))."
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
      "explanation": "🔑 Kata Kunci:\n\"Integral dari -u^2 du dengan batas cos(0)=1 sampai cos(π/2)=0.\"\n\n🔍 Langkah Pengerjaan:\n• I = [-(1/3)cos^3(x)] dari 0..π/2 = 0 - (-1/3) = 1/3.\n\n🎯 Jawaban Akhir:\n1/3."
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
      "explanation": "🔑 Kata Kunci:\n\"K'(t) = 4[(2t-1)^3 + 2]^3 * 3(2t-1)^2 * 2.\"\n\n🔍 Langkah Pengerjaan:\n• Pada t = 1: 2t - 1 = 1.\n• K'(1) = 4 * (1 + 2)^3 * 3(1)^2 * 2 = 24 * 27 = 648.\n\n🎯 Jawaban Akhir:\n648."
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
      "explanation": "🔑 Kata Kunci:\n\"6x - x^2 = x + 4 -> x^2 - 5x + 4 = 0.\"\n\n🔍 Langkah Pengerjaan:\n• (x - 1)(x - 4) = 0 -> x = 1 dan x = 4.\n• g(1) = 5 dan g(4) = 8.\n\n🎯 Jawaban Akhir:\n(1, 5) dan (4, 8)."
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
      "explanation": "🔑 Kata Kunci:\n\"E(x) = ∫ 4u^3 du = u^4 + C = (x^3 + 2)^4 + C.\"\n\n🔍 Langkah Pengerjaan:\n• E(0) = 2^4 + C = 16 + C = 5 -> C = -11.\n• E(1) = 3^4 - 11 = 81 - 11 = 70.\n\n🎯 Jawaban Akhir:\n70."
    },
    {
      "id": "kal_uas_24",
      "topic": "UAS: Aturan Pembagian & Rantai",
      "question": "Diketahui S(x) = (x^2 - 2x + 3)^4 / (3x - 1)^2. Berapakah nilai S'(1)?",
      "code": "// S'(x) = (u'v - uv') / v^2",
      "options": [
        "-12",
        "12",
        "-6",
        "0"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"Pada x = 1, turunan pembilang u'(1) = 0 karena 2(1) - 2 = 0!\"\n\n🔍 Langkah Pengerjaan:\n• u(1) = 2^4 = 16, u'(1) = 0.\n• v(1) = 2^2 = 4, v'(1) = 2(2)(3) = 12.\n• S'(1) = (0*4 - 16*12) / 16 = -12.\n\n🎯 Jawaban Akhir:\n-12."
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
      "explanation": "🔑 Kata Kunci:\n\"f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0.\"\n\n🔍 Langkah Pengerjaan:\n• x = 1 -> f(1) = 1 - 6 + 9 + 2 = 6 -> (1, 6).\n• x = 3 -> f(3) = 27 - 54 + 27 + 2 = 2 -> (3, 2).\n\n🎯 Jawaban Akhir:\n(1, 6) dan (3, 2)."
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
      "explanation": "🔑 Kata Kunci:\n\"V = π ∫ [-2..2] (4^2 - (x^2)^2) dx = 2π ∫ [0..2] (16 - x^4) dx.\"\n\n🔍 Langkah Pengerjaan:\n• = 2π [16x - (1/5)x^5] dari 0..2 = 2π(32 - 32/5) = (256/5)π.\n\n🎯 Jawaban Akhir:\n(256/5)π."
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
      "explanation": "🔑 Kata Kunci:\n\"P'(x) = -3x^2 + 12x - 9. Puncak P'(x) saat P''(x) = -6x + 12 = 0 -> x = 2.\"\n\n🔍 Langkah Pengerjaan:\n• P'(2) = -3(4) + 12(2) - 9 = 3.\n\n🎯 Jawaban Akhir:\n(2, 3)."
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
      "explanation": "🔑 Kata Kunci:\n\"A(2) = [t^3 - 2t^2 + t] dari 1 sampai 2.\"\n\n🔍 Langkah Pengerjaan:\n• = (8 - 8 + 2) - (1 - 2 + 1) = 2 - 0 = 2.\n\n🎯 Jawaban Akhir:\n2."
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
      "explanation": "🔑 Kata Kunci:\n\"(x - 1)(x - 2) = 0 -> x = 1 dan x = 2.\"\n\n🔍 Langkah Pengerjaan:\n• f(1) = 2 -> (1, 2).\n• f(2) = 5 -> (2, 5).\n\n🎯 Jawaban Akhir:\n(1, 2) dan (2, 5)."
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
      "explanation": "🔑 Kata Kunci:\n\"L'(x) = 24 - 6x^2 = 0 -> x = 2.\"\n\n🔍 Langkah Pengerjaan:\n• L(2) = 2(2)(12 - 4) = 4 * 8 = 32.\n\n🎯 Jawaban Akhir:\n32."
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
      "explanation": "🔑 Kata Kunci:\n\"f'(x) = 4x(x^2 - 4).\"\n\n🔍 Langkah Pengerjaan:\n• f'(1) = 4(1)(1 - 4) = -12.\n\n🎯 Jawaban Akhir:\n-12."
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
      "explanation": "🔑 Kata Kunci:\n\"h'(x) = 0 -> 12 - 12x^2 = 0 -> x = 1 (kuadran I).\"\n\n🎯 Jawaban Akhir:\nx = 1."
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
      "explanation": "🔑 Kata Kunci:\n\"C'(x) = 3(x-2)(x-6) = 0 -> kandidat: x = 1, 2, 6, 7.\"\n\n🔍 Langkah Pengerjaan:\n• C(1) = 35, C(2) = 42, C(6) = 10, C(7) = 17.\n• Paling rendah adalah 10 saat x = 6.\n\n🎯 Jawaban Akhir:\nx = 6."
    },
    {
      "id": "kal_uas_36",
      "topic": "UAS: Laju Perubahan Sesaat P'(1)",
      "question": "Kecepatan pemrosesan P(t) = (t^2 + 1)^3 / (t + 2)^2. Tentukan nilai P'(1).",
      "code": "// P'(t) = (u'v - uv') / v^2",
      "options": [
        "56/27",
        "168/27",
        "24/9",
        "8/9"
      ],
      "correct": 0,
      "explanation": "🔑 Kata Kunci:\n\"u(1)=8, u'(1)=3(4)(2)=24, v(1)=9, v'(1)=2(3)(1)=6.\"\n\n🔍 Langkah Pengerjaan:\n• P'(1) = (24*9 - 8*6) / 81 = (216 - 48) / 81 = 168/81 = 56/27.\n\n🎯 Jawaban Akhir:\n56/27."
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
      "explanation": "🔑 Kata Kunci:\n\"Urutan baku substitusi: D -> C -> A -> B.\"\n\n🎯 Jawaban Akhir:\nD -> C -> A -> B."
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
      "explanation": "🔑 Kata Kunci:\n\"Identifikasi dari dalam ke luar: u (C) -> v (A) -> y (D) -> gabung (B).\"\n\n🎯 Jawaban Akhir:\nC -> A -> D -> B."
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
      "explanation": "🔑 Kata Kunci:\n\"25 - (x^2 + 1)^2 terbesar saat x^2 + 1 paling kecil, yaitu x = 0.\"\n\n🔍 Langkah Pengerjaan:\n• Pada x = 0: 25 - 1^2 = 24 -> titik (0, 24).\n\n🎯 Jawaban Akhir:\n(0, 24)."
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
      "explanation": "🔑 Kata Kunci:\n\"L = ∫ [0..5] ((x + 3) - (x^2 - 4x + 3)) dx = ∫ [0..5] (5x - x^2) dx.\"\n\n🔍 Langkah Pengerjaan:\n• = [(5/2)x^2 - (1/3)x^3] dari 0..5 = 125/2 - 125/3 = 125/6.\n\n🎯 Jawaban Akhir:\n125/6."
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
