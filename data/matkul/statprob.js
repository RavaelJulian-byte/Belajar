export const BANK_SOAL = {
  "ukuran_pemusatan": [
    {
      "id": "sp_mock_1",
      "topic": "Ukuran Pemusatan Data",
      "question": "Nilai kuis tujuh mahasiswa tercatat sebagai berikut. Tentukan modus dan median dari data tersebut.",
      "dataPills": ["6", "9", "4", "7", "12", "6", "10"],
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
      "dataPills": ["4", "7", "7", "8", "9", "10", "11"],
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
  ]
};

export const MODULE_NAMES = {
  "ukuran_pemusatan": "Ukuran Pemusatan Data",
  "penyajian_data": "Penyajian Data",
  "penyebaran_data": "Ukuran Penyebaran Data",
  "peluang_dasar": "Peluang Dasar",
  "distribusi_peluang": "Distribusi Peluang",
  "pengantar_statistika": "Pengantar Statistika"
};

export const DIKTAT = [
  {
    "title": "Ukuran Pemusatan Data",
    "poinTeori": [
      { term: "Mean", desc: "Rata-rata hitung: jumlah seluruh nilai dibagi banyaknya data. Satu nilai ekstrem menggeser mean." },
      { term: "Median", desc: "Nilai tengah setelah data diurutkan. Nilai ekstrem tidak banyak memengaruhinya." },
      { term: "Modus", desc: "Nilai dengan frekuensi tertinggi. Satu data bisa punya lebih dari satu modus, atau tidak punya sama sekali." }
    ],
    "formatMemori": [
      { formula: "Mean = Merata", note: "Semua nilai dibagi rata." },
      { formula: "Median = Menengah", note: "Urutkan, ambil yang di tengah." },
      { formula: "Modus = Muncul", note: "Yang paling sering muncul." }
    ],
    "rumus": [
      { label: "Mean", formula: "x̄ = (x₁ + x₂ + … + xₙ) / n" },
      { label: "Median, n ganjil", formula: "Me = x₍ₙ₊₁₎⸝₂" },
      { label: "Median, n genap", formula: "Me = (x₍ₙ⸝₂₎ + x₍ₙ⸝₂₊₁₎) / 2" }
    ],
    "points": [
      "Mean: Rata-rata hitung data, sensitif terhadap outlier.",
      "Median: Nilai posisi tengah setelah data diurutkan, tahan terhadap outlier.",
      "Modus: Nilai dengan kemunculan paling banyak (bisa unimodal, bimodal, multimodal)."
    ]
  }
];
