export const BANK_SOAL = {
  "sejarah_jaringan": [
    {
      "id": "pkk_1",
      "topic": "Generasi Komputer & Komponen Utama",
      "question": "Komponen elektronik utama yang membedakan komputer Generasi Kedua dengan Generasi Pertama adalah...",
      "code": "// Generasi Komputer",
      "options": [
        "Tabung Hampa Udara (Vacuum Tube)",
        "Transistor",
        "Integrated Circuit (IC)",
        "Microprocessor (VLSI)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Generasi 1 (1940-an): Tabung Hampa Udara (panas, besar, boros listrik).\n• Generasi 2 (1950-an): TRANSISTOR (lebih kecil, dingin, hemat energi).\n• Generasi 3 (1960-an): Integrated Circuit (IC / chip silikon).\n• Generasi 4 (1970-an - sekarang): Mikroprosesor (VLSI/ULSI).\n\n🎯 Jawaban Akhir:\nTransistor."
    },
    {
      "id": "pkk_2",
      "topic": "Model Jaringan OSI 7 Layer",
      "question": "Lapisan (layer) dalam model OSI yang bertugas menentukan rute pengiriman data antar-jaringan yang berbeda menggunakan alamat IP adalah...",
      "code": "// OSI Reference Model",
      "options": [
        "Data Link Layer",
        "Network Layer",
        "Transport Layer",
        "Application Layer"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Network Layer (Layer 3): Menangani pengalamatan logika (IP Address) dan penentuan rute (Routing).\n• Data Link Layer (Layer 2): Menangani alamat fisik (MAC Address) dan framing switch lokal.\n• Transport Layer (Layer 4): Menangani keandalan transmisi end-to-end (TCP/UDP, port).\n\n🎯 Jawaban Akhir:\nNetwork Layer."
    },
    {
      "id": "pkk_3",
      "topic": "Kriptografi & Keamanan",
      "question": "Apa perbedaan mendasar antara Kriptografi Simetris dan Asimetris?",
      "code": "// Cryptography Concept",
      "options": [
        "Kriptografi simetris memakai 1 kunci rahasia yang sama untuk enkripsi dan dekripsi, sedangkan asimetris memakai sepasang kunci (Public Key dan Private Key)",
        "Kriptografi simetris tidak bisa dipecahkan sama sekali",
        "Kriptografi asimetris hanya bisa dipakai untuk teks berbahasa Inggris",
        "Kriptografi simetris tidak membutuhkan komputer"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Simetris (Symmetric): Memakai 1 kunci bersama (Private Key). Cepat, tapi sulit mendistribusikan kunci dengan aman (contoh: AES, DES).\n• Asimetris (Asymmetric): Memakai sepasang kunci (Public Key untuk mengunci, Private Key untuk membuka). Lebih aman untuk pertukaran kunci di internet (contoh: RSA, ECC).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "pkk_4",
      "topic": "Layanan Cloud Computing",
      "question": "Model layanan cloud computing yang menyediakan infrastruktur perangkat keras virtual (seperti server virtual, CPU, RAM, dan storage) di mana pengguna bebas menginstal sistem operasi dan software sendiri disebut...",
      "code": "// Cloud Service Models: IaaS vs PaaS vs SaaS",
      "options": [
        "Software as a Service (SaaS)",
        "Platform as a Service (PaaS)",
        "Infrastructure as a Service (IaaS)",
        "Function as a Service (FaaS)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (Tiga Tingkatan Cloud):\n1. IaaS (Infrastructure as a Service): Menyewa server mentah/virtual machine (contoh: AWS EC2, Google Compute Engine).\n2. PaaS (Platform as a Service): Menyewa lingkungan siap pakai tanpa pusing kelola OS/server (contoh: Vercel, Heroku).\n3. SaaS (Software as a Service): Langsung memakai aplikasi siap pakai via web (contoh: Gmail, Google Docs).\n\n🎯 Jawaban Akhir:\nInfrastructure as a Service (IaaS)."
    }
  ]
};
export const MODULE_NAMES = {
  "sejarah_jaringan": "1. Fondasi Komputer, Jaringan & Keamanan"
};
export const DIKTAT = [
  {
    "title": "Ringkasan Pengantar Keilmuan Komputer",
    "points": [
      "Evolusi: Tabung Hampa (Gen 1) -> Transistor (Gen 2) -> IC (Gen 3) -> Mikroprosesor VLSI (Gen 4).",
      "OSI 7 Layer: Physical -> Data Link -> Network (IP) -> Transport (TCP/UDP) -> Session -> Presentation -> Application.",
      "Keamanan Informasi: Kerahasiaan (Confidentiality), Integritas (Integrity), Ketersediaan (Availability) - CIA Triad.",
      "Model Cloud: IaaS (Infrastruktur Server) -> PaaS (Platform Deployment) -> SaaS (Aplikasi Siap Pakai)."
    ]
  }
];
