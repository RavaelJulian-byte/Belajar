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
  ],
  "uas_pkk": [
    {
      "id": "uas_pkk_1",
      "topic": "05101 · Konsep Dasar & Ruang Lingkup CS (Soal 1)",
      "question": "Pengertian ilmu komputer (Computer Science) yang paling tepat mencakup ruang lingkup...",
      "options": [
        "Komputasi, algoritma, representasi informasi, dan pemecahan masalah secara sistematis",
        "Perakitan perangkat keras komputer dan instalasi jaringan kabel lokal semata",
        "Penggunaan aplikasi perkantoran untuk mengetik dokumen dan membuat presentasi",
        "Perbaikan komponen elektronik rusak seperti motherboard dan power supply"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nIlmu komputer (Computer Science) berfokus pada prinsip komputasi, perancangan algoritma, representasi informasi, serta pemecahan masalah secara sistematis.\n\n🎯 Jawaban Akhir:\nKomputasi, algoritma, representasi informasi, dan pemecahan masalah secara sistematis."
    },
    {
      "id": "uas_pkk_2",
      "topic": "05101 · Karakteristik Ilmu Komputer (Soal 2)",
      "question": "Apa yang membedakan karakteristik ilmu komputer sebagai disiplin ilmu dari bidang teknologi yang hanya berorientasi pada penggunaan atau perakitan perangkat?",
      "options": [
        "Ilmu komputer hanya mempelajari sejarah komputer tanpa praktik pemrograman",
        "Ilmu komputer menggunakan metode komputasi untuk merepresentasikan masalah dan mengembangkan solusi",
        "Ilmu komputer melarang penggunaan perangkat keras dalam proses belajarnya",
        "Bidang perakitan perangkat lebih berfokus pada teori matematika diskrit"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nKarakteristik utama ilmu komputer adalah penggunaan metode komputasi untuk merepresentasikan masalah dan mengembangkan solusi (problem solving), bukan sekadar memakai atau merakit perangkat.\n\n🎯 Jawaban Akhir:\nIlmu komputer menggunakan metode komputasi untuk merepresentasikan masalah dan mengembangkan solusi."
    },
    {
      "id": "uas_pkk_3",
      "topic": "05101 · Sejarah & Generasi Komputer (Soal 3)",
      "question": "Teknologi komponen utama yang menjadi ciri khas komputer generasi pertama (seperti ENIAC) adalah penggunaan...",
      "options": [
        "Transistor",
        "Integrated Circuit (IC)",
        "Vacuum tube (tabung hampa udara)",
        "Mikroprosesor VLSI"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nKomputer generasi pertama (1940–1956) menggunakan vacuum tube (tabung hampa udara), yang berukuran besar, cepat panas, dan boros listrik.\n\n🎯 Jawaban Akhir:\nVacuum tube (tabung hampa udara)."
    },
    {
      "id": "uas_pkk_4",
      "topic": "05101 · Komponen Sistem Komputer: CPU (Soal 4)",
      "question": "Komponen sistem komputer yang berperan utama dalam mengeksekusi instruksi program serta melakukan operasi aritmetika dan logika adalah...",
      "options": [
        "RAM (Random Access Memory)",
        "SSD (Solid State Drive)",
        "Motherboard",
        "CPU (Central Processing Unit)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nCPU (Central Processing Unit) bertugas mengeksekusi instruksi (fetch-decode-execute) dan melakukan operasi aritmetika/logika.\n\n🎯 Jawaban Akhir:\nCPU (Central Processing Unit)."
    },
    {
      "id": "uas_pkk_5",
      "topic": "05101 · Komponen Sistem Komputer: RAM (Soal 5)",
      "question": "Fungsi utama RAM (Random Access Memory) dalam sistem komputer adalah sebagai...",
      "options": [
        "Memori kerja sementara (volatile) untuk menyimpan data dan instruksi yang sedang aktif diproses CPU",
        "Penyimpanan permanen jangka panjang untuk sistem operasi dan file pengguna",
        "Papan sirkuit utama yang menghubungkan seluruh komponen eksternal",
        "Unit khusus untuk merender grafis 3D pada layar monitor"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nRAM adalah memori kerja utama yang bersifat volatile (data hilang saat listrik mati) dan menyimpan data/program yang sedang aktif dijalankan oleh CPU.\n\n🎯 Jawaban Akhir:\nMemori kerja sementara (volatile) untuk menyimpan data dan instruksi yang sedang aktif diproses CPU."
    },
    {
      "id": "uas_pkk_6",
      "topic": "05101 · Perbedaan Komponen Sistem Komputer (Soal 6)",
      "question": "Manakah pasangan komponen komputer dan fungsinya yang paling tepat?",
      "options": [
        "GPU: menyimpan file permanen; SSD: menghubungkan semua komponen",
        "SSD: penyimpanan data permanen berkecepatan tinggi; GPU: pemrosesan grafis dan komputasi paralel; Motherboard: papan sirkuit penghubung komponen",
        "Motherboard: mengeksekusi instruksi utama; RAM: menyimpan file secara permanen",
        "CPU: hanya menampilkan gambar; SSD: memori kerja volatile"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• SSD: penyimpanan non-volatile permanen.\n• GPU: pemrosesan grafis dan komputasi paralel.\n• Motherboard: papan sirkuit utama penghubung CPU, RAM, storage, dan periferal.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_7",
      "topic": "05101 · Analisis Permasalahan Booting (Soal 7)",
      "question": "Sebuah komputer menyala (kipas dan lampu indikator hidup), namun gagal masuk ke desktop dan menampilkan pesan 'Operating System Not Found' atau berhenti pada layar boot. Analisis penyebab paling logis dari gangguan proses booting tersebut adalah...",
      "options": [
        "Kerusakan atau korupsinya file sistem operasi pada media penyimpanan (SSD/HDD)",
        "Resolusi monitor terlalu tinggi untuk ditampilkan",
        "Kabel mouse tidak terpasang dengan benar",
        "Browser web belum diperbarui ke versi terbaru"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nJika hardware menyala tetapi proses booting gagal memuat OS, penyebab utamanya adalah kerusakan/korupsi sistem operasi atau boot sector pada media penyimpanan.\n\n🎯 Jawaban Akhir:\nKerusakan atau korupsinya file sistem operasi pada media penyimpanan (SSD/HDD)."
    },
    {
      "id": "uas_pkk_8",
      "topic": "05101 · Analisis Sinkronisasi Aplikasi Kasir & Server (Soal 8)",
      "question": "Sebuah toko ritel memiliki beberapa aplikasi kasir (POS) yang harus mencatat transaksi secara bersamaan ke server pusat. Jika koneksi jaringan sempat terputus lalu tersambung kembali, masalah yang paling kritis untuk dianalisis agar stok barang tetap akurat adalah...",
      "options": [
        "Warna tema antarmuka aplikasi kasir",
        "Mekanisme komunikasi dan sinkronisasi data transaksi antara aplikasi kasir dan server pusat",
        "Ukuran layar monitor kasir",
        "Jenis font yang digunakan pada struk belanja"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPada sistem terdistribusi (kasir <-> server pusat), keandalan komunikasi dan mekanisme sinkronisasi data sangat krusial agar tidak terjadi selisih stok atau duplikasi transaksi saat jaringan terganggu.\n\n🎯 Jawaban Akhir:\nMekanisme komunikasi dan sinkronisasi data transaksi antara aplikasi kasir dan server pusat."
    },
    {
      "id": "uas_pkk_9",
      "topic": "05102 · CS sebagai Disiplin Ilmu (Soal 9)",
      "question": "Sebagai sebuah disiplin ilmu, fokus kajian utama Computer Science (Ilmu Komputer) adalah...",
      "options": [
        "Prinsip komputasi, algoritma, informasi, dan metode penyelesaian masalah",
        "Pengelolaan administrasi perkantoran menggunakan spreadsheet",
        "Perancangan tata letak interior ruang server",
        "Pemasaran produk digital melalui media sosial"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nComputer Science berfokus pada prinsip komputasi, algoritma, representasi informasi, dan metode penyelesaian masalah.\n\n🎯 Jawaban Akhir:\nPrinsip komputasi, algoritma, informasi, dan metode penyelesaian masalah."
    },
    {
      "id": "uas_pkk_10",
      "topic": "05102 · Computing Body of Knowledge (Soal 10)",
      "question": "Apa yang dimaksud dengan Computing Body of Knowledge (BoK)?",
      "options": [
        "Daftar harga perangkat keras komputer standar industri",
        "Kumpulan area pengetahuan yang membentuk dasar keilmuan dan praktik komputasi",
        "Peraturan pemerintah tentang jam kerja programmer",
        "Sistem operasi khusus untuk keperluan akademik"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nBody of Knowledge (BoK) adalah kumpulan standar area pengetahuan, konsep, dan praktik yang membentuk dasar keilmuan dan praktik komputasi (misalnya CS BoK, SWEBOK, CyBOK).\n\n🎯 Jawaban Akhir:\nKumpulan area pengetahuan yang membentuk dasar keilmuan dan praktik komputasi."
    },
    {
      "id": "uas_pkk_11",
      "topic": "05102 · KKNI - Kepanjangan (Soal 11 - C1)",
      "question": "Berdasarkan Peraturan Presiden Nomor 8 Tahun 2012, kepanjangan dari KKNI adalah...",
      "options": [
        "Kerangka Kualifikasi Nasional Indonesia",
        "Komite Kompetensi Nasional Informatika",
        "Kurikulum Keilmuan Nasional Indonesia",
        "Klasifikasi Keahlian Negara Indonesia"
      ],
      "correct": 0,
      "explanation": "📌 Konsep (C1):\nKKNI adalah singkatan dari Kerangka Kualifikasi Nasional Indonesia (Perpres No. 8 Tahun 2012).\n\n🎯 Jawaban Akhir:\nKerangka Kualifikasi Nasional Indonesia."
    },
    {
      "id": "uas_pkk_12",
      "topic": "05102 · KKNI - Jumlah Jenjang (Soal 12 - C1)",
      "question": "Berdasarkan Peraturan Presiden Nomor 8 Tahun 2012, jumlah jenjang kualifikasi dalam KKNI adalah sebanyak...",
      "options": [
        "5 jenjang",
        "7 jenjang",
        "9 jenjang",
        "12 jenjang"
      ],
      "correct": 2,
      "explanation": "📌 Konsep (C1):\nKKNI terdiri dari 9 jenjang kualifikasi (Level 1 sampai Level 9), di mana lulusan Sarjana (S1) berada pada Level 6.\n\n🎯 Jawaban Akhir:\n9 jenjang."
    },
    {
      "id": "uas_pkk_13",
      "topic": "05102 · CS vs Software Engineering (Soal 13)",
      "question": "Perbedaan fokus utama antara Computer Science (CS) dan Software Engineering (SE) adalah...",
      "options": [
        "CS fokus pada prinsip komputasi dan teori, sedangkan SE fokus pada proses pengembangan perangkat lunak secara sistematis dan terukur",
        "CS hanya membahas hardware, sedangkan SE hanya membahas desain grafis",
        "CS tidak menggunakan matematika, sedangkan SE hanya menggunakan matematika murni",
        "Tidak ada perbedaan sama sekali antara CS dan SE"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nCS berfokus pada prinsip komputasi, algoritma, dan teori, sedangkan SE berfokus pada penerapan prinsip rekayasa dalam proses pengembangan perangkat lunak berskala besar secara sistematis.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_14",
      "topic": "05102 · Area Pengetahuan Computing (Soal 14)",
      "question": "Manakah kelompok berikut yang merupakan contoh area pengetahuan inti dalam Computing?",
      "options": [
        "Algoritma, struktur data, sistem operasi, jaringan komputer, dan kecerdasan buatan",
        "Akuntansi biaya, manajemen ritel, dan hukum perdata",
        "Anatomi manusia, farmakologi, dan botani",
        "Teknik sipil, arsitektur bangunan, dan geologi"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nArea pengetahuan dalam Computing meliputi algoritma, struktur data, sistem operasi, jaringan komputer, basis data, rekayasa perangkat lunak, dan kecerdasan buatan.\n\n🎯 Jawaban Akhir:\nAlgoritma, struktur data, sistem operasi, jaringan komputer, dan kecerdasan buatan."
    },
    {
      "id": "uas_pkk_15",
      "topic": "05102 · Profesi IT: Database Administrator (Soal 15)",
      "question": "Tanggung jawab utama seorang Database Administrator (DBA) dalam organisasi adalah...",
      "options": [
        "Mengelola, mengamankan, mengoptimalkan kinerja, dan melakukan backup basis data",
        "Membuat desain logo dan materi promosi media sosial perusahaan",
        "Menulis seluruh kode antarmuka frontend menggunakan CSS",
        "Melakukan wawancara rekrutmen karyawan bagian pemasaran"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nDatabase Administrator (DBA) bertanggung jawab atas pengelolaan basis data, keamanan akses, optimasi query/kinerja, serta backup & recovery data.\n\n🎯 Jawaban Akhir:\nMengelola, mengamankan, mengoptimalkan kinerja, dan melakukan backup basis data."
    },
    {
      "id": "uas_pkk_16",
      "topic": "05102 · Profesi IT: System Analyst (Soal 16)",
      "question": "Peran utama seorang System Analyst dalam proyek pengembangan sistem informasi adalah...",
      "options": [
        "Menganalisis kebutuhan pengguna dan bisnis lalu menerjemahkannya menjadi spesifikasi sistem",
        "Mengganti kabel jaringan yang putus di ruang server",
        "Menginput data transaksi harian ke dalam spreadsheet",
        "Menjual produk perangkat lunak kepada pelanggan ritel"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nSystem Analyst menjembatani kebutuhan bisnis/pengguna dengan tim pengembang dengan cara menganalisis dan menerjemahkan kebutuhan tersebut menjadi spesifikasi sistem.\n\n🎯 Jawaban Akhir:\nMenganalisis kebutuhan pengguna dan bisnis lalu menerjemahkannya menjadi spesifikasi sistem."
    },
    {
      "id": "uas_pkk_17",
      "topic": "05102 · Kompetensi Lintas Bidang E-Commerce (Soal 17)",
      "question": "Untuk merancang platform e-commerce yang scalable, aman, dan mudah dikembangkan, seorang profesional IT membutuhkan kompetensi lintas bidang berupa...",
      "options": [
        "Kombinasi arsitektur sistem/cloud, keamanan informasi, basis data, rekayasa perangkat lunak, serta pemahaman proses bisnis",
        "Hanya kemampuan mengetik cepat tanpa memahami keamanan atau arsitektur",
        "Hanya penguasaan aplikasi pengolah kata",
        "Kemampuan memperbaiki printer dan proyektor kelas"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPlatform e-commerce yang scalable dan aman menuntut kompetensi lintas bidang: arsitektur perangkat lunak, basis data, cloud/infrastruktur, keamanan siber, dan pemahaman bisnis.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_18",
      "topic": "05102 · Evaluasi Kesiapan Pemimpin Proyek Perbankan (Soal 18)",
      "question": "Seorang kandidat pemimpin proyek aplikasi perbankan memiliki kemampuan coding yang baik, tetapi belum memahami manajemen risiko, kepatuhan regulasi keamanan, dan koordinasi tim lintas divisi. Evaluasi yang tepat terhadap kesiapannya adalah...",
      "options": [
        "Sudah sepenuhnya siap karena coding adalah satu-satunya syarat pemimpin proyek",
        "Belum siap memimpin proyek perbankan karena masih membutuhkan penguatan kompetensi manajemen proyek, keamanan/regulasi, dan soft skills kepemimpinan",
        "Harus langsung diberhentikan dari bidang IT",
        "Tidak perlu memahami regulasi karena itu tugas bagian kebersihan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPemimpin proyek aplikasi kritikal seperti perbankan memerlukan kombinasi hardskill teknis, pemahaman keamanan & regulasi, serta softskill kepemimpinan dan manajemen risiko.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_19",
      "topic": "05103 · Konsep Dasar Computational Thinking (Soal 19)",
      "question": "Pengertian Computational Thinking yang paling tepat adalah...",
      "options": [
        "Proses berpikir untuk merumuskan masalah dan menyusun solusinya secara sistematis sehingga dapat dijalankan oleh manusia maupun komputer",
        "Kemampuan menghafal seluruh sintaks bahasa pemrograman Python dan Java",
        "Kebiasaan menggunakan komputer selama lebih dari 10 jam setiap hari",
        "Proses merakit komponen PC gaming dari awal"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nComputational Thinking (Jeannette Wing) adalah pendekatan pemecahan masalah secara sistematis dan algoritmik agar dapat dieksekusi oleh manusia maupun komputer.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_20",
      "topic": "05103 · 4 Komponen Computational Thinking (Soal 20)",
      "question": "Empat komponen utama dalam Computational Thinking secara lengkap adalah...",
      "options": [
        "Decomposition, Pattern Recognition, Abstraction, dan Algorithm Design",
        "Input, Process, Output, dan Storage",
        "Hardware, Software, Brainware, dan Network",
        "Planning, Coding, Testing, dan Marketing"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\n4 Pilar Computational Thinking: Decomposition, Pattern Recognition, Abstraction, dan Algorithm Design.\n\n🎯 Jawaban Akhir:\nDecomposition, Pattern Recognition, Abstraction, dan Algorithm Design."
    },
    {
      "id": "uas_pkk_21",
      "topic": "05103 · Decomposition (Soal 21)",
      "question": "Saat mengembangkan aplikasi perpustakaan yang kompleks, tim membagi sistem menjadi modul-modul kecil seperti manajemen anggota, katalog buku, peminjaman, dan pengembalian. Penerapan ini merupakan contoh dari...",
      "options": [
        "Decomposition",
        "Abstraction",
        "Pattern Recognition",
        "System Archetype"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nDecomposition adalah memecah masalah besar dan kompleks menjadi bagian-bagian kecil yang lebih mudah dikelola.\n\n🎯 Jawaban Akhir:\nDecomposition."
    },
    {
      "id": "uas_pkk_22",
      "topic": "05103 · Pattern Recognition (Soal 22)",
      "question": "Seorang developer menyadari bahwa fitur login dan validasi input pada aplikasi perpustakaan memiliki alur yang sama dengan aplikasi akademik yang pernah dibuatnya, sehingga ia menggunakan kembali pola tersebut. Ini adalah contoh dari...",
      "options": [
        "Decomposition",
        "Pattern Recognition",
        "Algorithm Design",
        "Critical Thinking"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPattern Recognition adalah mengidentifikasi kesamaan atau pola proses pada beberapa permasalahan agar solusinya dapat digunakan kembali.\n\n🎯 Jawaban Akhir:\nPattern Recognition."
    },
    {
      "id": "uas_pkk_23",
      "topic": "05103 · Abstraction (Soal 23)",
      "question": "Dalam memodelkan sistem peminjaman buku, pengembang hanya mengambil data NIM, judul buku, dan tanggal kembali, sambil mengabaikan warna sampul buku atau hobi peminjam. Langkah ini disebut...",
      "options": [
        "Abstraction",
        "Decomposition",
        "Algorithm Design",
        "Feedback Loop"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nAbstraction adalah memilih informasi/karakteristik yang relevan dan mengabaikan detail yang tidak diperlukan dalam pemodelan masalah.\n\n🎯 Jawaban Akhir:\nAbstraction."
    },
    {
      "id": "uas_pkk_24",
      "topic": "05103 · Algorithm Design (Soal 24)",
      "question": "Langkah menyusun urutan instruksi logis mulai dari membaca input nilai mahasiswa, membandingkan apakah nilai >= 60, menentukan status 'Lulus' atau 'Tidak Lulus', hingga menampilkan output merupakan penerapan...",
      "options": [
        "Pattern Recognition",
        "Abstraction",
        "Algorithm Design",
        "Decomposition"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nAlgorithm Design adalah menyusun urutan langkah logis (input → kondisi/proses → output) untuk menyelesaikan masalah.\n\n🎯 Jawaban Akhir:\nAlgorithm Design."
    },
    {
      "id": "uas_pkk_25",
      "topic": "05103 · System Thinking (Soal 25)",
      "question": "Inti dari pendekatan System Thinking adalah memahami suatu permasalahan sebagai...",
      "options": [
        "Kumpulan elemen yang saling berinteraksi dan bekerja sama menuju tujuan tertentu dalam satu kesatuan",
        "Masalah terpisah yang hanya disebabkan oleh kesalahan satu individu",
        "Daftar langkah kode program yang harus dieksekusi berurutan",
        "Proses menghafal fakta tanpa melihat hubungan sebab-akibat"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nSystem Thinking melihat sistem sebagai elemen-elemen yang saling berinteraksi dan bekerja menuju tujuan tertentu, bukan bagian yang terisolasi.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_26",
      "topic": "05103 · Analisis Hubungan Antarkomponen Sistem (Soal 26)",
      "question": "Dalam sistem pembelajaran daring, penurunan motivasi mahasiswa ternyata tidak hanya dipicu oleh satu hal, melainkan keterkaitan antara kualitas materi, minimnya interaksi dosen, beban tugas yang menumpuk, dan desain pembelajaran. Analisis ini mencerminkan...",
      "options": [
        "Analisis hubungan antarkomponen dalam System Thinking",
        "Abstraction dalam pemrograman",
        "Pengujian unit pada perangkat lunak",
        "Pemilihan perangkat keras komputer"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nMenganalisis keterkaitan kualitas materi, interaksi dosen, beban tugas, motivasi, dan desain pembelajaran merupakan analisis hubungan antarkomponen dalam System Thinking.\n\n🎯 Jawaban Akhir:\nAnalisis hubungan antarkomponen dalam System Thinking."
    },
    {
      "id": "uas_pkk_27",
      "topic": "05103 · Feedback Loop Sebab-Akibat (Soal 27)",
      "question": "Pada aplikasi transportasi online, tingginya permintaan tanpa diimbangi kapasitas driver membuat waktu tunggu lama, sehingga kepuasan pengguna turun dan pengguna berpindah ke aplikasi lain. Hubungan berantai ini menggambarkan...",
      "options": [
        "Feedback loop dan hubungan sebab-akibat dalam sistem",
        "Proses kompilasi kode sumber",
        "Enkripsi data menggunakan kunci publik",
        "Normalisasi tabel basis data"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nHubungan permintaan → kapasitas layanan → waktu tunggu → kepuasan → perpindahan pengguna adalah contoh nyata feedback loop sebab-akibat dalam System Thinking.\n\n🎯 Jawaban Akhir:\nFeedback loop dan hubungan sebab-akibat dalam sistem."
    },
    {
      "id": "uas_pkk_28",
      "topic": "05103 · Critical Thinking & Akar Masalah (Soal 28)",
      "question": "Sebuah kampus langsung menerapkan denda uang bagi mahasiswa yang terlambat tanpa menyelidiki apakah keterlambatan disebabkan oleh jadwal bus kampus atau kemacetan gerbang. Kelemahan solusi tersebut dari sudut pandang Critical Thinking adalah...",
      "options": [
        "Solusi dirancang sebelum akar penyebab masalah dianalisis secara objektif",
        "Denda yang diberikan terlalu kecil",
        "Tidak menggunakan aplikasi mobile untuk mencatat denda",
        "Mahasiswa seharusnya tidak perlu datang ke kampus"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nCritical Thinking menuntut analisis akar masalah dan bukti sebelum merancang solusi, agar solusi tidak sekadar reaktif dan meleset dari penyebab sebenarnya.\n\n🎯 Jawaban Akhir:\nSolusi dirancang sebelum akar penyebab masalah dianalisis secara objektif."
    },
    {
      "id": "uas_pkk_29",
      "topic": "05103 · Evaluasi & Pemilihan Alternatif Solusi (Soal 29)",
      "question": "Dalam memilih alternatif sistem informasi baru untuk organisasi, kriteria evaluasi yang paling komprehensif adalah membandingkan...",
      "options": [
        "Manfaat, biaya total (TCO), risiko, kesesuaian kebutuhan organisasi, dan keberlanjutan jangka panjang",
        "Hanya warna antarmuka dan popularitas di media sosial",
        "Hanya harga termurah tanpa melihat risiko keamanan dan kebutuhan",
        "Pendapat satu orang tanpa data pendukung"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nEvaluasi alternatif solusi yang baik mempertimbangkan manfaat, biaya total, risiko, kebutuhan organisasi, dan keberlanjutan.\n\n🎯 Jawaban Akhir:\nManfaat, biaya total (TCO), risiko, kesesuaian kebutuhan organisasi, dan keberlanjutan jangka panjang."
    },
    {
      "id": "uas_pkk_30",
      "topic": "05201 · Artificial Intelligence (Soal 30)",
      "question": "Artificial Intelligence (AI) berkaitan erat dengan kemampuan mesin untuk melakukan tugas-tugas yang biasanya membutuhkan kecerdasan manusia, seperti...",
      "options": [
        "Pengenalan pola, pemahaman bahasa, dan pengambilan keputusan",
        "Hanya menyimpan file teks statis di dalam flashdisk",
        "Mengalirkan arus listrik ke monitor",
        "Mencetak dokumen kertas secara manual"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nAI memungkinkan mesin melakukan tugas kognitif seperti pengenalan pola, pemahaman bahasa (NLP), dan pengambilan keputusan.\n\n🎯 Jawaban Akhir:\nPengenalan pola, pemahaman bahasa, dan pengambilan keputusan."
    },
    {
      "id": "uas_pkk_31",
      "topic": "05201 · Internet of Things / IoT (Soal 31)",
      "question": "Konsep utama dari Internet of Things (IoT) adalah...",
      "options": [
        "Perangkat fisik yang dilengkapi sensor/aktuator dan terhubung ke jaringan untuk mengumpulkan serta bertukar data",
        "Situs web berita yang hanya bisa dibaca secara satu arah",
        "Komputer mainframe yang tidak terhubung ke internet",
        "Aplikasi pengedit foto offline di desktop"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nIoT adalah jaringan perangkat fisik yang terhubung untuk mengumpulkan, memproses, dan bertukar data melalui jaringan.\n\n🎯 Jawaban Akhir:\nPerangkat fisik yang dilengkapi sensor/aktuator dan terhubung ke jaringan untuk mengumpulkan serta bertukar data."
    },
    {
      "id": "uas_pkk_32",
      "topic": "05201 · Cloud Computing (Soal 32)",
      "question": "Manfaat utama dari penggunaan Cloud Computing bagi organisasi adalah...",
      "options": [
        "Penyediaan sumber daya komputasi yang fleksibel, skalabel, dan dapat disesuaikan dengan kebutuhan penggunaan",
        "Mengharuskan perusahaan membeli dan merawat semua server fisik sendiri di setiap cabang",
        "Menghilangkan kebutuhan akan koneksi internet sama sekali",
        "Membatasi kapasitas penyimpanan agar tidak bisa bertambah"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nCloud Computing menyediakan sumber daya komputasi (server, storage, database, software) secara on-demand, fleksibel, dan elastis sesuai kebutuhan.\n\n🎯 Jawaban Akhir:\nPenyediaan sumber daya komputasi yang fleksibel, skalabel, dan dapat disesuaikan dengan kebutuhan penggunaan."
    },
    {
      "id": "uas_pkk_33",
      "topic": "05201 · Big Data 3V (Soal 33)",
      "question": "Dalam karakteristik 3V pada Big Data, makna dari Volume, Variety, dan Velocity secara berurutan adalah...",
      "options": [
        "Ukuran data yang sangat besar, keberagaman format/jenis data, dan kecepatan aliran/pemrosesan data",
        "Harga data, warna data, dan lokasi penyimpanan data",
        "Jumlah pengguna, jumlah server, dan jumlah kabel",
        "Keamanan data, enkripsi data, dan penghapusan data"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\n3V Big Data:\n• Volume: ukuran/jumlah data sangat besar.\n• Variety: beragam jenis data (terstruktur, semi-terstruktur, tidak terstruktur).\n• Velocity: kecepatan data dihasilkan dan diproses.\n\n🎯 Jawaban Akhir:\nUkuran data yang sangat besar, keberagaman format/jenis data, dan kecepatan aliran/pemrosesan data."
    },
    {
      "id": "uas_pkk_34",
      "topic": "05201 · Blockchain & Distributed Ledger (Soal 34)",
      "question": "Konsep dasar Blockchain sebagai Distributed Ledger adalah...",
      "options": [
        "Pencatatan transaksi secara terdistribusi pada sejumlah node dalam jaringan sehingga transparan dan sulit dimanipulasi sepihak",
        "Penyimpanan seluruh data transaksi pada satu server tunggal milik admin pusat",
        "Penghapusan otomatis riwayat transaksi setiap 24 jam",
        "Pengiriman file melalui Bluetooth antar dua ponsel"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nBlockchain mencatat transaksi secara terdistribusi di banyak node dalam jaringan (distributed ledger) dengan sifat transparan dan immutable.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_35",
      "topic": "05201 · Cybersecurity: CIA Triad (Soal 35)",
      "question": "Tujuan utama Cybersecurity dalam melindungi sistem dan informasi dikenal dengan prinsip CIA Triad, yaitu...",
      "options": [
        "Confidentiality (kerahasiaan), Integrity (integritas), dan Availability (ketersediaan)",
        "Creativity, Innovation, dan Accuracy",
        "Connectivity, Internet, dan Automation",
        "Coding, Interface, dan Algorithm"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nTiga pilar utama Cybersecurity (CIA Triad): Confidentiality (kerahasiaan), Integrity (keutuhan/integritas data), dan Availability (ketersediaan layanan).\n\n🎯 Jawaban Akhir:\nConfidentiality (kerahasiaan), Integrity (integritas), dan Availability (ketersediaan)."
    },
    {
      "id": "uas_pkk_36",
      "topic": "05201 · Integrasi IoT, Cloud/Edge & AI (Soal 36)",
      "question": "Sebuah rumah sakit ingin memantau detak jantung pasien secara real-time dan memberikan peringatan dini otomatis jika terjadi kondisi darurat. Integrasi teknologi yang paling tepat adalah...",
      "options": [
        "Sensor IoT untuk mengambil data pasien, Cloud/Edge Computing untuk pemrosesan cepat, dan AI untuk deteksi anomali",
        "Hanya menggunakan buku catatan kertas dan kalkulator saku",
        "Menggunakan Blockchain tanpa sensor medis sama sekali",
        "Membuat poster cetak di dinding rumah sakit"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPemantauan pasien real-time memadukan IoT (pengumpulan data sensor), Edge/Cloud Computing (komputasi cepat & penyimpanan), dan AI (analisis pola & peringatan dini).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_37",
      "topic": "05201 · Etika & Evaluasi Penerapan AI (Soal 37)",
      "question": "Sebuah perusahaan menggunakan AI untuk menyeleksi pelamar kerja, namun sistem tersebut cenderung mendiskriminasi kelompok tertentu karena data historis yang tidak seimbang. Langkah etis dan teknis yang wajib dilakukan adalah...",
      "options": [
        "Melakukan evaluasi data dan model, pengujian bias secara berkala, serta menjaga pengawasan manusia (human-in-the-loop)",
        "Membiarkan sistem berjalan tanpa evaluasi karena dianggap selalu objektif",
        "Menyembunyikan cara kerja sistem dari seluruh pihak tanpa audit",
        "Menghapus seluruh data pelamar yang valid"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nRisiko bias pada AI harus dimitigasi dengan evaluasi kualitas data & model, pengujian bias (fairness testing), serta pengawasan manusia.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_38",
      "topic": "05202 · Digital Literacy (Soal 38)",
      "question": "Pengertian Digital Literacy (Literasi Digital) yang paling tepat adalah kemampuan untuk...",
      "options": [
        "Mengakses, mengevaluasi, membuat, dan mengomunikasikan informasi secara efektif dan etis melalui teknologi digital",
        "Hanya bermain media sosial dan menonton video hiburan",
        "Membeli perangkat elektronik terbaru setiap tahun",
        "Menulis kode assembly tanpa menggunakan sistem operasi"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nDigital Literacy mencakup kemampuan mengakses, mengevaluasi, membuat, dan mengomunikasikan informasi melalui teknologi digital secara bertanggung jawab.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_39",
      "topic": "05202 · Information Literacy (Soal 39)",
      "question": "Information Literacy berfokus pada kemampuan seseorang dalam...",
      "options": [
        "Mengidentifikasi kebutuhan informasi, mencari, mengevaluasi kredibilitas sumber, dan menggunakan informasi secara tepat",
        "Menyebarkan berita viral secepat mungkin tanpa memeriksa kebenarannya",
        "Merakit kabel jaringan UTP",
        "Menginstal ulang sistem operasi"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nInformation Literacy adalah kemampuan mengenali kebutuhan informasi, menemukan, mengevaluasi keakuratan/kredibilitas, dan memanfaatkannya secara tepat.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_40",
      "topic": "05202 · Digital Citizenship (Soal 40)",
      "question": "Konsep Digital Citizenship menekankan pada...",
      "options": [
        "Perilaku, etika, hak, dan tanggung jawab individu saat berinteraksi di lingkungan digital",
        "Kepemilikan paspor fisik untuk bepergian ke luar negeri",
        "Kecepatan koneksi internet rumah tangga",
        "Kemampuan membuat game 3D"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nDigital Citizenship mengatur norma perilaku, etika, hak, dan tanggung jawab warga digital dalam berinteraksi di ruang siber.\n\n🎯 Jawaban Akhir:\nPerilaku, etika, hak, dan tanggung jawab individu saat berinteraksi di lingkungan digital."
    },
    {
      "id": "uas_pkk_41",
      "topic": "05202 · Phishing & Verifikasi Resmi (Soal 41)",
      "question": "Anda menerima email yang mengatasnamakan bank dengan tautan mendesak untuk memasukkan username, password, dan PIN karena akun akan diblokir. Tindakan yang paling aman adalah...",
      "options": [
        "Mengabaikan tautan di email tersebut dan melakukan verifikasi langsung melalui kanal resmi bank (aplikasi/website resmi atau call center resmi)",
        "Segera mengklik tautan dan mengisi seluruh data agar akun tidak diblokir",
        "Membalas email tersebut dengan mengirimkan foto KTP",
        "Meneruskan tautan tersebut ke grup keluarga"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nEmail mendesak yang meminta kredensial adalah ciri khas phishing. Selalu verifikasi melalui kanal resmi, jangan pernah mengklik tautan mencurigakan.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_42",
      "topic": "05202 · Social Engineering: Konsep (Soal 42 - C2)",
      "question": "Dalam keamanan informasi, apa yang dimaksud dengan Social Engineering?",
      "options": [
        "Teknik manipulasi psikologis untuk mendorong seseorang mengungkapkan informasi rahasia atau melakukan tindakan tertentu yang membahayakan keamanan",
        "Proses perancangan jaringan sosial seperti Instagram dan TikTok",
        "Teknik merusak server menggunakan serangan banjir trafik (DDoS)",
        "Metode pemrograman berorientasi objek pada bahasa Java"
      ],
      "correct": 0,
      "explanation": "📌 Konsep (C2):\nSocial Engineering adalah manipulasi psikologis terhadap manusia (bukan celah teknis sistem) agar korban membocorkan informasi rahasia atau melakukan tindakan tertentu.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_43",
      "topic": "05202 · Social Engineering: Pretexting (Soal 43 - C2)",
      "question": "Seorang penipu menelepon korban dengan mengaku sebagai petugas bank yang sedang memverifikasi transaksi mencurigakan, lalu meminta korban menyebutkan kode OTP. Teknik menggunakan identitas dan skenario palsu ini disebut...",
      "options": [
        "Pretexting",
        "Brute Force",
        "SQL Injection",
        "Defacement"
      ],
      "correct": 0,
      "explanation": "📌 Konsep (C2):\nPretexting adalah teknik Social Engineering yang menciptakan skenario atau identitas palsu (misalnya mengaku sebagai petugas bank/IT) untuk membangun kepercayaan dan memancing informasi sensitif seperti OTP.\n\n🎯 Jawaban Akhir:\nPretexting."
    },
    {
      "id": "uas_pkk_44",
      "topic": "05202 · Data Minimization & Privasi Digital (Soal 44)",
      "question": "Prinsip Data Minimization dalam perlindungan privasi digital berarti...",
      "options": [
        "Hanya mengumpulkan dan memproses data pribadi yang benar-benar relevan dan diperlukan sesuai tujuan pengolahan informasi",
        "Mengumpulkan sebanyak mungkin data pengguna meskipun tidak ada hubungannya dengan layanan",
        "Menghapus seluruh database pengguna setiap minggu",
        "Menyimpan password pengguna dalam bentuk teks biasa (plaintext)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nData Minimization adalah prinsip privasi yang membatasi pengumpulan data hanya pada informasi yang relevan, proporsional, dan diperlukan sesuai tujuan.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_45",
      "topic": "05202 · Analisis Kasus Social Engineering (Soal 45)",
      "question": "Seorang mahasiswa menerima pesan WhatsApp dengan foto profil logo kampus dari seseorang yang mengaku staf akademik. Pengirim mendesak agar mahasiswa segera mengirimkan kode OTP akun akademik dalam waktu 5 menit atau KRS-nya akan dibatalkan. Teknik manipulasi yang digunakan pelaku dalam kasus ini adalah...",
      "options": [
        "Penyamaran otoritas (staf akademik & logo institusi), penciptaan urgensi/tekanan waktu, dan permintaan kredensial sensitif (OTP)",
        "Serangan ransomware yang mengenkripsi harddisk",
        "Kesalahan sinkronisasi server database kampus",
        "Penerapan prinsip Data Minimization"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPelaku menggabungkan penyamaran identitas (otoritas staf akademik + logo), tekanan psikologis berupa urgensi waktu (5 menit), dan target eksekusi berupa permintaan kode OTP.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_46",
      "topic": "05203 · Future Job Profile (Soal 46)",
      "question": "Yang dimaksud dengan Future Job Profile dalam perencanaan karier bidang komputasi adalah...",
      "options": [
        "Gambaran profil pekerjaan masa depan beserta tanggung jawab dan kompetensi yang diperkirakan akan dibutuhkan industri",
        "Daftar pekerjaan yang sudah punah pada abad ke-19",
        "Surat lamaran kerja yang dibuat tanpa mencantumkan keahlian",
        "Jadwal piket mahasiswa di laboratorium komputer"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nFuture Job Profile menggambarkan profesi masa depan, peran/tanggung jawab, serta kombinasi kompetensi teknis dan non-teknis yang dibutuhkan.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_47",
      "topic": "05203 · Hard Skills vs Soft Skills (Soal 47)",
      "question": "Perbedaan mendasar antara Hard Skills dan Soft Skills bagi seorang profesional IT adalah...",
      "options": [
        "Hard skills adalah kompetensi teknis spesifik (mis. pemrograman, basis data), sedangkan soft skills adalah kompetensi perilaku, komunikasi, dan interaksi profesional",
        "Hard skills hanya dimiliki manajer, sedangkan soft skills hanya dimiliki programmer",
        "Hard skills tidak bisa dipelajari, sedangkan soft skills harus dihafal dari buku",
        "Tidak ada perbedaan antara keduanya"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nHard skills berkaitan dengan keahlian teknis yang terukur, sedangkan soft skills berkaitan dengan kemampuan interpersonal, komunikasi, kerja tim, dan etika profesional.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_48",
      "topic": "05203 · Career Planning: Data Scientist (Soal 48)",
      "question": "Jika seorang mahasiswa menargetkan karier sebagai Data Scientist, rencana pengembangan kompetensi yang paling tepat adalah...",
      "options": [
        "Memperkuat dasar statistika, pemrograman Python/R, machine learning, serta membangun proyek analisis data nyata",
        "Hanya mempelajari cara merakit kabel LAN dan crimping RJ45",
        "Fokus pada desain poster dan animasi 2D saja",
        "Menghindari pelajaran matematika dan statistika"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nJalur menuju Data Scientist membutuhkan penguatan statistika, pemrograman, machine learning, dan portofolio proyek analisis data.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_49",
      "topic": "05203 · Roadmap Cybersecurity Analyst (Soal 49)",
      "question": "Prioritas roadmap belajar yang paling tepat untuk mempersiapkan karier sebagai Cybersecurity Analyst adalah...",
      "options": [
        "Menguasai jaringan komputer dan sistem operasi, mengikuti pelatihan keamanan, praktik di laboratorium legal (CTF/sandbox), dan mengambil sertifikasi dasar",
        "Langsung melakukan peretasan ilegal terhadap situs web publik tanpa izin",
        "Hanya mempelajari desain UI/UX tanpa memahami jaringan atau sistem operasi",
        "Menghindari praktik laboratorium dan hanya membaca berita"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nRoadmap Cybersecurity Analyst dimulai dari fondasi jaringan & OS, pelatihan keamanan, praktik di lingkungan lab legal, hingga sertifikasi profesional dasar.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_50",
      "topic": "05203 · Perencanaan Karier Software Engineer (Soal 50)",
      "question": "Langkah perencanaan karier yang paling efektif untuk menjadi Software Engineer yang kompetitif adalah...",
      "options": [
        "Menguasai algoritma & pemrograman, prinsip software engineering, membangun proyek nyata, berkolaborasi (Git), menyusun portofolio, dan menerapkan lifelong learning",
        "Hanya menonton video tutorial tanpa pernah menulis kode atau membuat proyek",
        "Mengandalkan nilai ujian teori saja tanpa portofolio karya",
        "Berhenti belajar teknologi baru setelah lulus kuliah"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nSoftware Engineer yang kompetitif memadukan fondasi algoritma & RPL, pengalaman proyek nyata, kolaborasi tim, portofolio terstruktur, dan pembelajaran sepanjang hayat (lifelong learning).\n\n🎯 Jawaban Akhir:\nOpsi A."
    }
  ]
};
export const MODULE_NAMES = {
  "sejarah_jaringan": "1. Fondasi Komputer, Jaringan & Keamanan",
  "uas_pkk": "🎓 Prediksi UAS PKK (50 Soal - Sesuai Kisi-Kisi)"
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
  },
  {
    "title": "Modul 1–3: Etika Akademik, Evolusi Komputasi & BoK",
    "points": [
      "Presensi minimal 80% (maks. absen 2x untuk 2–3 SKS); kurang dari 80% otomatis nilai E.",
      "Prinsip PFR (1 SKS = 170 menit/minggu): 60m Preview, 50m Focus di kelas, 60m Review.",
      "KKNI Level 6 untuk Sarjana (S1): menguasai teori mendalam, merancang solusi, memimpin proyek.",
      "Disiplin Ilmu (filosofis/epistemologi) vs BoK (standar praktik operasional seperti SWEBOK, CS BoK, CyBOK)."
    ]
  },
  {
    "title": "Modul 4–6: Softskill, Thinking Systems & Literasi GenAI",
    "points": [
      "4 Pola Pikir: Analytical (data/logika), Systems (keterhubungan sistem & Iceberg Model), Critical (uji CRAAP & bias kognitif), Computational (Decomposition, Pattern, Abstraction, Algorithm).",
      "GenAI memprediksi token paling mungkin sehingga rawan Hallucination; gunakan prompt TASK & verifikasi SIFT.",
      "Etika GenAI (Kemendikbudristek 2024): AI Assistance (tutor, brainstorming, disclosure) vs AI Dependency (plagiat/joki)."
    ]
  },
  {
    "title": "Modul 7–9: Regulasi Siber 2026, Emerging Tech & Lifelong Learning",
    "points": [
      "UU No. 1/2024 (UU ITE) & Putusan MK 2025: Ps. 27A hanya untuk individu; Ps. 35 jo 51(1) manipulasi data/deepfake (maks 12 th).",
      "UU PDP (UU 27/2022): Data Umum vs Spesifik (biometrik, kesehatan, keuangan); wajib lapor kebocoran maks 3×24 jam.",
      "Emerging Tech: RAG, Digital Twin, Blockchain (immutable), Quantum (Superposition, Entanglement, Interference).",
      "Lifelong Learning: Learn → Practice → Build → Document → Showcase; Certificate (kursus) vs Certification (ujian standar industri)."
    ]
  }
];
