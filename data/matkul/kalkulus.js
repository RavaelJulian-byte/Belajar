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
  ]
};
export const MODULE_NAMES = {
  "limit_turunan": "1. Limit & Turunan (Kalkulus Diferensial)",
  "integral": "2. Integral & Aplikasi (Kalkulus Integral)"
};
export const DIKTAT = [
  {
    "title": "Ringkasan Rumus Penting Kalkulus",
    "points": [
      "Limit 0/0: Selesaikan dengan faktorisasi, perkalian sekawan akar, atau aturan L'Hopital.",
      "Turunan Aljabar: d/dx(x^n) = n * x^(n-1). Aturan rantai: d/dx(f(g(x))) = f'(g(x)) * g'(x).",
      "Aturan Perkalian & Pembagian: (uv)' = u'v + uv', dan (u/v)' = (u'v - uv') / v^2.",
      "Integral Dasar: ∫ x^n dx = (1/(n+1)) * x^(n+1) + C (untuk n != -1). Integral Tentu: [F(b) - F(a)]."
    ]
  }
];
