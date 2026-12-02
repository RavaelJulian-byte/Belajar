export const BANK_SOAL = {
  "uas_pkk": [
    {
      "id": "uas_pkk_1",
      "topic": "05101 · Konsep Dasar & Ruang Lingkup CS (Soal 1)",
      "question": "Pengertian ilmu komputer (Computer Science) yang paling tepat mencakup ruang lingkup...",
      "options": [
        "Perancangan arsitektur perangkat keras digital, sistem tertanam (embedded), dan rangkaian logika VLSI",
        "Integrasi proses bisnis organisasi dengan sistem ERP dan manajemen basis data relasional",
        "Komputasi, perancangan algoritma, representasi informasi, dan pemecahan masalah secara sistematis",
        "Administrasi infrastruktur jaringan, manajemen layanan TI, dan tata kelola sistem informasi perusahaan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nIlmu komputer (CS) berfokus pada komputasi, algoritma, representasi informasi, dan pemecahan masalah secara sistematis (berbeda dengan IT/infrastruktur, CE/hardware, maupun IS/proses bisnis).\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_2",
      "topic": "05101 · Karakteristik Ilmu Komputer (Soal 2)",
      "question": "Apa yang paling membedakan karakteristik ilmu komputer sebagai disiplin ilmu dari bidang teknologi yang berorientasi pada penggunaan atau perakitan perangkat?",
      "options": [
        "Fokus pada penguasaan aplikasi produktivitas dan sertifikasi teknis perangkat lunak komersial",
        "Penekanan pada perakitan komponen fisik komputer serta pemeliharaan perangkat keras secara berkala",
        "Penggunaan metode komputasi untuk merepresentasikan masalah dan mengembangkan solusi algoritmik",
        "Ketergantungan penuh pada perangkat keras tertentu tanpa memerlukan abstraksi atau pemodelan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nIlmu komputer menggunakan metode komputasi untuk merepresentasikan masalah dan mengembangkan solusi, bukan sekadar memakai atau merakit perangkat.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_3",
      "topic": "05101 · Sejarah & Generasi Komputer (Soal 3)",
      "question": "Teknologi komponen utama yang menjadi ciri khas komputer generasi pertama (seperti ENIAC dan EDVAC) adalah penggunaan...",
      "options": [
        "Mikroprosesor VLSI (Very Large Scale Integration)",
        "Vacuum tube (tabung hampa udara)",
        "Integrated Circuit (IC) skala menengah",
        "Transistor semikonduktor berbasis silikon"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nGenerasi 1: Vacuum tube; Generasi 2: Transistor; Generasi 3: IC; Generasi 4: Mikroprosesor.\n\n🎯 Jawaban Akhir:\nVacuum tube (tabung hampa udara)."
    },
    {
      "id": "uas_pkk_4",
      "topic": "05101 · Komponen Sistem Komputer: CPU (Soal 4)",
      "question": "Komponen sistem komputer yang berperan utama dalam mengeksekusi instruksi program (fetch-decode-execute) serta melakukan operasi aritmetika dan logika adalah...",
      "options": [
        "SSD NVMe (Non-Volatile Memory Express)",
        "RAM (Random Access Memory)",
        "Chipset Northbridge pada Motherboard",
        "CPU (Central Processing Unit)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nCPU mengeksekusi instruksi program dan menjalankan operasi aritmetika/logika melalui ALU dan Control Unit.\n\n🎯 Jawaban Akhir:\nCPU (Central Processing Unit)."
    },
    {
      "id": "uas_pkk_5",
      "topic": "05101 · Komponen Sistem Komputer: RAM (Soal 5)",
      "question": "Fungsi utama RAM (Random Access Memory) dalam arsitektur sistem komputer adalah sebagai...",
      "options": [
        "Media penyimpanan sekunder non-volatile untuk mempertahankan sistem operasi saat daya listrik dimatikan",
        "Jalur bus fisik yang menghubungkan slot ekspansi PCIe dengan perangkat input/output",
        "Memori kerja sementara (volatile) yang menyimpan data dan instruksi aktif agar dapat diakses cepat oleh CPU",
        "Unit pemrosesan khusus yang menangani operasi matriks dan rendering grafis paralel"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nRAM adalah memori kerja volatile untuk data/instruksi yang sedang aktif diproses CPU.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_6",
      "topic": "05101 · Perbedaan Komponen Sistem Komputer (Soal 6)",
      "question": "Manakah pasangan komponen komputer dan fungsinya yang paling tepat?",
      "options": [
        "CPU: menyimpan data jangka panjang saat komputer mati; GPU: mengatur suplai daya ke memori",
        "Motherboard: memori kerja sementara CPU; RAM: jalur komunikasi antar-periferal eksternal",
        "SSD: penyimpanan non-volatile berkecepatan tinggi; GPU: pemrosesan grafis dan komputasi paralel; Motherboard: papan sirkuit penghubung antarkomponen",
        "GPU: menyimpan file sistem operasi secara permanen; SSD: mengeksekusi instruksi logika utama"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nSSD (storage permanen), GPU (grafis/paralel), Motherboard (papan sirkuit penghubung).\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_7",
      "topic": "05101 · Analisis Permasalahan Booting (Soal 7)",
      "question": "Sebuah komputer lolos POST (Power-On Self-Test) dan mendeteksi SSD di BIOS, namun gagal masuk ke desktop dengan pesan 'Operating System Not Found'. Analisis penyebab paling tepat dari gangguan proses booting tersebut adalah...",
      "options": [
        "Ketidakcocokan driver perangkat periferal eksternal seperti printer dan scanner",
        "Kegagalan GPU dalam merender antarmuka desktop setelah sistem operasi termuat sempurna",
        "Kapasitas RAM tidak mencukupi untuk menjalankan aplikasi browser web",
        "Kerusakan atau korupsinya partisi boot / file inti sistem operasi pada media penyimpanan"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nPOST sukses dan SSD terdeteksi berarti hardware dasar normal; kegagalan memuat OS menunjukkan kerusakan pada sistem operasi atau boot sector.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_8",
      "topic": "05101 · Analisis Sinkronisasi Aplikasi Kasir & Server (Soal 8)",
      "question": "Sebuah jaringan ritel mengoperasikan beberapa terminal kasir (POS) yang terhubung ke server pusat. Ketika koneksi internet terputus sementara dan tersambung kembali, aspek teknis paling kritis yang harus dianalisis untuk mencegah selisih stok atau transaksi ganda adalah...",
      "options": [
        "Kapasitas cache L1 pada prosesor terminal kasir",
        "Jenis sistem operasi desktop yang terpasang pada komputer kasir",
        "Frekuensi refresh rate monitor pada masing-masing terminal kasir",
        "Mekanisme komunikasi jaringan, antrean lokal, dan sinkronisasi data transaksi antara aplikasi kasir dan server pusat"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nKomunikasi dan sinkronisasi data antar-klien (kasir) dan server pusat menjaga konsistensi stok dan integritas transaksi.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_9",
      "topic": "05102 · CS sebagai Disiplin Ilmu (Soal 9)",
      "question": "Sebagai sebuah disiplin ilmu yang mandiri, fokus kajian utama Computer Science (Ilmu Komputer) adalah...",
      "options": [
        "Pengelolaan siklus hidup proyek konstruksi berbasis perangkat lunak CAD",
        "Penyusunan kebijakan tata kelola TI (IT Governance) dan audit kepatuhan bisnis",
        "Prinsip komputasi, perancangan algoritma, representasi informasi, dan metode penyelesaian masalah",
        "Pengadaan perangkat keras jaringan dan pemeliharaan infrastruktur server organisasi"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nFokus CS adalah prinsip komputasi, algoritma, informasi, dan metode penyelesaian masalah.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_10",
      "topic": "05102 · Computing Body of Knowledge (Soal 10)",
      "question": "Dalam konteks keilmuan komputasi, apa yang dimaksud dengan Computing Body of Knowledge (BoK)?",
      "options": [
        "Daftar spesifikasi perangkat keras minimum untuk menjalankan sistem operasi modern",
        "Peraturan perundang-undangan mengenai hak cipta perangkat lunak komersial",
        "Dokumen kontrak kerja antara pengembang perangkat lunak dan klien industri",
        "Kumpulan standar area pengetahuan, konsep, dan praktik yang membentuk dasar keilmuan dan praktik komputasi"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nBoK adalah kumpulan standar area pengetahuan yang membentuk dasar keilmuan dan praktik komputasi.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_11",
      "topic": "05102 · KKNI - Kepanjangan (Soal 11 - C1)",
      "question": "Berdasarkan Peraturan Presiden Nomor 8 Tahun 2012, kepanjangan resmi dari KKNI adalah...",
      "options": [
        "Kurikulum Kualifikasi Negara Indonesia",
        "Kerangka Kualifikasi Nasional Indonesia",
        "Komite Kompetensi Nasional Informatika",
        "Kerangka Kompetensi Nasional Industri"
      ],
      "correct": 1,
      "explanation": "📌 Konsep (C1):\nKKNI = Kerangka Kualifikasi Nasional Indonesia (Perpres No. 8 Tahun 2012).\n\n🎯 Jawaban Akhir:\nKerangka Kualifikasi Nasional Indonesia."
    },
    {
      "id": "uas_pkk_12",
      "topic": "05102 · KKNI - Jumlah Jenjang (Soal 12 - C1)",
      "question": "Berdasarkan Peraturan Presiden Nomor 8 Tahun 2012, jumlah total jenjang kualifikasi dalam KKNI adalah sebanyak...",
      "options": [
        "8 jenjang",
        "6 jenjang",
        "9 jenjang",
        "10 jenjang"
      ],
      "correct": 2,
      "explanation": "📌 Konsep (C1):\nKKNI terdiri dari 9 jenjang kualifikasi (Level 1 s.d. Level 9).\n\n🎯 Jawaban Akhir:\n9 jenjang."
    },
    {
      "id": "uas_pkk_13",
      "topic": "05102 · CS vs Software Engineering (Soal 13)",
      "question": "Perbedaan fokus utama antara Computer Science (CS) dan Software Engineering (SE) terletak pada...",
      "options": [
        "CS berfokus pada tata kelola bisnis organisasi, sedangkan SE berfokus pada perakitan jaringan fisik",
        "CS hanya mempelajari perangkat keras komputer, sedangkan SE hanya mempelajari manajemen proyek non-teknis",
        "CS tidak menggunakan algoritma, sedangkan SE hanya menggunakan matematika diskrit",
        "CS berfokus pada prinsip komputasi dan landasan teoretis, sedangkan SE berfokus pada proses rekayasa pengembangan perangkat lunak secara sistematis"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nCS = prinsip komputasi/teori; SE = proses pengembangan perangkat lunak secara sistematis dan terukur.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_14",
      "topic": "05102 · Area Pengetahuan Computing (Soal 14)",
      "question": "Manakah kelompok berikut yang seluruhnya merupakan area pengetahuan inti dalam rumpun Computing?",
      "options": [
        "Farmakologi klinis, anatomi, fisiologi, dan biokimia",
        "Algoritma, struktur data, sistem operasi, jaringan komputer, dan kecerdasan buatan",
        "Akuntansi manajerial, hukum dagang, ekonomi makro, dan perilaku organisasi",
        "Termodinamika, mekanika fluida, teknik sipil, dan metalurgi"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nArea pengetahuan Computing meliputi algoritma, struktur data, sistem operasi, jaringan komputer, dan kecerdasan buatan.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_15",
      "topic": "05102 · Profesi IT: Database Administrator (Soal 15)",
      "question": "Tanggung jawab inti seorang Database Administrator (DBA) dalam operasional sistem informasi adalah...",
      "options": [
        "Menyusun strategi pemasaran digital dan menganalisis kampanye iklan media sosial",
        "Merancang antarmuka pengguna (UI/UX) menggunakan wireframe dan prototipe interaktif",
        "Mengelola basis data, mengatur hak akses keamanan, mengoptimalkan kinerja query, serta melakukan backup dan recovery",
        "Menulis seluruh logika bisnis frontend dan melakukan pengujian usability dengan pengguna akhir"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nDBA bertugas mengelola basis data, keamanan, optimasi, dan backup/recovery.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_16",
      "topic": "05102 · Profesi IT: System Analyst (Soal 16)",
      "question": "Peran utama seorang System Analyst dalam siklus pengembangan sistem adalah...",
      "options": [
        "Melakukan penetration testing terhadap infrastruktur cloud tanpa berinteraksi dengan pengguna",
        "Melakukan instalasi kabel jaringan fisik dan konfigurasi switch di ruang server",
        "Menganalisis kebutuhan pengguna dan proses bisnis lalu menerjemahkannya menjadi spesifikasi rancangan sistem",
        "Mengelola transaksi keuangan harian perusahaan menggunakan aplikasi akuntansi"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nSystem Analyst menganalisis dan menerjemahkan kebutuhan pengguna menjadi spesifikasi sistem.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_17",
      "topic": "05102 · Kompetensi Lintas Bidang E-Commerce (Soal 17)",
      "question": "Untuk merancang platform e-commerce yang scalable, aman, dan mudah dikembangkan, seorang profesional IT memerlukan kompetensi lintas bidang berupa...",
      "options": [
        "Penguasaan tunggal pada satu bahasa pemrograman tanpa perlu memahami keamanan atau basis data",
        "Kemampuan desain grafis statis untuk poster promosi tanpa keterlibatan arsitektur sistem",
        "Kombinasi arsitektur perangkat lunak/cloud, basis data, keamanan siber, rekayasa perangkat lunak, serta pemahaman proses bisnis",
        "Keahlian merakit perangkat keras PC kantor tanpa pemahaman jaringan atau aplikasi"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nPlatform e-commerce modern menuntut kompetensi lintas bidang: arsitektur/cloud, keamanan, basis data, RPL, dan bisnis.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_18",
      "topic": "05102 · Evaluasi Kesiapan Pemimpin Proyek Perbankan (Soal 18)",
      "question": "Seorang kandidat pemimpin proyek aplikasi perbankan sangat mahir menulis kode, namun belum menguasai manajemen risiko, kepatuhan regulasi keamanan perbankan, dan koordinasi tim lintas fungsi. Evaluasi yang paling objektif terhadap kesiapannya adalah...",
      "options": [
        "Sebaiknya dialihkan ke bagian desain grafis karena tidak cocok di bidang teknologi",
        "Belum siap memimpin proyek perbankan karena masih perlu mengembangkan kompetensi manajemen risiko, regulasi keamanan, dan kepemimpinan tim",
        "Siap memimpin asalkan seluruh regulasi keamanan diabaikan demi kecepatan rilis",
        "Sudah sepenuhnya siap karena kemampuan teknis pemrograman adalah satu-satunya indikator keberhasilan proyek"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPemimpin proyek perbankan membutuhkan keseimbangan hardskill teknis, manajemen risiko/regulasi, dan softskill kepemimpinan.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_19",
      "topic": "05103 · Konsep Dasar Computational Thinking (Soal 19)",
      "question": "Pengertian Computational Thinking yang paling tepat adalah...",
      "options": [
        "Kemampuan menggunakan perangkat lunak spreadsheet untuk mengolah data angka sederhana",
        "Proses menghafal seluruh sintaks bahasa pemrograman tingkat rendah",
        "Keterampilan mengetik kode program secepat mungkin tanpa melakukan perancangan algoritma terlebih dahulu",
        "Pendekatan berpikir untuk merumuskan masalah dan menyusun solusinya secara sistematis sehingga dapat dijalankan oleh manusia maupun komputer"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nComputational Thinking adalah metode merumuskan masalah dan solusi secara sistematis/algoritmik.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_20",
      "topic": "05103 · 4 Komponen Computational Thinking (Soal 20)",
      "question": "Empat komponen utama dalam Computational Thinking secara lengkap adalah...",
      "options": [
        "Input, Processing, Storage, dan Output",
        "Decomposition, Pattern Recognition, Abstraction, dan Algorithm Design",
        "Observation, Hypothesis, Experimentation, dan Conclusion",
        "Planning, Analysis, Implementation, dan Maintenance"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n4 komponen utama CT: Decomposition, Pattern Recognition, Abstraction, dan Algorithm Design.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_21",
      "topic": "05103 · Decomposition (Soal 21)",
      "question": "Dalam pengembangan aplikasi perpustakaan yang kompleks, tim memecah sistem menjadi sub-modul terpisah seperti pendaftaran anggota, katalog buku, sirkulasi peminjaman, dan perhitungan denda. Langkah ini menerapkan komponen...",
      "options": [
        "Abstraction",
        "Feedback Loop",
        "Pattern Recognition",
        "Decomposition"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nDecomposition = memecah masalah kompleks menjadi bagian-bagian kecil yang lebih mudah dikelola.\n\n🎯 Jawaban Akhir:\nDecomposition."
    },
    {
      "id": "uas_pkk_22",
      "topic": "05103 · Pattern Recognition (Soal 22)",
      "question": "Saat membangun sistem pemesanan tiket, pengembang mengenali bahwa proses validasi kursi dan pembayaran memiliki alur yang serupa dengan modul reservasi hotel yang pernah dibuat sebelumnya, lalu menggunakannya kembali. Ini merupakan penerapan...",
      "options": [
        "Pattern Recognition",
        "Abstraction",
        "Decomposition",
        "Algorithm Design"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPattern Recognition = mengidentifikasi kesamaan/pola proses pada beberapa masalah untuk digunakan kembali.\n\n🎯 Jawaban Akhir:\nPattern Recognition."
    },
    {
      "id": "uas_pkk_23",
      "topic": "05103 · Abstraction (Soal 23)",
      "question": "Untuk memodelkan sistem antrean klinik, analis hanya mengambil atribut nomor antrean, waktu kedatangan, dan poli tujuan, serta mengabaikan warna pakaian pasien atau merek kendaraan yang dipakai. Prinsip yang diterapkan adalah...",
      "options": [
        "Abstraction",
        "Algorithm Design",
        "Decomposition",
        "Pattern Recognition"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nAbstraction = memilih informasi yang relevan dan mengabaikan detail yang tidak diperlukan.\n\n🎯 Jawaban Akhir:\nAbstraction."
    },
    {
      "id": "uas_pkk_24",
      "topic": "05103 · Algorithm Design (Soal 24)",
      "question": "Menyusun urutan langkah logis mulai dari membaca input skor ujian, membandingkan apakah skor >= 75, menetapkan status kelulusan, hingga menampilkan output ke layar merupakan penerapan...",
      "options": [
        "Pattern Recognition",
        "Decomposition",
        "Abstraction",
        "Algorithm Design"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nAlgorithm Design = menyusun urutan langkah logis (input → kondisi/proses → output).\n\n🎯 Jawaban Akhir:\nAlgorithm Design."
    },
    {
      "id": "uas_pkk_25",
      "topic": "05103 · System Thinking (Soal 25)",
      "question": "Esensi utama dari pendekatan System Thinking adalah memahami suatu persoalan sebagai...",
      "options": [
        "Kesalahan individu semata yang dapat diselesaikan dengan mengganti personel",
        "Serangkaian kejadian terpisah yang harus diselesaikan satu per satu tanpa melihat dampaknya ke bagian lain",
        "Kumpulan baris kode program yang dieksekusi secara sekuensial tanpa percabangan",
        "Kumpulan elemen yang saling berinteraksi, memiliki keterhubungan, dan bekerja bersama menuju tujuan tertentu"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nSystem Thinking melihat elemen-elemen yang saling berinteraksi menuju tujuan tertentu.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_26",
      "topic": "05103 · Analisis Hubungan Antarkomponen Sistem (Soal 26)",
      "question": "Dalam evaluasi pembelajaran daring, ditemukan bahwa turunnya motivasi belajar dipengaruhi oleh keterkaitan antara kualitas materi, intensitas interaksi dosen, beban tugas, dan desain pembelajaran. Pendekatan ini mencerminkan...",
      "options": [
        "Penerapan Abstraction dalam pemodelan basis data",
        "Analisis hubungan antarkomponen dalam System Thinking",
        "Pengujian beban (stress testing) pada server web",
        "Teknik enkripsi simetris pada komunikasi data"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nMenganalisis keterkaitan kualitas materi, interaksi dosen, beban tugas, motivasi, dan desain pembelajaran adalah analisis hubungan antarkomponen sistem.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_27",
      "topic": "05103 · Feedback Loop Sebab-Akibat (Soal 27)",
      "question": "Pada aplikasi transportasi daring, lonjakan permintaan tanpa penambahan kapasitas layanan menyebabkan waktu tunggu meningkat, kepuasan pengguna menurun, dan pengguna beralih ke kompetitor. Rantai hubungan ini menggambarkan...",
      "options": [
        "Konversi bilangan biner ke heksadesimal",
        "Feedback loop dan hubungan sebab-akibat dalam sistem",
        "Implementasi algoritma pengurutan (sorting)",
        "Proses normalisasi tabel pada basis data relasional"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nHubungan berantai permintaan → kapasitas → waktu tunggu → kepuasan → perpindahan pengguna adalah feedback loop sebab-akibat.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_28",
      "topic": "05103 · Critical Thinking & Akar Masalah (Soal 28)",
      "question": "Sebuah institusi langsung menerapkan sanksi denda bagi mahasiswa yang terlambat tanpa meneliti apakah penyebab utamanya adalah jadwal transportasi umum atau kemacetan akses masuk. Kelemahan utama solusi tersebut menurut Critical Thinking adalah...",
      "options": [
        "Solusi dirancang secara terburu-buru sebelum akar penyebab masalah dianalisis berdasarkan bukti",
        "Sanksi denda tidak menggunakan metode pembayaran digital QRIS",
        "Solusi terlalu berfokus pada analisis akar masalah sehingga lambat diterapkan",
        "Aturan tersebut tidak mencantumkan warna seragam mahasiswa"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nCritical Thinking menuntut analisis akar penyebab masalah sebelum merancang solusi.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_29",
      "topic": "05103 · Evaluasi & Pemilihan Alternatif Solusi (Soal 29)",
      "question": "Dalam memilih alternatif sistem informasi baru bagi organisasi, evaluasi keputusan yang paling komprehensif dilakukan dengan membandingkan...",
      "options": [
        "Preferensi pribadi satu pengembang tanpa melibatkan pemangku kepentingan",
        "Popularitas vendor di media sosial tanpa menguji kesesuaiannya dengan proses bisnis",
        "Manfaat yang diperoleh, biaya total (TCO), risiko, kesesuaian kebutuhan organisasi, dan keberlanjutan jangka panjang",
        "Hanya biaya lisensi awal termurah tanpa mempertimbangkan biaya pemeliharaan dan risiko keamanan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nEvaluasi alternatif solusi harus mempertimbangkan manfaat, biaya total, risiko, kebutuhan organisasi, dan keberlanjutan.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_30",
      "topic": "05201 · Artificial Intelligence (Soal 30)",
      "question": "Artificial Intelligence (AI) berkaitan dengan kemampuan sistem komputer untuk melakukan tugas-tugas yang menyerupai kecerdasan manusia, seperti...",
      "options": [
        "Pengenalan pola, pemahaman bahasa alami, dan pengambilan keputusan berbasis data",
        "Mencetak dokumen secara otomatis ketika tombol daya ditekan",
        "Menyimpan dokumen statis dalam media penyimpanan optik tanpa pemrosesan",
        "Mengalirkan sinyal analog langsung dari mikrofon ke speaker tanpa konversi digital"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nAI mencakup kemampuan mesin melakukan pengenalan pola, pemahaman bahasa, dan pengambilan keputusan.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_31",
      "topic": "05201 · Internet of Things / IoT (Soal 31)",
      "question": "Konsep fundamental dari Internet of Things (IoT) adalah...",
      "options": [
        "Layanan penyimpanan dokumen berbasis web yang hanya diakses melalui browser desktop",
        "Jaringan komputer lokal tertutup yang tidak memiliki perangkat keras sensor sama sekali",
        "Perangkat lunak pengolah kata yang berjalan secara offline",
        "Perangkat fisik yang dilengkapi sensor/aktuator dan terhubung melalui jaringan untuk mengumpulkan serta bertukar data"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nIoT adalah konsep perangkat fisik terhubung yang mengumpulkan dan bertukar data melalui jaringan.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_32",
      "topic": "05201 · Cloud Computing (Soal 32)",
      "question": "Keunggulan utama model Cloud Computing bagi pengembangan sistem modern adalah...",
      "options": [
        "Mengharuskan organisasi membeli seluruh kapasitas server puncak di awal meskipun jarang digunakan",
        "Membatasi akses aplikasi hanya dari satu perangkat fisik di ruang server",
        "Menghilangkan kebutuhan terhadap jaringan internet maupun protokol komunikasi TCP/IP",
        "Penyediaan sumber daya komputasi yang fleksibel, elastis, dan dapat disesuaikan (on-demand) dengan kebutuhan penggunaan"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nCloud Computing menyediakan sumber daya komputasi yang fleksibel dan skalabel sesuai kebutuhan.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_33",
      "topic": "05201 · Big Data 3V (Soal 33)",
      "question": "Dalam karakteristik 3V pada Big Data, pasangan makna yang tepat untuk Volume, Variety, dan Velocity adalah...",
      "options": [
        "Volume: jumlah tabel SQL; Variety: warna antarmuka; Velocity: durasi garansi perangkat keras",
        "Volume: ukuran data sangat besar; Variety: keberagaman format/jenis data; Velocity: kecepatan aliran dan pemrosesan data",
        "Volume: kapasitas baterai perangkat; Variety: jumlah cabang perusahaan; Velocity: waktu booting sistem operasi",
        "Volume: tingkat kebisingan server; Variety: jumlah pengguna aktif; Velocity: kecepatan koneksi Wi-Fi lokal"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n3V Big Data: Volume (ukuran besar), Variety (ragam format), Velocity (kecepatan aliran/pemrosesan).\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_34",
      "topic": "05201 · Blockchain & Distributed Ledger (Soal 34)",
      "question": "Konsep pencatatan pada Blockchain sebagai Distributed Ledger bekerja dengan cara...",
      "options": [
        "Mengirimkan data transaksi tanpa enkripsi melalui jaringan publik",
        "Menyimpan seluruh catatan transaksi hanya pada satu basis data terpusat yang dikontrol satu administrator",
        "Mencatat transaksi secara terdistribusi pada sejumlah node dalam jaringan sehingga transparan dan sulit diubah sepihak",
        "Menghapus riwayat transaksi lama secara otomatis setiap kali blok baru ditambahkan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nBlockchain mencatat transaksi secara terdistribusi di banyak node dalam jaringan.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_35",
      "topic": "05201 · Cybersecurity: CIA Triad (Soal 35)",
      "question": "Tujuan utama Cybersecurity dalam melindungi sistem dan informasi dirangkum dalam prinsip CIA Triad, yaitu...",
      "options": [
        "Creativity (kreativitas), Innovation (inovasi), dan Agility (kelincahan)",
        "Confidentiality (kerahasiaan), Integrity (integritas), dan Availability (ketersediaan)",
        "Compilation (kompilasi), Interpretation (interpretasi), dan Abstraction (abstraksi)",
        "Connectivity (konektivitas), Interoperability (interoperabilitas), dan Automation (otomatisasi)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nCIA Triad: Confidentiality, Integrity, dan Availability.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_36",
      "topic": "05201 · Integrasi IoT, Cloud/Edge & AI (Soal 36)",
      "question": "Untuk membangun sistem pemantauan tanda vital pasien secara real-time dengan peringatan dini otomatis, kombinasi integrasi teknologi yang paling tepat adalah...",
      "options": [
        "Blockchain publik tanpa sensor medis untuk mencatat nama pasien secara manual",
        "Aplikasi spreadsheet statis yang diperbarui seminggu sekali oleh petugas administrasi",
        "Sensor IoT untuk akuisisi data pasien, Cloud/Edge Computing untuk pemrosesan cepat, dan AI untuk deteksi anomali",
        "Penggunaan printer termal tanpa koneksi jaringan atau pemrosesan data"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nPemantauan real-time membutuhkan IoT (sensor), Cloud/Edge Computing (komputasi cepat), dan AI (analisis/deteksi anomali).\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_37",
      "topic": "05201 · Etika & Evaluasi Penerapan AI (Soal 37)",
      "question": "Sebuah sistem seleksi berbasis AI menunjukkan bias terhadap kelompok pelamar tertentu akibat data latih historis yang timpang. Langkah tata kelola dan evaluasi yang tepat adalah...",
      "options": [
        "Tetap menggunakan model tersebut tanpa perubahan karena keputusan mesin dianggap bebas dari kesalahan",
        "Menghapus seluruh log keputusan AI agar tidak dapat diaudit oleh pihak eksternal",
        "Melakukan audit dan evaluasi data serta model, pengujian bias secara berkala, serta menjaga pengawasan manusia (human-in-the-loop)",
        "Menambah bobot fitur yang memicu diskriminasi agar hasil seleksi lebih cepat"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nRisiko bias AI harus diatasi melalui evaluasi data & model, pengujian bias, serta pengawasan manusia.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_38",
      "topic": "05202 · Digital Literacy (Soal 38)",
      "question": "Pengertian Digital Literacy (Literasi Digital) yang paling komprehensif adalah kemampuan untuk...",
      "options": [
        "Mengoperasikan satu aplikasi media sosial untuk hiburan tanpa memahami keamanan informasi",
        "Menghafal seluruh istilah teknis perangkat lunak tanpa mampu mengevaluasi sumber informasi",
        "Mengakses, mengevaluasi, membuat, dan mengomunikasikan informasi secara efektif dan bertanggung jawab melalui teknologi digital",
        "Merakit komponen perangkat keras komputer tanpa menggunakan jaringan internet"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nDigital Literacy mencakup akses, evaluasi, kreasi, dan komunikasi informasi melalui teknologi digital.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_39",
      "topic": "05202 · Information Literacy (Soal 39)",
      "question": "Information Literacy secara khusus menekankan pada kemampuan seseorang untuk...",
      "options": [
        "Mengidentifikasi kebutuhan informasi, mencari, mengevaluasi kredibilitas sumber, dan menggunakan informasi secara tepat",
        "Menulis kode program tanpa memeriksa kebenaran data masukan",
        "Mengunggah konten video beresolusi tinggi ke platform streaming setiap hari",
        "Mengonfigurasi router nirkabel dan membagi bandwidth jaringan lokal"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nInformation Literacy = mengidentifikasi kebutuhan informasi, mencari, mengevaluasi, dan menggunakannya secara tepat.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_40",
      "topic": "05202 · Digital Citizenship (Soal 40)",
      "question": "Konsep Digital Citizenship (Kewargaan Digital) berfokus pada...",
      "options": [
        "Kemampuan merancang antarmuka grafis menggunakan perangkat lunak vektor",
        "Kecepatan unggah dan unduh koneksi internet pada perangkat seluler",
        "Kepemilikan alamat IP statis yang terdaftar di penyedia layanan internet",
        "Perilaku, etika, hak, dan tanggung jawab individu dalam berinteraksi di lingkungan digital"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nDigital Citizenship = perilaku, etika, hak, dan tanggung jawab individu di ruang digital.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_41",
      "topic": "05202 · Phishing & Verifikasi Resmi (Soal 41)",
      "question": "Anda menerima email dengan alamat pengirim yang menyerupai domain bank resmi, berisi peringatan akun akan dibekukan dan tautan untuk memasukkan username serta password. Langkah penanganan yang paling tepat adalah...",
      "options": [
        "Mengklik tautan untuk memeriksa apakah tampilannya mirip dengan situs resmi sebelum memasukkan password",
        "Membalas email tersebut untuk menanyakan keaslian pengirim sambil melampirkan nomor rekening",
        "Tidak mengklik tautan pada email tersebut dan melakukan verifikasi langsung melalui kanal resmi (aplikasi/situs resmi atau call center resmi)",
        "Meneruskan tautan tersebut kepada rekan kerja agar mereka ikut memeriksa"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nJangan pernah mengklik tautan mencurigakan; selalu verifikasi melalui kanal resmi.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_42",
      "topic": "05202 · Social Engineering: Konsep (Soal 42 - C2)",
      "question": "Dalam keamanan informasi, apa yang dimaksud dengan Social Engineering?",
      "options": [
        "Serangan teknis yang membanjiri server dengan trafik palsu hingga layanan lumpuh (DDoS)",
        "Metode perancangan arsitektur basis data terdistribusi pada aplikasi media sosial",
        "Proses enkripsi asimetris untuk mengamankan pertukaran kunci di jaringan publik",
        "Teknik manipulasi psikologis untuk mendorong seseorang mengungkapkan informasi rahasia atau melakukan tindakan tertentu"
      ],
      "correct": 3,
      "explanation": "📌 Konsep (C2):\nSocial Engineering adalah manipulasi psikologis terhadap manusia agar membocorkan informasi atau melakukan tindakan tertentu.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_43",
      "topic": "05202 · Social Engineering: Pretexting (Soal 43 - C2)",
      "question": "Seorang pelaku menghubungi korban dengan mengaku sebagai petugas layanan teknis yang sedang memverifikasi pembaruan sistem, lalu meminta kode OTP korban. Teknik penggunaan identitas dan skenario palsu tersebut disebut...",
      "options": [
        "Pretexting",
        "Brute Force Attack",
        "Man-in-the-Middle",
        "SQL Injection"
      ],
      "correct": 0,
      "explanation": "📌 Konsep (C2):\nPretexting = menggunakan identitas dan skenario palsu untuk memancing informasi sensitif seperti OTP.\n\n🎯 Jawaban Akhir:\nPretexting."
    },
    {
      "id": "uas_pkk_44",
      "topic": "05202 · Data Minimization & Privasi Digital (Soal 44)",
      "question": "Prinsip Data Minimization dalam tata kelola privasi digital berarti...",
      "options": [
        "Menyimpan data pribadi pengguna dalam format teks biasa tanpa kontrol akses",
        "Mengumpulkan seluruh data pengguna sebanyak mungkin sebagai cadangan jika suatu saat dibutuhkan",
        "Menghapus seluruh data transaksi sah sebelum masa retensi hukum berakhir",
        "Hanya mengumpulkan dan memproses data pribadi yang relevan dan benar-benar diperlukan sesuai tujuan pengolahan informasi"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nData Minimization = membatasi pengumpulan data hanya pada yang relevan dan diperlukan sesuai tujuan.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_45",
      "topic": "05202 · Analisis Kasus Social Engineering (Soal 45)",
      "question": "Seorang mahasiswa menerima pesan dari akun berfoto logo universitas yang mengaku sebagai staf akademik, mendesak agar kode OTP segera dikirim dalam 3 menit agar status KRS tidak terhapus. Kombinasi teknik manipulasi yang tampak pada kasus ini adalah...",
      "options": [
        "Penerapan prinsip Data Minimization oleh pengelola sistem informasi kampus",
        "Eksploitasi celah keamanan SQL Injection pada server database akademik",
        "Kegagalan sinkronisasi jam sistem antara perangkat mahasiswa dan server",
        "Penyamaran otoritas (staf akademik & logo institusi), tekanan urgensi waktu, dan upaya pencurian kredensial (OTP)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nKasus tersebut memadukan penyamaran otoritas/logo, tekanan waktu (urgensi), dan permintaan OTP.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_46",
      "topic": "05203 · Future Job Profile (Soal 46)",
      "question": "Yang dimaksud dengan Future Job Profile dalam perencanaan karier bidang komputasi adalah...",
      "options": [
        "Catatan nilai akademik semester pertama tanpa proyeksi kebutuhan industri",
        "Dokumen kontrak kerja standar yang hanya berlaku untuk posisi magang jangka pendek",
        "Gambaran profil pekerjaan masa depan mencakup peran, tanggung jawab, dan kompetensi yang diperkirakan dibutuhkan industri",
        "Daftar riwayat pekerjaan yang sudah tidak lagi digunakan pada era komputasi modern"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nFuture Job Profile = gambaran profesi masa depan, tanggung jawab, dan kompetensi yang dibutuhkan.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_47",
      "topic": "05203 · Hard Skills vs Soft Skills (Soal 47)",
      "question": "Perbedaan mendasar antara Hard Skills dan Soft Skills pada profil profesional IT adalah...",
      "options": [
        "Hard skills tidak dapat dilatih melalui proyek nyata, sedangkan soft skills hanya diukur melalui ujian tulis",
        "Hard skills hanya dibutuhkan oleh manajer proyek, sedangkan soft skills hanya dibutuhkan oleh programmer",
        "Hard skills adalah kompetensi teknis terukur (seperti pemrograman dan basis data), sedangkan soft skills adalah kompetensi perilaku, interpersonal, dan interaksi profesional",
        "Keduanya merujuk pada kemampuan teknis yang sama dalam menulis kode"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nHard skills = kompetensi teknis; Soft skills = kompetensi perilaku, interpersonal, dan interaksi profesional.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_48",
      "topic": "05203 · Career Planning: Data Scientist (Soal 48)",
      "question": "Rencana pengembangan kompetensi yang paling terarah untuk mencapai profesi Data Scientist adalah...",
      "options": [
        "Memperkuat dasar statistika, pemrograman analisis data, machine learning, serta membangun proyek analisis data nyata",
        "Berfokus penuh pada perakitan perangkat keras komputer dan instalasi jaringan kabel lokal",
        "Menghindari pembelajaran matematika dan hanya menghafal perintah dasar sistem operasi",
        "Hanya mempelajari desain antarmuka grafis statis tanpa menyentuh statistika atau pemodelan data"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nData Scientist membutuhkan penguatan statistika, machine learning, dan proyek analisis data.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_49",
      "topic": "05203 · Roadmap Cybersecurity Analyst (Soal 49)",
      "question": "Prioritas roadmap pembelajaran yang paling tepat untuk mempersiapkan karier sebagai Cybersecurity Analyst adalah...",
      "options": [
        "Mengabaikan praktik laboratorium dan hanya membaca berita teknologi",
        "Hanya mempelajari animasi 3D dan desain poster tanpa memahami jaringan atau sistem operasi",
        "Langsung melakukan uji penetrasi pada situs web publik tanpa izin sebagai bahan portofolio",
        "Menguasai jaringan komputer dan sistem operasi, mengikuti pelatihan keamanan, praktik di laboratorium legal, serta mengambil sertifikasi dasar"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nRoadmap Cybersecurity Analyst: fondasi jaringan & OS, pelatihan keamanan, praktik lab legal, dan sertifikasi dasar.\n\n🎯 Jawaban Akhir:\nOpsi D."
    },
    {
      "id": "uas_pkk_50",
      "topic": "05203 · Perencanaan Karier Software Engineer (Soal 50)",
      "question": "Strategi perencanaan karier yang paling komprehensif untuk menjadi Software Engineer yang kompetitif adalah...",
      "options": [
        "Mengandalkan nilai ujian teori di kelas tanpa mendokumentasikan karya di portofolio",
        "Hanya menonton video tutorial secara pasif tanpa membangun proyek atau berkolaborasi",
        "Berhenti mempelajari teknologi baru setelah menguasai satu bahasa pemrograman dasar",
        "Mengembangkan kemampuan algoritma, pemrograman, software engineering, proyek nyata, kolaborasi tim, portofolio, dan lifelong learning"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\nPerencanaan karier Software Engineer memadukan algoritma, pemrograman, RPL, proyek nyata, kolaborasi, portofolio, dan lifelong learning.\n\n🎯 Jawaban Akhir:\nOpsi D."
    }
  ]
};
export const MODULE_NAMES = {
  "uas_pkk": "🎓 Prediksi UAS PKK (50 Soal - Sesuai Kisi-Kisi)"
};
export const DIKTAT = [
  {
    "title": "Modul 1 (PKK-00): Etika Akademik, Presensi & Strategi Belajar PFR",
    "points": [
      "Bobot Penilaian COM60016: Studi Kasus (40%), Tugas Individu (20%), Aktivitas Partisipatif (15%), UAS (15%), UTS (10%).",
      "Presensi minimal 80% (maks. absen 2x untuk MK 2–3 SKS); kurang dari 80% otomatis nilai E.",
      "Prinsip PFR (1 SKS = 170 menit/minggu): 60 menit Preview (belajar mandiri), 50 menit Focus (di kelas), 60 menit Review (penugasan).",
      "Kecurangan Akademik: menyontek, copy-paste tanpa kutipan, self-plagiarism (daur ulang tugas lama), ghostwriting (joki), patchwork, manipulasi referensi."
    ]
  },
  {
    "title": "Modul 2 (PKK-01-26): Evolusi Komputasi, Disiplin & KKNI",
    "points": [
      "Siklus Komputasi: Data/Input → Algoritma/Proses → Program/Output.",
      "5 Generasi Komputer: Gen 1 (Vacuum Tube: ENIAC, EDVAC), Gen 2 (Transistor), Gen 3 (IC), Gen 4 (Mikroprosesor), Gen 5 (AI & Kuantum).",
      "Post-1990s: pemisahan CS (teoretis) vs SE (rekayasa perangkat lunak sistematis), serta IS (demand/organisasi) vs IT (supply/infrastruktur).",
      "KKNI (Perpres No. 8 Tahun 2012): kepanjangan Kerangka Kualifikasi Nasional Indonesia, terdiri dari 9 jenjang; lulusan S1 berada di Level 6."
    ]
  },
  {
    "title": "Modul 3 (PKK-03): Hardskill, BoK & Profesi Bidang IT",
    "points": [
      "Disiplin Keilmuan (objek kajian & epistemologi) vs Body of Knowledge / BoK (kumpulan standar area pengetahuan & praktik komputasi seperti SWEBOK, CS BoK, CyBOK).",
      "Area Pengetahuan Computing: Algoritma, Struktur Data (Stack LIFO, Queue FIFO), Sistem Operasi, Jaringan Komputer, Basis Data, Kecerdasan Buatan.",
      "Profesi IT: Database Administrator (mengelola, mengamankan, optimasi & backup basis data) & System Analyst (menganalisis kebutuhan pengguna menjadi spesifikasi sistem)."
    ]
  },
  {
    "title": "Modul 4 & 5 (PKK-05 s.d. 07): Softskill & Thinking Systems",
    "points": [
      "4C Learning Skills: Critical Thinking, Creativity, Collaboration, Communication. Life Skills (FLIPS): Flexibility, Leadership, Initiative, Productivity, Social Skills.",
      "Computational Thinking (4 Pilar): Decomposition (memecah masalah), Pattern Recognition (mengenali pola), Abstraction (menyaring detail relevan), Algorithm Design (langkah logis).",
      "System Thinking: melihat elemen yang saling berinteraksi menuju tujuan, hubungan antarkomponen, dan Feedback Loop sebab-akibat.",
      "Critical Thinking: menganalisis akar masalah sebelum merancang solusi, serta mengevaluasi alternatif berdasarkan manfaat, biaya total, risiko, dan keberlanjutan."
    ]
  },
  {
    "title": "Modul 6 & 7 (PKK26-09 & 10): Literasi Digital, Privasi & Social Engineering",
    "points": [
      "Digital Literacy (mengakses, mengevaluasi, membuat, mengomunikasikan informasi), Information Literacy, dan Digital Citizenship.",
      "Social Engineering: manipulasi psikologis agar korban membocorkan informasi/tindakan; Pretexting (identitas/skenario palsu, misal mengaku petugas meminta OTP).",
      "Phishing: selalu abaikan tautan mencurigakan dan verifikasi melalui kanal resmi.",
      "Data Minimization (UU PDP): hanya mengumpulkan data yang relevan dan diperlukan sesuai tujuan pengolahan informasi."
    ]
  },
  {
    "title": "Modul 8 & 9 (PKK26-11 & 12): Emerging Tech & Career Planning",
    "points": [
      "Emerging Tech: AI (pengenalan pola, bahasa, keputusan), IoT (perangkat fisik terhubung), Cloud Computing (sumber daya fleksibel), Big Data 3V (Volume, Variety, Velocity), Blockchain (distributed ledger), Cybersecurity (CIA Triad).",
      "Etika AI: evaluasi data/model, pengujian bias, dan pengawasan manusia (human-in-the-loop).",
      "Future Job Profile & Career Planning: Hard Skills (teknis) + Soft Skills (perilaku/interpersonal); roadmap Data Scientist, Cybersecurity Analyst, dan Software Engineer."
    ]
  }
];
