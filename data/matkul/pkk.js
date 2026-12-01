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
      "topic": "Modul 1: Tata Tertib & Bobot Penilaian",
      "question": "Seorang mahasiswa mengambil mata kuliah 3 SKS (14 pertemuan) dan telah absen sebanyak 3 kali tanpa keterangan sah sehingga kehadirannya di bawah 80%. Berdasarkan aturan presensi kelas COM60016, konsekuensi yang diterima mahasiswa tersebut adalah...",
      "options": [
        "Nilai akhir otomatis menjadi E",
        "Hanya kehilangan poin Aktivitas Partisipatif sebesar 15%",
        "Masih bisa lulus jika nilai Studi Kasus (40%) dan UAS (15%) sempurna",
        "Diberikan kesempatan tugas pengganti untuk menggugurkan absen"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nAturan presensi menetapkan minimal kehadiran adalah 80% (batas maksimal absen 2 kali untuk MK 2–3 SKS). Jika kehadiran kurang dari 80%, nilai otomatis menjadi E.\n\n🎯 Jawaban Akhir:\nNilai akhir otomatis menjadi E."
    },
    {
      "id": "uas_pkk_2",
      "topic": "Modul 1: Strategi Belajar PFR & Beban SKS",
      "question": "Dalam sistem kredit semester (1 SKS = 170 menit/minggu) dengan prinsip belajar PFR (Preview, Focus, Review), alokasi waktu 60 menit sebelum kelas dimulai digunakan untuk...",
      "options": [
        "Belajar di kelas mendengarkan ceramah dosen (Focus)",
        "Belajar mandiri membaca materi awal sebelum kuliah (Preview)",
        "Mengerjakan kuis harian di dalam kelas",
        "Menyusun laporan akhir semester"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n1 SKS (170 menit/minggu) terbagi menjadi: 60 menit Belajar Mandiri (Preview sebelum kelas), 50 menit Belajar di Kelas (Focus saat kuliah), dan 60 menit Penugasan Terstruktur (Review & tugas setelah kelas).\n\n🎯 Jawaban Akhir:\nBelajar mandiri membaca materi awal sebelum kuliah (Preview)."
    },
    {
      "id": "uas_pkk_3",
      "topic": "Modul 1: Kecurangan Akademik",
      "question": "Mahasiswa A mengambil tugas esai yang pernah ia kumpulkan pada semester sebelumnya, lalu mengumpulkannya kembali untuk mata kuliah baru tanpa izin dosen. Tindakan ini termasuk pelanggaran akademik berupa...",
      "options": [
        "Ghostwriting",
        "Patchwork plagiarism",
        "Self-plagiarism",
        "Manipulasi referensi"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n• Self-plagiarism: mendaur ulang karya/tugas lama milik sendiri tanpa izin.\n• Ghostwriting: menggunakan jasa joki.\n• Patchwork: menjahit potongan teks dari berbagai sumber acak.\n\n🎯 Jawaban Akhir:\nSelf-plagiarism."
    },
    {
      "id": "uas_pkk_4",
      "topic": "Modul 1: Etika Komunikasi Akademik",
      "question": "Saat hendak menghubungi dosen melalui pesan singkat/email untuk menanyakan jadwal bimbingan, urutan etika komunikasi yang tepat adalah...",
      "options": [
        "Langsung menuliskan keperluan tanpa salam agar efisien",
        "Mengirim pesan tengah malam agar dibaca pertama kali di pagi hari",
        "Memperhatikan jam kerja, salam formal, identitas lengkap (Nama, NIM, Prodi), permohonan maaf, keperluan ringkas, dan terima kasih",
        "Mengirimkan pesan berulang-ulang setiap 10 menit jika belum dibalas"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nEtika menghubungi dosen: perhatikan jam kerja, ucapkan salam formal, sebutkan identitas lengkap (Nama, NIM, Prodi/Angkatan), sampaikan permohonan maaf, jelaskan keperluan secara ringkas dan jelas, serta akhiri dengan terima kasih.\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_5",
      "topic": "Modul 2: Sejarah Pra-Komputer",
      "question": "Tokoh yang merancang Mesin Analitik (Analytical Engine) dengan konsep unit input, memori, CPU sederhana, dan output pada tahun 1837 sehingga dijuluki 'Bapak Komputer' adalah...",
      "options": [
        "Blaise Pascal",
        "Alan Turing",
        "Konrad Zuse",
        "Charles Babbage"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\n• Charles Babbage (1837): Mesin Analitik ('Bapak Komputer').\n• Ada Lovelace (1843): Algoritma pertama ('Programmer pertama di dunia').\n• Alan Turing (1936): Mesin Turing.\n\n🎯 Jawaban Akhir:\nCharles Babbage."
    },
    {
      "id": "uas_pkk_6",
      "topic": "Modul 2: Generasi Komputer",
      "question": "Konsep 'stored-program' (arsitektur Von Neumann) pertama kali diterapkan pada komputer generasi pertama, yaitu...",
      "options": [
        "EDVAC",
        "ENIAC",
        "Zuse Z3",
        "Intel 4004"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\n• ENIAC (1945): komputer elektronik pertama di AS.\n• EDVAC: menerapkan konsep stored-program / arsitektur Von Neumann.\n• Zuse Z3 (1941): komputer digital elektromekanis pertama.\n\n🎯 Jawaban Akhir:\nEDVAC."
    },
    {
      "id": "uas_pkk_7",
      "topic": "Modul 2: Era Teknologi Komputasi",
      "question": "Munculnya teknologi container (Docker, Kubernetes), cloud computing, big data, dan IoT menandai ciri utama dari era...",
      "options": [
        "Komputasi Tradisional (1940-an–1980-an)",
        "Komputasi Terhubung (1990-an–2010-an)",
        "Komputasi Modern (2010-an–awal 2020-an)",
        "Komputasi Pra-Mekanis"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n4 Era Komputasi:\n1. Tradisional: mainframe, PC.\n2. Terhubung: Internet, WWW, client-server.\n3. Modern: cloud, big data, mobile, IoT, DevOps & container (Docker, Kubernetes).\n4. Cerdas & Adaptif: Generative AI, edge, kuantum.\n\n🎯 Jawaban Akhir:\nKomputasi Modern (2010-an–awal 2020-an)."
    },
    {
      "id": "uas_pkk_8",
      "topic": "Modul 2: Pergeseran Disiplin Computing (Post-1990s)",
      "question": "Dalam peta disiplin keilmuan komputer era Post-1990s (CC2005–CC2020), perbedaan utama antara Sistem Informasi (IS) dan Teknologi Informasi (IT) adalah...",
      "options": [
        "IS fokus pada perangkat keras, sedangkan IT fokus pada algoritma teoretis",
        "IS fokus pada sisi kebutuhan organisasi (demand), sedangkan IT fokus pada infrastruktur penunjang (supply)",
        "IS hanya mempelajari pemrograman web, sedangkan IT hanya mempelajari jaringan kabel",
        "IS berada di bawah teknik elektro, sedangkan IT berada di bawah matematika murni"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPada era Post-1990s terjadi pemisahan tegas antara IS (sisi kebutuhan organisasi / demand) dan IT (sisi infrastruktur penunjang / supply), serta antara CS (teoretis) dan SE (aplikatif skala besar).\n\n🎯 Jawaban Akhir:\nIS fokus pada sisi kebutuhan organisasi (demand), sedangkan IT fokus pada infrastruktur penunjang (supply)."
    },
    {
      "id": "uas_pkk_9",
      "topic": "Modul 2: KKNI (Perpres No. 8 Tahun 2012)",
      "question": "Lulusan program Sarjana (S1) bidang Computing di Indonesia ditargetkan mencapai jenjang kompetensi KKNI Level...",
      "options": [
        "Level 3",
        "Level 4–5",
        "Level 6",
        "Level 8"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nKKNI terdiri dari 9 jenjang:\n• SMA/Sederajat: Level 3\n• D1–D3: Level 4–5\n• Sarjana (S1): Level 6 (menguasai teori mendalam, merancang solusi, memimpin proyek).\n\n🎯 Jawaban Akhir:\nLevel 6."
    },
    {
      "id": "uas_pkk_10",
      "topic": "Modul 3: Disiplin vs Body of Knowledge (BoK)",
      "question": "Pernyataan yang paling tepat membedakan antara Disiplin Keilmuan dan Body of Knowledge (BoK) adalah...",
      "options": [
        "Disiplin keilmuan bersifat praktis/operasional, sedangkan BoK bersifat filosofis",
        "Disiplin keilmuan memiliki objek kajian dan epistemologi (filosofis), sedangkan BoK adalah kumpulan standar pengetahuan & praktik yang diakui luas (operasional)",
        "BoK hanya berlaku untuk Teknik Komputer, sedangkan Disiplin hanya untuk Sistem Informasi",
        "Disiplin keilmuan tidak memerlukan metodologi, sedangkan BoK tidak memiliki standar"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• Disiplin Keilmuan: bidang ilmu berdiri sendiri dengan objek kajian, metodologi, dan epistemologi (filosofis & konseptual).\n• BoK: kumpulan standar pengetahuan, konsep, keterampilan, dan praktik yang diakui luas (praktis & operasional), contohnya SWEBOK, CS BoK, CyBOK.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_11",
      "topic": "Modul 3: Fokus Disiplin Ilmu",
      "question": "Seorang insinyur merancang sistem embedded menggunakan mikrokontroler, sensor IoT, dan arsitektur prosesor VLSI. Bidang kajian ini merupakan fokus utama dari disiplin...",
      "options": [
        "Teknik Komputer (Computer Engineering / CE)",
        "Sistem Informasi (Information Systems / IS)",
        "Teknologi Informasi (Information Technology / IT)",
        "Rekayasa Perangkat Lunak (Software Engineering / SE)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nTeknik Komputer (CE) berfokus pada desain perangkat keras, arsitektur prosesor, embedded systems, IoT, digital logic, mikrokontroler, dan VLSI.\n\n🎯 Jawaban Akhir:\nTeknik Komputer (Computer Engineering / CE)."
    },
    {
      "id": "uas_pkk_12",
      "topic": "Modul 3: 18 Dasar Ilmu Rumpun Keilmuan Komputer",
      "question": "Dalam 18 dasar ilmu rumpun keilmuan komputer (APTIKOM / ACM-IEEE), kajian mengenai teori graf, logika, probabilitas, dan kombinatorik termasuk dalam area...",
      "options": [
        "Algorithm and Complexity (AL)",
        "Information Management (IM)",
        "Discrete Structures (DS)",
        "Computational Science (CN)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n• Discrete Structures (DS): Teori graf, logika, probabilitas, kombinatorik.\n• Algorithm and Complexity (AL): Analisis & desain algoritma.\n• Computational Science (CN): Komputasi untuk disiplin ilmiah lain.\n\n🎯 Jawaban Akhir:\nDiscrete Structures (DS)."
    },
    {
      "id": "uas_pkk_13",
      "topic": "Modul 3: Struktur BoK Computer Science",
      "question": "Dalam struktur BoK Computer Science, struktur data yang bekerja dengan prinsip LIFO (Last-In, First-Out) dan struktur data yang bekerja dengan prinsip FIFO (First-In, First-Out) secara berurutan adalah...",
      "options": [
        "Queue dan Stack",
        "Stack dan Queue",
        "Tree dan Graph",
        "Heap dan Hash Table"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• Stack menggunakan prinsip LIFO (yang terakhir masuk, pertama keluar).\n• Queue menggunakan prinsip FIFO (yang pertama masuk, pertama keluar).\n\n🎯 Jawaban Akhir:\nStack dan Queue."
    },
    {
      "id": "uas_pkk_14",
      "topic": "Modul 4: WEF Future of Jobs Report 2025",
      "question": "Menurut WEF Future of Jobs Report 2025, tiga keterampilan dengan pertumbuhan tercepat hingga tahun 2030 secara berurutan di peringkat teratas adalah...",
      "options": [
        "AI and big data, Networks and cybersecurity, Technological literacy",
        "Manual dexterity, Accounting, Data entry",
        "Graphic design, Public speaking, Typing speed",
        "Project management, Hardware repair, Sales"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nTop 3 Fastest Growing Skills by 2030 (WEF 2025): (1) AI and big data; (2) Networks and cybersecurity; (3) Technological literacy.\n\n🎯 Jawaban Akhir:\nAI and big data, Networks and cybersecurity, Technological literacy."
    },
    {
      "id": "uas_pkk_15",
      "topic": "Modul 4: Kerangka Keterampilan Abad 21 (Lee Crockett)",
      "question": "Dalam kerangka keterampilan Abad 21 oleh Lee Crockett (2011), yang termasuk dalam kategori Life Skills (FLIPS) adalah...",
      "options": [
        "Critical Thinking, Creativity, Collaboration, Communication",
        "Information, Media, Technology",
        "Flexibility, Leadership, Initiative, Productivity, Social Skills",
        "Algorithm, Coding, Debugging, Testing"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n• Learning Skills (4C): Critical Thinking, Creativity, Collaboration, Communication.\n• Literacy Skills (IMT): Information, Media, Technology.\n• Life Skills (FLIPS): Flexibility, Leadership, Initiative, Productivity, Social Skills.\n\n🎯 Jawaban Akhir:\nFlexibility, Leadership, Initiative, Productivity, Social Skills."
    },
    {
      "id": "uas_pkk_16",
      "topic": "Modul 4: Klasifikasi Kegiatan Mahasiswa",
      "question": "Seorang mahasiswa mengikuti kepanitiaan lomba IT nasional di himpunan mahasiswa dan menjadi relawan (volunteer) mengajar literasi digital. Kegiatan ini tidak masuk SKS tetapi dihitung dalam Satuan Kredit Mahasiswa (SKM), sehingga diklasifikasikan sebagai kegiatan...",
      "options": [
        "Kurikuler",
        "Ko-Kurikuler",
        "Ekstra-Kurikuler",
        "Student Enrichment (MBKM)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n• Kurikuler: wajib dalam kurikulum formal (kuliah, praktikum, skripsi, MBKM).\n• Ko-Kurikuler: pengayaan terkait materi kuliah (kunjungan industri, seminar).\n• Ekstra-Kurikuler: di luar kurikulum, tidak masuk SKS tapi dihitung di SKM (BEM, UKM, kepanitiaan, volunteer).\n\n🎯 Jawaban Akhir:\nEkstra-Kurikuler."
    },
    {
      "id": "uas_pkk_17",
      "topic": "Modul 5: Perbandingan 4 Pola Pikir",
      "question": "Sebuah perusahaan mengalami penurunan performa aplikasi. Tim teknis tidak langsung menyalahkan programmer, melainkan menelusuri bagaimana alur deployment, komunikasi tim QA, dan beban server saling memengaruhi dalam satu kesatuan. Pola pikir yang digunakan tim tersebut adalah...",
      "options": [
        "Systems Thinking",
        "Analytical Thinking",
        "Critical Thinking",
        "Linear Thinking"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nSystems Thinking ('How are things connected?') melihat masalah sebagai bagian dari keseluruhan sistem yang saling terhubung dan memperbaiki struktur sistem daripada menyalahkan individu.\n\n🎯 Jawaban Akhir:\nSystems Thinking."
    },
    {
      "id": "uas_pkk_18",
      "topic": "Modul 5: Iceberg Model (Systems Thinking)",
      "question": "Dalam Model Gunung Es (Iceberg Model) pada Systems Thinking, lapisan terdalam yang memiliki daya ungkit (leverage) paling besar untuk mengubah sistem adalah...",
      "options": [
        "Event (Peristiwa)",
        "Pattern (Pola)",
        "System Structure (Struktur Sistem)",
        "Mental Model (Model Mental)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep:\n4 lapisan Iceberg Model dari permukaan ke dalam: Event (Peristiwa) → Pattern (Pola) → System Structure (Struktur Sistem) → Mental Model (Model Mental - daya ungkit terbesar).\n\n🎯 Jawaban Akhir:\nMental Model (Model Mental)."
    },
    {
      "id": "uas_pkk_19",
      "topic": "Modul 5: System Archetypes (Senge, 2006)",
      "question": "Sebuah tim IT terus-menerus melakukan hotfix cepat tanpa memperbaiki akar kode (technical debt), sehingga masalah yang sama terus berulang bahkan semakin parah di kemudian hari. Pola ini dalam System Archetypes disebut...",
      "options": [
        "Limits to Growth",
        "Fixes that Fail",
        "Balancing Loop",
        "Positive Feedback"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• Fixes that Fail: solusi cepat yang memicu masalah baru/lebih besar.\n• Limits to Growth: pertumbuhan tertahan kendala tersembunyi.\n• Shifting the Burden: solusi sementara membuat solusi mendasar terlupakan.\n\n🎯 Jawaban Akhir:\nFixes that Fail."
    },
    {
      "id": "uas_pkk_20",
      "topic": "Modul 5: Sistem Berpikir Kahneman & Bias Kognitif",
      "question": "Ketika membaca berita teknologi, seseorang hanya mencari artikel yang mendukung pendapatnya sendiri dan mengabaikan bukti yang bertentangan. Dalam Critical Thinking, bias kognitif ini disebut...",
      "options": [
        "Anchoring bias",
        "Availability bias",
        "Confirmation bias",
        "Bandwagon effect"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nConfirmation bias adalah kecenderungan mencari, menafsirkan, dan mengingat informasi yang hanya mendukung keyakinan awal seseorang.\n\n🎯 Jawaban Akhir:\nConfirmation bias."
    },
    {
      "id": "uas_pkk_21",
      "topic": "Modul 5: Uji CRAAP",
      "question": "Dalam mengevaluasi kredibilitas sebuah artikel riset menggunakan uji CRAAP, aspek yang memeriksa apakah penulis memiliki keahlian/kredensial di bidangnya adalah...",
      "options": [
        "Currency",
        "Relevance",
        "Authority",
        "Purpose"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nUji CRAAP: Currency (kebaruan), Relevance (relevansi), Authority (otoritas/kredensial penulis), Accuracy (akurasi/bukti), Purpose (tujuan).\n\n🎯 Jawaban Akhir:\nAuthority."
    },
    {
      "id": "uas_pkk_22",
      "topic": "Modul 5: 4 Pilar Computational Thinking",
      "question": "Saat merancang aplikasi peta digital, pengembang hanya menampilkan jalan raya, gedung utama, dan halte, sambil menyembunyikan detail warna cat rumah atau jumlah pohon di trotoar. Pilar Computational Thinking yang diterapkan adalah...",
      "options": [
        "Decomposition",
        "Pattern Recognition",
        "Abstraction",
        "Algorithm Design"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nAbstraction adalah menyaring informasi penting dan mengabaikan detail yang tidak relevan untuk menyederhanakan masalah.\n\n🎯 Jawaban Akhir:\nAbstraction."
    },
    {
      "id": "uas_pkk_23",
      "topic": "Modul 6: Mekanisme Search Engine vs GenAI",
      "question": "Mengapa Generative AI (LLM) dapat mengalami 'Hallucination' seperti mengarang nomor DOI atau referensi jurnal fiktif?",
      "options": [
        "Karena LLM bekerja dengan memprediksi token/kata berikutnya yang paling mungkin secara statistik, bukan mengambil fakta langsung dari sumber terverifikasi",
        "Karena LLM selalu terhubung ke dark web",
        "Karena LLM hanya bisa membaca gambar, bukan teks",
        "Karena komputer kekurangan RAM saat menjalankan browser"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nGenerative AI bekerja dengan memprediksi token berikutnya yang paling mungkin berdasarkan data latih dan prompt—menghasilkan jawaban yang 'paling mungkin', bukan 'pasti benar'.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "uas_pkk_24",
      "topic": "Modul 6: Framework Prompt TASK",
      "question": "Dalam menyusun prompt AI menggunakan framework TASK, huruf 'S' merujuk pada...",
      "options": [
        "System (sistem operasi yang digunakan)",
        "Specification (format output, batasan, dan detail)",
        "Source (sumber data rahasia)",
        "Speed (kecepatan respons AI)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nFramework Prompt TASK: Task (tugas spesifik), Audience (target pengguna), Specification (format, batasan, detail), dan Key criteria (kriteria hasil baik).\n\n🎯 Jawaban Akhir:\nSpecification (format output, batasan, dan detail)."
    },
    {
      "id": "uas_pkk_25",
      "topic": "Modul 6: Alur Verifikasi SIFT & 5 Langkah",
      "question": "Metode verifikasi informasi digital yang terdiri dari langkah Stop, Investigate, Find, dan Trace dikenal dengan istilah...",
      "options": [
        "CRAAP",
        "SIFT",
        "PFR",
        "TASK"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nSIFT adalah metode verifikasi informasi: Stop (berhenti sejenak), Investigate the source, Find better coverage, Trace claims to original context.\n\n🎯 Jawaban Akhir:\nSIFT."
    },
    {
      "id": "uas_pkk_26",
      "topic": "Modul 6: Etika GenAI Akademik (Kemendikbudristek 2024)",
      "question": "Manakah di antara tindakan berikut yang termasuk dalam kategori AI Assistance (penggunaan AI yang sehat dan etis) di lingkungan akademik?",
      "options": [
        "Menyalin kode program hasil AI mentah-mentah tanpa memahami alur logikanya",
        "Mengunggah soal ujian rahasia atau data pribadi mahasiswa lain ke layanan AI publik",
        "Menggunakan AI untuk brainstorming ide dan debugging sambil tetap memahami setiap baris kode serta menyertakan disclosure",
        "Mengutip daftar pustaka yang dihasilkan AI tanpa memeriksa keasliannya"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nAI Assistance (Sehat): brainstorming, tutor memahami konsep, latihan soal, memperbaiki tata bahasa, debugging dengan tetap memahami setiap baris kode, serta menyertakan pernyataan pengungkapan (disclosure).\n\n🎯 Jawaban Akhir:\nOpsi C."
    },
    {
      "id": "uas_pkk_27",
      "topic": "Modul 7: UU ITE (UU No. 1 Tahun 2024)",
      "question": "Seseorang membuat video deepfake wajah pejabat untuk menipu korban agar mentransfer uang, sehingga data elektronik dimanipulasi agar seolah-olah otentik. Dalam UU No. 1 Tahun 2024, perbuatan ini diatur dalam...",
      "options": [
        "Pasal 27A (Pencemaran nama baik)",
        "Pasal 35 jo 51(1) (Manipulasi data agar dianggap otentik, maks. 12 th / Rp12 M)",
        "Pasal 27(2) (Judi online)",
        "Pasal 28(2) (Ujaran kebencian SARA)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPasal 35 jo 51(1) UU ITE mengatur manipulasi/penciptaan/perubahan data elektronik agar dianggap sebagai data yang otentik (misalnya deepfake penipuan), dengan ancaman maksimal 12 tahun penjara dan/atau denda Rp12 Miliar.\n\n🎯 Jawaban Akhir:\nPasal 35 jo 51(1) (Manipulasi data agar dianggap otentik, maks. 12 th / Rp12 M)."
    },
    {
      "id": "uas_pkk_28",
      "topic": "Modul 7: Putusan MK 29 April 2025",
      "question": "Berdasarkan Putusan MK No. 105/PUU-XXII/2024 terkait Pasal 27A UU ITE (pencemaran nama baik), pihak yang dapat menjadi pelapor sebagai 'orang lain' adalah...",
      "options": [
        "Lembaga pemerintah dan kementerian",
        "Korporasi atau perusahaan swasta besar",
        "Individu atau perseorangan saja",
        "Organisasi profesi atau jabatan tertentu"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nPutusan MK No. 105/PUU-XXII/2024 memaknai 'orang lain' pada Ps. 27A hanya untuk individu/perseorangan. Lembaga pemerintah, korporasi, profesi, atau jabatan tidak bisa melapor pencemaran nama baik menggunakan pasal ini.\n\n🎯 Jawaban Akhir:\nIndividu atau perseorangan saja."
    },
    {
      "id": "uas_pkk_29",
      "topic": "Modul 7: Putusan MK No. 115/PUU-XXII/2024 & PP Tunas",
      "question": "PP No. 17 Tahun 2025 ('PP Tunas') yang mulai berlaku pada 28 Maret 2026 mengatur tentang...",
      "options": [
        "Pembatasan akses anak usia di bawah 16 tahun ke platform digital berisiko tinggi",
        "Pajak penghasilan bagi kreator konten di media sosial",
        "Kewajiban penggunaan server lokal untuk seluruh startup di Indonesia",
        "Penghapusan seluruh akun media sosial anonim"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nPP No. 17 Tahun 2025 ('PP Tunas') berlaku 28 Maret 2026 dan mengatur pembatasan akses anak usia <16 tahun ke platform digital berisiko tinggi.\n\n🎯 Jawaban Akhir:\nPembatasan akses anak usia di bawah 16 tahun ke platform digital berisiko tinggi."
    },
    {
      "id": "uas_pkk_30",
      "topic": "Modul 7: UU No. 27 Tahun 2022 (UU PDP)",
      "question": "Menurut Pasal 4 UU PDP, manakah di bawah ini yang termasuk dalam kategori Data Pribadi Spesifik (Sensitif)?",
      "options": [
        "Nama lengkap, jenis kelamin, dan kewarganegaraan",
        "Data biometrik (sidik jari/wajah), data kesehatan, catatan kejahatan, dan data keuangan pribadi",
        "Alamat email kantor dan nomor ekstensi telepon perusahaan",
        "Hobi dan daftar film favorit di aplikasi streaming"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPasal 4 UU PDP membagi data pribadi menjadi:\n• Umum: nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan.\n• Spesifik (Sensitif): data kesehatan, biometrik, genetika, catatan kejahatan, data anak, dan data keuangan pribadi.\n\n🎯 Jawaban Akhir:\nData biometrik (sidik jari/wajah), data kesehatan, catatan kejahatan, dan data keuangan pribadi."
    },
    {
      "id": "uas_pkk_31",
      "topic": "Modul 7: Kewajiban Pengendali Data (UU PDP)",
      "question": "Jika terjadi kebocoran data pribadi pada suatu sistem perusahaan, berdasarkan Pasal 46 UU PDP, pengendali data wajib menyampaikan pemberitahuan tertulis paling lambat...",
      "options": [
        "1 × 24 jam",
        "3 × 24 jam",
        "7 × 24 jam",
        "30 hari kerja"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nPasal 46 UU PDP mewajibkan Pengendali Data Pribadi memberikan notifikasi kebocoran data maksimal 3 × 24 jam.\n\n🎯 Jawaban Akhir:\n3 × 24 jam."
    },
    {
      "id": "uas_pkk_32",
      "topic": "Modul 7: Social Engineering & Serangan Siber",
      "question": "Pelaku penipuan menempelkan stiker QRIS palsu di atas stiker QRIS asli milik pedagang untuk mengalihkan dana pembayaran korban. Teknik serangan social engineering ini disebut...",
      "options": [
        "Vishing",
        "Smishing",
        "Quishing",
        "Tailgating"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\n• Quishing: phishing menggunakan QR Code palsu.\n• Vishing: via telepon (voice).\n• Smishing: via SMS.\n• Tailgating: mengikuti orang berwenang masuk ke area terbatas fisik.\n\n🎯 Jawaban Akhir:\nQuishing."
    },
    {
      "id": "uas_pkk_33",
      "topic": "Modul 7: Kanal Pelaporan Resmi Indonesia",
      "question": "Jika seseorang menjadi korban penipuan transaksi keuangan/rekening bank secara daring, kanal pelaporan resmi di Indonesia yang tepat untuk dituju adalah...",
      "options": [
        "IASC – OJK (iasc.ojk.go.id)",
        "Aduan Konten Komdigi (aduankonten.id)",
        "LMS BRONE UB",
        "SWEBOK IEEE"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nKanal pelaporan resmi:\n• Penipuan transaksi keuangan/rekening: IASC – OJK (iasc.ojk.go.id).\n• Pinjol/investasi ilegal: Satgas PASTI / OJK (157).\n• Konten negatif/hoaks/judol: Komdigi (aduankonten.id).\n• Tindak pidana siber: Dittipidsiber Bareskrim Polri (patrolisiber.id).\n\n🎯 Jawaban Akhir:\nIASC – OJK (iasc.ojk.go.id)."
    },
    {
      "id": "uas_pkk_34",
      "topic": "Modul 8: AI & RAG",
      "question": "Teknik pada sistem AI yang menghubungkan Large Language Model (LLM) dengan basis data eksternal/dokumen terbaru untuk mengurangi halusinasi dan memberikan jawaban berbasis referensi spesifik disebut...",
      "options": [
        "RAG (Retrieval Augmented Generation)",
        "Overfitting",
        "Tokenization",
        "Brute Force"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nRAG (Retrieval Augmented Generation) mengambil dokumen relevan dari basis data (sering menggunakan Vector DB) lalu menyertakannya ke prompt LLM agar jawaban akurat dan kontekstual.\n\n🎯 Jawaban Akhir:\nRAG (Retrieval Augmented Generation)."
    },
    {
      "id": "uas_pkk_35",
      "topic": "Modul 8: Hirarki Data & Analytics",
      "question": "Urutan hirarki pengolahan data hingga menjadi keputusan bisnis yang tepat pada modul Data & Intelligent Analytics adalah...",
      "options": [
        "Information → Data → Decision → Insight → Intelligence",
        "Data → Information → Insight → Intelligence → Decision",
        "Decision → Intelligence → Data → Information → Insight",
        "Data → Decision → Insight → Information → Intelligence"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nHirarki pengolahan data: Data → Information → Insight → Intelligence → Decision.\n\n🎯 Jawaban Akhir:\nData → Information → Insight → Intelligence → Decision."
    },
    {
      "id": "uas_pkk_36",
      "topic": "Modul 8: Digital Twin",
      "question": "Sebuah pabrik manufaktur membuat replika virtual real-time dari mesin produksinya menggunakan data sensor IoT dan pemodelan 3D untuk memantau, menyimulasikan, dan memprediksi kerusakan sebelum terjadi. Teknologi ini disebut...",
      "options": [
        "Digital Twin",
        "Blockchain Ledger",
        "Quantum Entanglement",
        "Serverless Computing"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nDigital Twin adalah representasi virtual real-time dari objek/sistem fisik untuk Monitor, Simulate, Predict, dan Optimize berbasis IoT/Sensor dan simulasi 3D.\n\n🎯 Jawaban Akhir:\nDigital Twin."
    },
    {
      "id": "uas_pkk_37",
      "topic": "Modul 8: Quantum Computing",
      "question": "Dalam komputasi kuantum, kemampuan Qubit untuk berada dalam keadaan 0 dan 1 secara bersamaan sebelum diukur disebut...",
      "options": [
        "Entanglement",
        "Superposition",
        "Interference",
        "Decoherence"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• Superposition: Qubit berada dalam keadaan 0 dan 1 bersamaan.\n• Entanglement: keterhubungan antar-qubit jarak jauh.\n• Interference: memperkuat probabilitas solusi yang benar.\n• Decoherence: gangguan/noise yang merusak keadaan kuantum.\n\n🎯 Jawaban Akhir:\nSuperposition."
    },
    {
      "id": "uas_pkk_38",
      "topic": "Modul 8: Blockchain & Decentralized Technology",
      "question": "Keunggulan utama teknologi Blockchain sebagai distributed ledger yang menghilangkan single point of failure adalah sifat datanya yang...",
      "options": [
        "Mudah dihapus oleh admin tunggal kapan saja",
        "Transparan dan immutable (tidak dapat diubah sembarangan setelah tercatat)",
        "Hanya bisa diakses secara offline tanpa jaringan",
        "Tidak membutuhkan kriptografi sama sekali"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nBlockchain adalah distributed ledger yang transparan dan immutable (tidak dapat diubah/dihapus sepihak), sehingga menghilangkan ketergantungan pada satu titik kegagalan (single point of failure).\n\n🎯 Jawaban Akhir:\nTransparan dan immutable (tidak dapat diubah sembarangan setelah tercatat)."
    },
    {
      "id": "uas_pkk_39",
      "topic": "Modul 8: Dampak Teknologi pada Pekerjaan",
      "question": "Seorang programmer menggunakan asisten AI untuk mempercepat penulisan boilerplate code dan unit test, sementara ia tetap merancang arsitektur dan memvalidasi logika. Pola dampak teknologi ini termasuk...",
      "options": [
        "Job Replacement",
        "Job Augmentation",
        "Job Elimination",
        "Job Outsourcing"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n3 Pola Dampak Teknologi:\n• Job Replacement: penggantian pekerjaan rutin.\n• Job Augmentation: kolaborasi manusia + AI untuk meningkatkan produktivitas.\n• Job Creation: munculnya profesi baru.\n\n🎯 Jawaban Akhir:\nJob Augmentation."
    },
    {
      "id": "uas_pkk_40",
      "topic": "Modul 8: Formula Future Employability",
      "question": "Formula daya saing lulusan bidang komputasi (Future Employability) yang tepat adalah...",
      "options": [
        "Hanya menguasai satu bahasa pemrograman tanpa softskill",
        "Computing Foundation + Emerging Technology + Domain Knowledge + Human Skills + Portfolio",
        "Nilai IPK sempurna tanpa pengalaman proyek atau portofolio",
        "Menghafal seluruh sintaks tanpa memahami konsep"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nFuture Employability = Computing Foundation + Emerging Technology + Domain Knowledge + Human Skills + Portfolio.\n\n🎯 Jawaban Akhir:\nComputing Foundation + Emerging Technology + Domain Knowledge + Human Skills + Portfolio."
    },
    {
      "id": "uas_pkk_41",
      "topic": "Modul 9: Fast Learner vs Passive Learner",
      "question": "Ciri utama seorang 'Fast Learner' (pembelajar efektif) saat mempelajari teknologi baru adalah...",
      "options": [
        "Hanya menonton video tutorial berjam-jam tanpa pernah mencoba menulis kode",
        "Menunggu instruksi detail dari dosen sebelum berani mencoba",
        "Menetapkan tujuan jelas, bereksperimen langsung, membangun proyek nyata, dan aktif meminta feedback",
        "Menghafal dokumentasi tanpa mempraktikkannya"
      ],
      "correct": 2,
      "explanation": "📌 Konsep:\nFast learner menetapkan tujuan jelas, bereksperimen langsung, membuat proyek, dan meminta feedback. Sebaliknya, passive learner hanya menonton tutorial dan menunggu instruksi.\n\n🎯 Jawaban Akhir:\nMenetapkan tujuan jelas, bereksperimen langsung, membangun proyek nyata, dan aktif meminta feedback."
    },
    {
      "id": "uas_pkk_42",
      "topic": "Modul 9: Learning-to-Project Journey",
      "question": "Urutan tahapan Learning-to-Project Journey yang benar untuk menghasilkan karya yang diakui industri adalah...",
      "options": [
        "Learn → Practice → Build → Document → Showcase",
        "Showcase → Learn → Practice → Build → Document",
        "Build → Showcase → Learn → Document → Practice",
        "Document → Practice → Learn → Showcase → Build"
      ],
      "correct": 0,
      "explanation": "📌 Konsep:\nLearning-to-Project Journey: Learn (Tutorial) → Practice (Latihan) → Build (Project) → Document (Portofolio) → Showcase (Dampak Nyata).\n\n🎯 Jawaban Akhir:\nLearn → Practice → Build → Document → Showcase."
    },
    {
      "id": "uas_pkk_43",
      "topic": "Modul 9: Certificate vs Certification",
      "question": "Perbedaan mendasar antara Certificate dan Certification dalam kredensial profesional adalah...",
      "options": [
        "Certificate diperoleh melalui ujian terstandar industri dan punya masa berlaku, sedangkan Certification hanya bukti hadir",
        "Certificate adalah bukti administratif penyelesaian kursus (Certificate of Completion), sedangkan Certification adalah pengakuan kompetensi resmi terstandar industri melalui ujian tervalidasi dan memiliki masa berlaku",
        "Keduanya sama persis dan tidak ada perbedaan di mata rekruter",
        "Certification tidak memerlukan ujian, cukup menonton video"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\n• Certificate: bukti administratif penyelesaian kursus/pelatihan.\n• Certification: pengakuan kompetensi resmi terstandar industri melalui ujian tervalidasi dan memiliki masa berlaku (contoh: AWS Certification, Cisco CCNA, CompTIA Security+).\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_pkk_44",
      "topic": "Modul 9: Sinergi 3 Pilar Personal Branding",
      "question": "Tiga pilar utama personal branding digital bagi mahasiswa/profesional bidang IT yang saling bersinergi adalah...",
      "options": [
        "TikTok, Instagram, dan WhatsApp Status",
        "LinkedIn (profil & jejaring), GitHub (repositori kode & kolaborasi), dan Digital Portfolio (website karya & studi kasus)",
        "Kartu Nama Fisik, Brosur, dan Iklan Koran",
        "Email pribadi, Forum anonim, dan Cloud Drive tertutup"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nSinergi 3 Pilar Personal Branding: LinkedIn (profil & jejaring profesional) + GitHub (repositori kode & kolaborasi) + Digital Portfolio (website karya & studi kasus).\n\n🎯 Jawaban Akhir:\nLinkedIn (profil & jejaring), GitHub (repositori kode & kolaborasi), dan Digital Portfolio (website karya & studi kasus)."
    },
    {
      "id": "uas_pkk_45",
      "topic": "Modul 9: 4-Year Lifelong Learning Roadmap",
      "question": "Dalam 4-Year Lifelong Learning Roadmap FILKOM UB, fokus utama mahasiswa pada Tahun ke-3 (Apply) adalah...",
      "options": [
        "Eksplorasi minat awal dan membangun kebiasaan belajar mandiri",
        "Mengikuti magang/riset/proyek industri, meraih sertifikasi level Professional/Specialization, dan memperluas jejaring",
        "Baru mulai mengenal apa itu algoritma dan pemrograman dasar",
        "Menyelesaikan seluruh mata kuliah tanpa mengikuti kegiatan industri"
      ],
      "correct": 1,
      "explanation": "📌 Konsep:\nRoadmap 4 Tahun:\n• Tahun 1 (Foundation): eksplorasi & dasar keilmuan.\n• Tahun 2 (Deepen): spesialisasi, sertifikasi awal, proyek, hackathon.\n• Tahun 3 (Apply): magang/riset/proyek industri, sertifikasi Professional/Specialization, jejaring.\n• Tahun 4 (Accelerate): Capstone/Final Project, portofolio & transisi karier.\n\n🎯 Jawaban Akhir:\nMengikuti magang/riset/proyek industri, meraih sertifikasi level Professional/Specialization, dan memperluas jejaring."
    }
  ]
};
export const MODULE_NAMES = {
  "sejarah_jaringan": "1. Fondasi Komputer, Jaringan & Keamanan",
  "uas_pkk": "🎓 Prediksi UAS PKK (45 Soal - Modul 1 s.d. 9)"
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
