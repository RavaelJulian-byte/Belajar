export const BANK_SOAL = {
  "sdlc_uml": [
    {
      "id": "rpl_1",
      "topic": "Model Proses SDLC (Waterfall vs Agile)",
      "question": "Model pengembangan perangkat lunak manakah yang PALING COCOK digunakan ketika kebutuhan sistem (requirements) sudah sangat jelas, pasti, dan kecil kemungkinannya untuk berubah di tengah jalan?",
      "code": "// SDLC Process Models",
      "options": [
        "Agile Scrum",
        "Waterfall Model (Air Terjun)",
        "Extreme Programming (XP)",
        "Spiral Model"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Waterfall: Alur sekuensial linier yang kaku (Analisis -> Desain -> Koding -> Testing -> Rilis). Sangat cocok jika kebutuhan sudah 100% matang dan tidak berubah.\n• Agile/Scrum: Pendekatan iteratif bertahap (sprint). Sangat cocok jika kebutuhan dinamis dan sering berubah sesuai feedback pengguna.\n\n🎯 Jawaban Akhir:\nWaterfall Model (Air Terjun)."
    },
    {
      "id": "rpl_2",
      "topic": "UML Use Case Diagram (Include vs Extend)",
      "question": "Dalam Use Case Diagram, relasi <<include>> antara Use Case A dan Use Case B menandakan bahwa...",
      "code": "// UML Use Case Relationship",
      "options": [
        "Use Case B bersifat opsional dan hanya dijalankan dalam kondisi tertentu",
        "Use Case B merupakan bagian mutlak yang WAJIB selalu dieksekusi setiap kali Use Case A dijalankan",
        "Use Case B mewarisi atribut dari Use Case A",
        "Use Case B dijalankan oleh aktor yang berbeda"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• <<include>> : Kebutuhan MUTLAK / WAJIB (contoh: Use Case 'Transfer Uang' <<include>> 'Verifikasi PIN').\n• <<extend>> : Kebutuhan OPSIONAL / TAMBAHAN yang hanya jalan jika kondisi khusus terpenuhi (contoh: Use Case 'Pesan Makanan' <<extend>> 'Pakai Voucher Diskon').\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "rpl_3",
      "topic": "Kebutuhan Fungsional vs Non-Fungsional",
      "question": "Manakah di antara pernyataan berikut yang tergolong ke dalam Kebutuhan Non-Fungsional (Non-Functional Requirement)?",
      "code": "// Requirements Engineering (SRS)",
      "options": [
        "Sistem harus memungkinkan pengguna untuk login menggunakan akun Google",
        "Sistem harus mampu merespons pencarian data dalam waktu kurang dari 2 detik saat diakses oleh 10.000 pengguna secara bersamaan",
        "Sistem dapat mencetak struk transaksi dalam format PDF",
        "Sistem menyediakan tombol untuk mengubah kata sandi"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Fungsional: Menjelaskan APA yang bisa dilakukan sistem (fitur: login, cetak PDF, ubah password).\n• Non-Fungsional: Menjelaskan BAGAIMANA sistem beroperasi (kualitas: kecepatan respons, keamanan, keandalan, skalabilitas).\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "rpl_4",
      "topic": "Prinsip Desain (Cohesion vs Coupling)",
      "question": "Dalam arsitektur perangkat lunak yang berkualitas tinggi (Good Software Design), bagaimanakah karakteristik Cohesion dan Coupling yang ideal?",
      "code": "// Software Design Quality",
      "options": [
        "High Coupling dan Low Cohesion",
        "High Cohesion dan Low Coupling",
        "Low Coupling dan Low Cohesion",
        "High Coupling dan High Cohesion"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMantra utama arsitektur software: 'High Cohesion, Low Coupling!'\n• High Cohesion: Sebuah modul/kelas fokus mengerjakan satu tugas spesifik dengan tuntas (tidak serakah).\n• Low Coupling: Ketergantungan antar-modul dibuat seminimal mungkin, sehingga jika modul A diubah, modul B tidak ikut rusak/ambruk.\n\n🎯 Jawaban Akhir:\nHigh Cohesion dan Low Coupling."
    },
    {
      "id": "rpl_5",
      "topic": "Pengujian Perangkat Lunak (Black Box vs White Box)",
      "question": "Metode pengujian perangkat lunak yang berfokus pada spesifikasi input dan output TANPA memeriksa struktur kode internal di dalamnya disebut...",
      "code": "// Software Testing Methods",
      "options": [
        "White Box Testing",
        "Black Box Testing",
        "Mutation Testing",
        "Code Coverage Testing"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Black Box Testing: Menguji seperti pengguna awam yang melihat kotak hitam: beri input, amati output, tanpa peduli kodingan di dalamnya (teknik: Boundary Value Analysis, Equivalence Partitioning).\n• White Box Testing: Menguji struktur kode internal, cabang if-else, dan loop algoritma (teknik: Statement/Branch Coverage).\n\n🎯 Jawaban Akhir:\nBlack Box Testing."
    }
  ]
};
export const MODULE_NAMES = {
  "sdlc_uml": "1. SDLC, Analisis Kebutuhan, UML & Pengujian"
};
export const DIKTAT = [
  {
    "title": "Ringkasan Rekayasa Perangkat Lunak",
    "points": [
      "SDLC: Tahapan Waterfall (terencana) vs Agile/Scrum (iteratif cepat dalam Sprint 1-4 minggu).",
      "UML: Use Case (perilaku pengguna), Activity Diagram (alur kerja), Class Diagram (struktur entitas & relasi).",
      "Prinsip Desain: High Cohesion (fokus satu tanggung jawab) dan Low Coupling (kemandirian modul).",
      "Testing: Black Box (uji fungsionalitas input/output) vs White Box (uji alur logika kode internal)."
    ]
  }
];
