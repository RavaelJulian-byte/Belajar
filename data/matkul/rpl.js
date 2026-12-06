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
      "explanation": "📌 Konsep Kilat:\n• <<include>> : Kebutuhan MUTLAK / WAJIB (contoh: Use Case 'Transfer Uang' <<include>> 'Verifikasi PIN').\n• <<extend>> : Kebutuhan OPSIONAL / TAMBAHAN yang hanya jalan jika kondisi khusus terpenuhi (contoh: Use Case 'Pesan Makanan' <<extend>> 'Pakai Voucher Diskon').\n\n🎯 Jawaban Akhir:\nUse Case B merupakan bagian mutlak yang WAJIB selalu dieksekusi setiap kali Use Case A dijalankan."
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
      "explanation": "📌 Konsep Kilat:\n• Fungsional: Menjelaskan APA yang bisa dilakukan sistem (fitur: login, cetak PDF, ubah password).\n• Non-Fungsional: Menjelaskan BAGAIMANA sistem beroperasi (kualitas: kecepatan respons, keamanan, keandalan, skalabilitas).\n\n🎯 Jawaban Akhir:\nSistem harus mampu merespons pencarian data dalam waktu kurang dari 2 detik saat diakses oleh 10.000 pengguna secara bersamaan."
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
  ],
  "uas_rpl": [
    // ==================== PEKAN 9 SESI A: IMPLEMENTASI PERANGKAT LUNAK (1 - 10) ====================
    {
      "id": "uas_rpl_1",
      "topic": "Pekan 9a · Posisi & Sifat Tahap Implementasi",
      "question": "Dalam SDLC, tahap implementasi berada tepat setelah perancangan dan sebelum pengujian. Pernyataan manakah yang PALING TEPAT menggambarkan dinamika nyata antara perancangan dan implementasi menurut materi Pekan 9a?",
      "options": [
        "Perancangan harus dibekukan total sebelum satu baris kode pun ditulis agar tidak terjadi ketidaksesuaian",
        "Perancangan dan implementasi sering berjalan bergantian karena saat menulis kode, pengembang bisa menemukan bagian rancangan yang perlu diperbaiki",
        "Tahap implementasi hanya berupa penerjemahan mekanis rancangan menjadi kode tanpa pernah menyentuh keputusan struktur",
        "Implementasi baru dapat dinyatakan selesai setelah seluruh aktivitas pemeliharaan pasca-rilis dihentikan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nImplementasi adalah kegiatan mewujudkan rancangan menjadi program yang dapat dijalankan. Dalam praktik (Sommerville Bab 7), perancangan dan implementasi sering berjalan bergantian karena saat menulis kode, pengembang kadang menemukan bagian rancangan yang perlu diperbaiki.\n\n🎯 Jawaban Akhir:\nPerancangan dan implementasi sering berjalan bergantian karena saat menulis kode, pengembang bisa menemukan bagian rancangan yang perlu diperbaiki."
    },
    {
      "id": "uas_rpl_2",
      "topic": "Pekan 9a · Penelusuran Komponen ke Kode",
      "question": "Perhatikan potongan pseudocode komponen Penjadwalan di bawah ini. Pemanggilan `penyimpanan.ambilJadwal(...)` pada baris tersebut mencerminkan prinsip rancangan apa?",
      "code": "// Komponen Penjadwalan (menjawab KF-02)\nfungsi cekBentrok(pengajuan):\n  jadwal = penyimpanan.ambilJadwal(pengajuan.ruang, pengajuan.tanggal)\n  untuk setiap acara dalam jadwal:\n    jika waktuTumpangTindih(acara, pengajuan):\n      kembalikan \"BENTROK\"\n  kembalikan \"AMAN\"",
      "options": [
        "Tight coupling, karena Penjadwalan langsung mengakses struktur tabel basis data",
        "Low cohesion, karena satu fungsi menangani tampilan sekaligus koneksi jaringan",
        "Coupling longgar (loose coupling), karena komponen Penjadwalan memanggil komponen Penyimpanan lewat antarmukanya",
        "Overloading konstruktor, karena fungsi cekBentrok mengembalikan dua tipe nilai berbeda"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nKomponen Penjadwalan tidak membaca langsung isi file atau tabel SQL milik Penyimpanan, melainkan memanggil kontrak antarmuka `penyimpanan.ambilJadwal(...)`. Ini menciptakan ketergantungan minimal (coupling longgar) dan menjaga keterlusuran dari KF-02 -> Komponen -> Antarmuka -> Kode.\n\n🎯 Jawaban Akhir:\nCoupling longgar (loose coupling), karena komponen Penjadwalan memanggil komponen Penyimpanan lewat antarmukanya."
    },
    {
      "id": "uas_rpl_3",
      "topic": "Pekan 9a · Persoalan Implementasi (Sommerville 7.3)",
      "question": "Selain menulis kode dan melakukan debugging, Sommerville menyoroti tiga persoalan implementasi yang jarang dibahas di buku pemrograman dasar namun sering membuat proyek tim tersendat. Ketiga persoalan tersebut adalah...",
      "options": [
        "Pemilihan warna antarmuka, pembuatan ikon aplikasi, dan penulisan brosur pemasaran",
        "Memakai ulang (reuse), manajemen konfigurasi, dan pengembangan host–target",
        "Normalisasi basis data ke BCNF, penulisan query JOIN, dan pengindeksan B-Tree",
        "Penyusunan jadwal wawancara pengguna, riset kompetitor, dan perhitungan ROI proyek"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMenurut Sommerville Bab 7.3 (Implementation issues), persoalan penting selain koding & debugging adalah:\n1. Memakai ulang (reuse)\n2. Manajemen konfigurasi (mengelola versi kode di tim)\n3. Pengembangan host–target (kode ditulis di komputer host, dijalankan di server target).\n\n🎯 Jawaban Akhir:\nMemakai ulang (reuse), manajemen konfigurasi, dan pengembangan host–target."
    },
    {
      "id": "uas_rpl_4",
      "topic": "Pekan 9a · Tingkatan Software Reuse",
      "question": "Tim pengembang sistem peminjaman ruang memutuskan untuk memakai pustaka (library) siap pakai guna mengirim email notifikasi dan komponen kalender siap pakai di halaman web. Berturut-turut, kedua keputusan tersebut termasuk tingkat reuse...",
      "options": [
        "Tingkat abstraksi dan tingkat sistem",
        "Tingkat objek dan tingkat komponen",
        "Tingkat komponen dan tingkat abstraksi",
        "Tingkat sistem dan tingkat objek"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nEmpat tingkat pemakaian ulang (Sommerville 7.3.1):\n• Abstraksi: ide rancangan / design pattern.\n• Objek: memakai pustaka (library), misal library kirim email.\n• Komponen: memakai komponen siap pakai, misal widget kalender web.\n• Sistem: memakai aplikasi utuh, misal layanan email kampus.\n\n🎯 Jawaban Akhir:\nTingkat objek dan tingkat komponen."
    },
    {
      "id": "uas_rpl_5",
      "topic": "Pekan 9a · Trade-off Biaya Pemakaian Ulang (Reuse)",
      "question": "Meskipun software reuse mempercepat pengerjaan karena bagian tersebut sudah teruji oleh banyak pengguna, ada 'biaya' atau konsekuensi yang harus dipertimbangkan tim pengembang, yaitu...",
      "options": [
        "Kode tidak dapat dikelola menggunakan version control seperti Git",
        "Waktu untuk mencari dan memahami komponen, perlunya penyesuaian, serta ketergantungan pada pihak lain",
        "Hilangnya kemungkinan menerapkan coupling longgar antar-modul aplikasi",
        "Ukuran kode sumber aplikasi membengkak sehingga tidak bisa dijalankan di peramban"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nUntung reuse: lebih cepat selesai & sudah teruji. Biaya/risiko reuse: butuh waktu mencari & memahami dokumentasi, perlu disesuaikan dengan kebutuhan sistem, dan menciptakan ketergantungan pada pembuat/pihak lain.\n\n🎯 Jawaban Akhir:\nWaktu untuk mencari dan memahami komponen, perlunya penyesuaian, serta ketergantungan pada pihak lain."
    },
    {
      "id": "uas_rpl_6",
      "topic": "Pekan 9a · Kriteria Pemilihan Teknologi (Traceability)",
      "question": "Dalam kasus sistem peminjaman ruang, tim mahasiswa memilih satu bahasa pemrograman web yang sudah mereka kuasai daripada bahasa baru yang sedang populer, serta memilih perangkat lunak open source karena anggaran fakultas terbatas. Keputusan tersebut secara berurutan didasarkan pada kriteria...",
      "options": [
        "Jenis aplikasi dan pustaka komunitas",
        "Kemampuan tim dan biaya serta dukungan",
        "Lingkungan target dan kebutuhan non-fungsional",
        "Standar penulisan kode dan manajemen perubahan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSetiap keputusan teknologi harus tertelusur dari kebutuhan/keadaan proyek, bukan selera:\n• Menguasai bahasa tertentu -> Kemampuan tim (mempercepat kerja & kurangi bug).\n• Anggaran terbatas -> Biaya dan dukungan (open source di server kampus).\n\n🎯 Jawaban Akhir:\nKemampuan tim dan biaya serta dukungan."
    },
    {
      "id": "uas_rpl_7",
      "topic": "Pekan 9a · Kebutuhan Non-Fungsional terhadap Pilihan Implementasi",
      "question": "Pada spesifikasi tertulis kebutuhan non-fungsional KNF-01:\n\n'Penyimpanan dapat dipindah ke mesin basis data lain tanpa mengubah logika aturan penjadwalan.'\n\nLangkah implementasi yang PALING SESUAI dengan prinsip traceability adalah...",
      "options": [
        "Menulis seluruh query SQL secara langsung di dalam fungsi tampilan formulir peminjaman",
        "Menggunakan tipe data teks biasa (file .txt) agar tidak perlu memasang server basis data",
        "Mengakses data penyimpanan melalui kontrak antarmuka (interface) yang terpisah dari aturan bisnis",
        "Mengunci aplikasi hanya pada satu vendor basis data komersial agar performanya stabil"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nMengakses data lewat antarmuka (interface) membuat komponen logika bisnis tidak bergantung pada implementasi spesifik mesin basis data, sehingga mesin basis data bisa diganti tanpa merusak aturan penjadwalan (KNF-01).\n\n🎯 Jawaban Akhir:\nMengakses data penyimpanan melalui kontrak antarmuka (interface) yang terpisah dari aturan bisnis."
    },
    {
      "id": "uas_rpl_8",
      "topic": "Pekan 9a · Standar Penulisan Kode (Clean Code)",
      "question": "Perhatikan perbandingan dua potongan kode berikut. Perubahan dari versi 'Sebelum' menjadi versi 'Sesudah' menerapkan praktik standar penulisan kode berupa...",
      "code": "// Sebelum\nfungsi d(a, b):\n  x = b - a\n  jika x > 4: kembalikan 0\n\n// Sesudah\nBATAS_MAKS_JAM = 4\nfungsi durasiSah(jamMulai, jamSelesai):\n  durasi = jamSelesai - jamMulai\n  jika durasi > BATAS_MAKS_JAM: kembalikan SALAH",
      "options": [
        "Menghilangkan percabangan bersyarat agar algoritma berjalan dalam waktu konstan O(1)",
        "Penggunaan nama bermakna, pemberian nama konstanta pada angka penting, serta indentasi dan komentar yang jelas",
        "Enkapsulasi seluruh variabel lokal menjadi atribut global statis",
        "Pemecahan program menjadi arsitektur layanan mikro (microservices)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nKode lebih sering dibaca daripada ditulis. Standar penulisan kode mencakup: (1) nama bermakna (`durasiSah`, `jamMulai`), (2) angka penting/magic number diberi nama konstanta (`BATAS_MAKS_JAM`), (3) tata letak & indentasi rapi, dan (4) komentar yang menjelaskan alasan.\n\n🎯 Jawaban Akhir:\nPenggunaan nama bermakna, pemberian nama konstanta pada angka penting, serta indentasi dan komentar yang jelas."
    },
    {
      "id": "uas_rpl_9",
      "topic": "Pekan 9a · Prinsip Menulis Kode (Pressman)",
      "question": "Pressman membagi prinsip menulis kode ke dalam tiga waktu: sebelum, saat, dan sesudah kode ditulis. Aktivitas manakah yang termasuk ke dalam fase 'Sesudah menulis kode'?",
      "options": [
        "Memilih struktur data yang sesuai dan merencanakan cara mengujinya",
        "Menerapkan aturan satu fungsi satu tugas (cohesion) dan menuliskan komentar alasan logika",
        "Melakukan code review bersama rekan, menguji bagian yang baru ditulis, dan merapikan struktur tanpa mengubah perilaku (refactoring)",
        "Menentukan bahasa pemrograman dan pustaka eksternal berdasarkan anggaran proyek"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nTiga waktu prinsip coding Pressman:\n• Sebelum menulis: pahami rancangan, pilih struktur data, rencanakan uji.\n• Saat menulis: nama bermakna, satu fungsi satu tugas (cohesion), komentar alasan, ikut standar tim.\n• Sesudah menulis: tinjau bersama (code review), uji bagian baru, dan refactoring.\n\n🎯 Jawaban Akhir:\nMelakukan code review bersama rekan, menguji bagian yang baru ditulis, dan merapikan struktur tanpa mengubah perilaku (refactoring)."
    },
    {
      "id": "uas_rpl_10",
      "topic": "Pekan 9a · Pengelolaan Versi, Branch, Merge & Conflict",
      "question": "Rina mengerjakan fitur notifikasi di cabang `fitur-notifikasi`, sementara Dimas memperbaiki aturan durasi di cabang `perbaikan-durasi`.\n\nKetika keduanya menggabungkan hasil ke cabang utama (`merge`), mereka kebetulan mengubah baris kode yang sama persis. Kondisi ini disebut _____ dan harus diselesaikan dengan cara _____.",
      "options": [
        "Rollback; sistem Git otomatis menghapus perubahan milik anggota yang commit lebih belakangan",
        "Conflict; harus diperiksa dan diputuskan penyelesaiannya oleh manusia (pengembang)",
        "Defect; dibiarkan di cabang masing-masing tanpa digabungkan ke cabang utama",
        "Tagging; menaikkan nomor versi mayor dari 1.0.0 menjadi 2.0.0 secara otomatis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Branch: salinan kerja terpisah untuk satu fitur/perbaikan.\n• Merge: menyatukan hasil branch ke cabang utama.\n• Conflict: terjadi jika dua orang mengubah baris kode yang sama; Git tidak boleh menebak sembarangan, sehingga wajib diselesaikan oleh manusia.\n\n🎯 Jawaban Akhir:\nConflict; harus diperiksa dan diputuskan penyelesaiannya oleh manusia (pengembang)."
    },

    // ==================== PEKAN 9 SESI B: KONSEP DASAR PENGUJIAN (11 - 20) ====================
    {
      "id": "uas_rpl_11",
      "topic": "Pekan 9b · Biaya Perbaikan Kesalahan",
      "question": "Mengapa pengujian sebelum rilis sangat krusial bila ditinjau dari kurva biaya perbaikan kesalahan sepanjang SDLC?",
      "options": [
        "Biaya perbaikan kesalahan paling rendah justru terjadi setelah sistem dirilis ke pengguna karena pengembang sudah paham sistemnya",
        "Makin lambat sebuah kesalahan ditemukan dalam siklus hidup pengembangan, makin mahal biaya perbaikannya dan berisiko merusak kepercayaan pengguna",
        "Kesalahan di tahap kebutuhan memerlukan biaya perbaikan paling mahal dibandingkan kesalahan yang ditemukan saat produksi",
        "Tahap implementasi adalah satu-satunya tahap di mana kesalahan tidak memerlukan biaya perbaikan sama sekali"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nGrafik relatif biaya perbaikan kesalahan naik tajam dari kiri ke kanan: Kebutuhan (termurah) -> Perancangan -> Implementasi -> Pengujian -> Setelah dirilis (termahal & merusak kepercayaan pengguna).\n\n🎯 Jawaban Akhir:\nMakin lambat sebuah kesalahan ditemukan dalam siklus hidup pengembangan, makin mahal biaya perbaikannya dan berisiko merusak kepercayaan pengguna."
    },
    {
      "id": "uas_rpl_12",
      "topic": "Pekan 9b · Dua Tujuan Pengujian (Sommerville)",
      "question": "Sommerville membedakan dua tujuan utama saat menjalankan program dengan data uji buatan. Menguji kasus berikut:\n\n'Apa yang terjadi bila jam selesai diinput lebih awal dari jam mulai?'\n\ntermasuk ke dalam tujuan...",
      "options": [
        "Pengujian validasi (validation testing)",
        "Pengujian cacat (defect testing)",
        "Pemeriksaan statis (static inspection)",
        "Manajemen konfigurasi (release check)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nDua tujuan pengujian (Sommerville Bab 8):\n• Pengujian validasi: menunjukkan kepada pemesan bahwa sistem bekerja sesuai kebutuhan normal (contoh: ajukan 2 jam ruang kosong -> diterima).\n• Pengujian cacat (defect testing): mencari masukan/keadaan tidak biasa yang memicu perilaku salah (contoh: jam selesai < jam mulai).\n\n🎯 Jawaban Akhir:\nPengujian cacat (defect testing)."
    },
    {
      "id": "uas_rpl_13",
      "topic": "Pekan 9b · Batas Kemampuan Pengujian (Dijkstra)",
      "question": "Dalam pernyataan klasiknya yang dikutip oleh Sommerville (2016), Edsger Dijkstra menegaskan batas kemampuan pengujian perangkat lunak bahwa...",
      "options": [
        "Jika seluruh test case lulus pada tahap sistem, maka sistem dijamin 100% bebas dari cacat selamanya",
        "Pengujian dapat menunjukkan adanya kesalahan, tetapi tidak dapat membuktikan bahwa kesalahan tidak ada",
        "Pengujian dinamis selalu lebih unggul dan membuat inspeksi statis menjadi tidak diperlukan",
        "Semakin banyak jumlah penguji manusia, semakin kecil kemungkinan munculnya perubahan kebutuhan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nKutipan legendaris Dijkstra: 'Testing shows the presence, not the absence of bugs' — Pengujian dapat menunjukkan adanya kesalahan, tetapi tidak dapat membuktikan bahwa kesalahan tidak ada.\n\n🎯 Jawaban Akhir:\nPengujian dapat menunjukkan adanya kesalahan, tetapi tidak dapat membuktikan bahwa kesalahan tidak ada."
    },
    {
      "id": "uas_rpl_14",
      "topic": "Pekan 9b · Rantai Kesalahan, Cacat, dan Kegagalan",
      "question": "Seorang programmer salah mengira batas maksimal peminjaman 4 jam tidak termasuk rentang sah, sehingga ia menulis `jika durasi >= BATAS_MAKS_JAM: kembalikan SALAH`.\n\nAkibatnya, saat mahasiswa mengajukan peminjaman tepat 4 jam, sistem menolaknya. Ketiga hal tersebut secara berurutan merupakan...",
      "code": "fungsi durasiSah(jamMulai, jamSelesai):\n  durasi = jamSelesai - jamMulai\n  jika durasi >= BATAS_MAKS_JAM: kembalikan SALAH\n  ...",
      "options": [
        "Cacat (defect) -> Kegagalan (failure) -> Kesalahan (error)",
        "Kesalahan (error) -> Cacat (defect/bug) -> Kegagalan (failure)",
        "Kegagalan (failure) -> Kesalahan (error) -> Cacat (defect)",
        "Verifikasi -> Validasi -> Refactoring"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nRantai sebab-akibat menurut Pressman & Sommerville:\n1. Kesalahan (Error): kekeliruan manusia saat berpikir/menulis (mengira 4 jam tidak ikut).\n2. Cacat (Defect/Bug): bagian kode yang salah (`durasi >= BATAS_MAKS_JAM`).\n3. Kegagalan (Failure): perilaku salah yang tampak saat program berjalan (pengajuan 4 jam ditolak).\n\n🎯 Jawaban Akhir:\nKesalahan (error) -> Cacat (defect/bug) -> Kegagalan (failure)."
    },
    {
      "id": "uas_rpl_15",
      "topic": "Pekan 9b · Komponen Dasar Test Case",
      "question": "Dalam menyusun satu skenario pengujian (test case) yang lengkap sebelum dieksekusi, tiga komponen inti yang wajib tercantum adalah...",
      "options": [
        "Diagram kelas, jadwal Gantt chart, dan catatan rilis semantic versioning",
        "Keadaan awal (precondition), masukan (input), dan keluaran yang diharapkan (expected output)",
        "Daftar riwayat commit Git, log error produksi, dan nama bahasa pemrograman",
        "Skor cohesion modul, jumlah baris kode (LOC), dan biaya lisensi server"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTest case adalah satu skenario uji yang minimal berisi: keadaan awal, masukan, dan keluaran yang diharapkan (serta kolom acuan kebutuhan agar tertelusur). Saat dijalankan barulah ditambah kolom hasil sebenarnya dan status lulus/gagal.\n\n🎯 Jawaban Akhir:\nKeadaan awal (precondition), masukan (input), dan keluaran yang diharapkan (expected output)."
    },
    {
      "id": "uas_rpl_16",
      "topic": "Pekan 9b · Verifikasi vs Validasi (Boehm)",
      "question": "Sistem peminjaman ruang berhasil memenuhi seluruh butir kebutuhan yang tertulis dalam dokumen spesifikasi (misal `KF-01` s.d. `KF-06` berjalan sempurna).\n\nNamun, ketika dipakai petugas tata usaha, ternyata petugas butuh mencetak jadwal harian yang belum pernah dituliskan di dokumen kebutuhan. Berdasarkan definisi Boehm, kondisi ini menunjukkan sistem...",
      "options": [
        "Gagal verifikasi, tetapi lolos validasi",
        "Lolos verifikasi, tetapi gagal validasi",
        "Gagal verifikasi sekaligus gagal pada uji unit",
        "Sudah lolos keduanya karena kesalahan berasal dari pemohon"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBoehm (1979):\n• Verifikasi: 'Apakah kita membangun produk dengan benar?' (acuan: dokumen spesifikasi).\n• Validasi: 'Apakah kita membangun produk yang benar?' (acuan: kebutuhan nyata pengguna).\nJika kode patuh 100% pada spesifikasi tapi spesifikasinya kurang/keliru, sistem lolos verifikasi namun gagal validasi.\n\n🎯 Jawaban Akhir:\nLolos verifikasi, tetapi gagal validasi."
    },
    {
      "id": "uas_rpl_17",
      "topic": "Pekan 9b · Pemeriksaan Statis vs Dinamis",
      "question": "Dua rekan pengembang duduk bersama membaca baris kode `cekBentrok` tanpa menjalankan program untuk mencari kelemahan logika. Dibandingkan dengan pengujian dinamis, keunggulan pemeriksaan statis semacam ini adalah...",
      "options": [
        "Dapat langsung mengukur kecepatan waktu respons server saat diakses 200 pengguna bersamaan",
        "Dapat dilakukan sebelum program selesai dijalankan dan dapat menemukan banyak kesalahan sekaligus dalam satu sesi",
        "Otomatis memperbaiki seluruh bug sintaks pada repositori Git tanpa perlu commit baru",
        "Menggantikan seluruh kebutuhan pengujian penerimaan oleh pengguna akhir"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPemeriksaan statis (tinjauan/inspeksi/code review) dilakukan tanpa menjalankan program: bisa dikerjakan lebih awal sebelum kode lengkap dan dapat menemukan banyak kesalahan sekaligus dalam satu sesi. Namun, metrik runtime seperti waktu respons hanya bisa diukur lewat pemeriksaan dinamis.\n\n🎯 Jawaban Akhir:\nDapat dilakukan sebelum program selesai dijalankan dan dapat menemukan banyak kesalahan sekaligus dalam satu sesi."
    },
    {
      "id": "uas_rpl_18",
      "topic": "Pekan 9b · Tingkatan Pengujian (Unit, Integrasi, Sistem, Penerimaan)",
      "question": "Tim pengembang menguji apakah fungsi `cekBentrok` di komponen Penjadwalan dapat memanggil dan membaca jadwal ruang dengan benar dari komponen Penyimpanan. Pengujian ini berada pada tingkat...",
      "options": [
        "Uji unit (unit testing)",
        "Uji integrasi (integration testing)",
        "Uji sistem (system testing)",
        "Uji penerimaan (acceptance testing)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Unit: satu fungsi/komponen diuji sendiri (misal `durasiSah`).\n• Integrasi: beberapa komponen diuji saat bekerja bersama (`Penjadwalan` <-> `Penyimpanan`).\n• Sistem: seluruh alur sistem utuh diuji terhadap spesifikasi.\n• Penerimaan: pengguna nyata (petugas ruang) menguji dengan data nyata.\n\n🎯 Jawaban Akhir:\nUji integrasi (integration testing)."
    },
    {
      "id": "uas_rpl_19",
      "topic": "Pekan 9b · Pemetaan Acuan pada Model V",
      "question": "Pada Model V (Pressman), setiap tingkat pengujian di sisi kanan memeriksa kesesuaian hasil kerja pada tingkat yang sejajar di sisi kiri. Manakah pasangan tingkat pengujian dan dokumen acuannya yang TEPAT?",
      "options": [
        "Uji unit -> Kebutuhan pengguna; Uji penerimaan -> Rancangan komponen",
        "Uji integrasi -> Rancangan arsitektur; Uji sistem -> Spesifikasi sistem",
        "Uji sistem -> Rancangan komponen; Uji integrasi -> Kebutuhan pengguna",
        "Uji unit -> Spesifikasi sistem; Uji penerimaan -> Rancangan arsitektur"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nUrutan sejajar Model V dari bawah ke atas:\n• Uji unit <-> Rancangan komponen\n• Uji integrasi <-> Rancangan arsitektur\n• Uji sistem <-> Spesifikasi sistem\n• Uji penerimaan <-> Kebutuhan pengguna.\n\n🎯 Jawaban Akhir:\nUji integrasi -> Rancangan arsitektur; Uji sistem -> Spesifikasi sistem."
    },
    {
      "id": "uas_rpl_20",
      "topic": "Pekan 9b · Black-Box vs White-Box & Pengujian Non-Fungsional",
      "question": "Seorang penguji menjalankan skenario untuk memeriksa apakah halaman web tetap merespons cepat saat 200 mahasiswa mengajukan peminjaman ruang secara bersamaan tanpa melihat isi kode sumbernya. Aktivitas ini diklasifikasikan sebagai...",
      "options": [
        "Uji unit berpendekatan white-box untuk memverifikasi percabangan kode",
        "Uji sistem (aspek non-fungsional) yang termasuk verifikasi terhadap spesifikasi",
        "Uji integrasi statis yang merupakan aktivitas validasi",
        "Uji penerimaan oleh pengembang yang mengukur struktur loop internal"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMerujuk tabel latihan Pekan 9b (Hal 14–15):\n• Penguji memakai sistem utuh untuk menguji beban 200 mahasiswa = Uji sistem (aspek non-fungsional / kinerja), dan karena acuannya adalah spesifikasi kinerja maka termasuk Verifikasi (berbeda dengan Uji Penerimaan oleh petugas ruang memakai data nyata yang termasuk Validasi).\n\n🎯 Jawaban Akhir:\nUji sistem (aspek non-fungsional) yang termasuk verifikasi terhadap spesifikasi."
    },

    // ==================== PEKAN 10 SESI A: MENYUSUN TEST CASE EP & BVA (21 - 30) ====================
    {
      "id": "uas_rpl_21",
      "topic": "Pekan 10a · Masalah Jumlah Masukan",
      "question": "Pada kebutuhan `KF-04`, kolom jumlah peserta menerima masukan angka bulat 1 sampai 40. Mengapa penguji TIDAK menguji semua kemungkinan nilai masukan satu per satu atau sekadar memilih angka secara acak?",
      "options": [
        "Menguji semua nilai mustahil karena kombinasi tak terbatas (termasuk negatif, nol, desimal, dan teks kosong), sedangkan memilih acak berisiko melewatkan titik rawan kesalahan",
        "Karena teknik black-box melarang penggunaan lebih dari tiga test case dalam satu dokumen spesifikasi",
        "Karena angka negatif dan karakter huruf secara otomatis tidak akan pernah bisa diketik di formulir web",
        "Karena pengujian seluruh nilai hanya boleh dilakukan oleh petugas ruang pada tahap deployment"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nMasalah jumlah masukan (Pekan 10a Hal 5):\n• Menguji semua nilai -> Mustahil (kombinasi tak terbatas, termasuk nilai di luar rentang, huruf, kosong).\n• Asal pilih -> Berisiko nilai pemicu bug terlewat.\n• Memilih sistematis (EP + BVA) -> Sedikit test case, namun setiap kelompok perilaku & batas terwakili.\n\n🎯 Jawaban Akhir:\nMenguji semua nilai mustahil karena kombinasi tak terbatas (termasuk negatif, nol, desimal, dan teks kosong), sedangkan memilih acak berisiko melewatkan titik rawan kesalahan."
    },
    {
      "id": "uas_rpl_22",
      "topic": "Pekan 10a · Gagasan Dasar Equivalence Partitioning",
      "question": "Analogi juru masak yang cukup mencicipi satu sendok sup yang telah diaduk rata untuk mengetahui rasa satu panci menggambarkan gagasan utama Equivalence Partitioning (EP), yaitu...",
      "options": [
        "Memilih nilai tepat di tepi batas atas dan batas bawah sebuah kondisi percabangan",
        "Mengelompokkan masukan yang diperlakukan sama oleh sistem ke dalam satu kelas, lalu mengambil satu wakil dari setiap kelas",
        "Memeriksa setiap baris percabangan `if-else` di dalam kode sumber agar mencapai 100% branch coverage",
        "Mengulang seluruh test case lama setiap kali pengembang merilis versi patch terbaru"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nEquivalence Partitioning membagi domain masukan menjadi beberapa equivalence class (sah & tidak sah). Semua anggota dalam satu kelas diasumsikan memicu perilaku sistem yang sama, sehingga cukup memilih satu wakil per kelas.\n\n🎯 Jawaban Akhir:\nMengelompokkan masukan yang diperlakukan sama oleh sistem ke dalam satu kelas, lalu mengambil satu wakil dari setiap kelas."
    },
    {
      "id": "uas_rpl_23",
      "topic": "Pekan 10a · Pedoman Jumlah Equivalence Class (Pressman)",
      "question": "Sebuah spesifikasi menetapkan dua aturan masukan berikut:\n1) Jenis kegiatan (KF-05) dipilih dari: Kuliah, Praktikum, Rapat, atau Seminar.\n2) Persetujuan pembimbing diisi dengan pilihan Ya atau Tidak.\n\nMenurut pedoman Pressman, jumlah kelas sah dan kelas tidak sah untuk masing-masing masukan tersebut adalah...",
      "options": [
        "Jenis kegiatan: 4 kelas sah, 1 tidak sah; Persetujuan boolean: 2 kelas sah, 2 tidak sah",
        "Jenis kegiatan: 1 kelas sah, 1 kelas tidak sah; Persetujuan boolean: 1 kelas sah, 1 kelas tidak sah",
        "Jenis kegiatan: 1 kelas sah, 2 kelas tidak sah; Persetujuan boolean: 1 kelas sah, 2 kelas tidak sah",
        "Jenis kegiatan: 1 kelas sah, 0 kelas tidak sah; Persetujuan boolean: 1 kelas sah, 0 kelas tidak sah"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPedoman jumlah kelas Pressman (Hal 7):\n• Rentang nilai (1–40): 1 sah, 2 tidak sah (di bawah & di atas rentang).\n• Nilai tertentu (tepat 10 digit): 1 sah, 2 tidak sah (kurang & lebih).\n• Anggota himpunan (jenis kegiatan): 1 sah (pilih salah satu di daftar), 1 tidak sah (di luar daftar).\n• Ya/Tidak (boolean): 1 sah, 1 tidak sah (kebalikannya).\n\n🎯 Jawaban Akhir:\nJenis kegiatan: 1 kelas sah, 1 kelas tidak sah; Persetujuan boolean: 1 kelas sah, 1 kelas tidak sah."
    },
    {
      "id": "uas_rpl_24",
      "topic": "Pekan 10a · Penerapan Equivalence Class pada Rentang & Himpunan",
      "question": "Dengan menggabungkan `KF-04` (Jumlah peserta 1 sampai 40) dan `KF-05` (Jenis kegiatan: Kuliah, Praktikum, Rapat, Seminar), berapa total Equivalence Class (EC) beserta contoh wakilnya yang tepat?",
      "options": [
        "3 kelas: wakil (20, -3, Konser)",
        "5 kelas: `EC1` (1–40 sah, misal 20), `EC2` (<1 tidak sah, misal -3), `EC3` (>40 tidak sah, misal 55), `EC4` (dalam daftar sah, misal Rapat), `EC5` (di luar daftar tidak sah, misal Konser)",
        "6 kelas: masing-masing 4 kelas untuk Kuliah, Praktikum, Rapat, Seminar ditambah 2 kelas angka",
        "4 kelas: peserta sah (20), peserta tidak sah (55), jenis sah (Kuliah), dan tanggal sah (H-3)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSesuai contoh kasus Pekan 10a Hal 8:\n• Jumlah peserta (rentang) = 3 EC: `EC1` (1–40, sah), `EC2` (<1, tidak sah), `EC3` (>40, tidak sah).\n• Jenis kegiatan (anggota himpunan) = 2 EC: `EC4` (di daftar, sah), `EC5` (di luar daftar, tidak sah).\nTotal = 5 equivalence class -> minimal 5 test case wakil.\n\n🎯 Jawaban Akhir:\n5 kelas: `EC1` (1–40 sah, misal 20), `EC2` (<1 tidak sah, misal -3), `EC3` (>40 tidak sah, misal 55), `EC4` (dalam daftar sah, misal Rapat), `EC5` (di luar daftar tidak sah, misal Konser)."
    },
    {
      "id": "uas_rpl_25",
      "topic": "Pekan 10a · Boundary Value Analysis (BVA) Rentang Bilangan",
      "question": "Untuk spesifikasi `KF-04` bahwa jumlah peserta yang sah adalah `1` sampai `40` orang (bilangan bulat), himpunan nilai uji Boundary Value Analysis (BVA) yang lengkap mencakup batas bawah dan batas atas beserta hasil yang diharapkan adalah...",
      "options": [
        "{1, 20, 40} semuanya diterima karena mewakili rentang sah",
        "{-1, 0, 41, 100} semuanya ditolak untuk menguji pesan kesalahan",
        "Batas bawah {0 (ditolak), 1 (diterima), 2 (diterima)} dan batas atas {39 (diterima), 40 (diterima), 41 (ditolak)}",
        "Batas bawah {-1, 0, 1} dan batas atas {40, 41, 42} dengan 1 dan 40 sebagai nilai ditolak"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nBVA mengambil nilai tepat di batas, tepat 1 di bawah batas, dan tepat 1 di atas batas untuk mendeteksi kekeliruan operator `>` vs `>=` atau `<` vs `<=`.\nUntuk rentang 1..40:\n• Batas bawah (1): 0 (tidak sah), 1 (sah), 2 (sah).\n• Batas atas (40): 39 (sah), 40 (sah), 41 (tidak sah).\n\n🎯 Jawaban Akhir:\nBatas bawah {0 (ditolak), 1 (diterima), 2 (diterima)} dan batas atas {39 (diterima), 40 (diterima), 41 (ditolak)}."
    },
    {
      "id": "uas_rpl_26",
      "topic": "Pekan 10a · Menangkap Cacat Batas pada Kode Nyata",
      "question": "Pada kasus fungsi `durasiSah`, programmer melakukan cacat kode dengan menulis `jika durasi >= 4: kembalikan SALAH`, padahal kebutuhan `KF-07` membolehkan lama peminjaman paling singkat 1 jam dan paling lama 4 jam. Nilai uji manakah yang KHUSUS menangkap cacat tersebut sementara nilai lain tidak?",
      "options": [
        "Durasi 2 jam dan durasi 3 jam",
        "Durasi 0 jam dan durasi 5 jam",
        "Durasi tepat 4 jam",
        "Durasi tepat 1 jam"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nJika diuji dengan 1, 2, 3 jam -> hasilnya sah (lolos, bug tersembunyi). Jika diuji dengan 0 atau 5 jam -> ditolak (memang harus ditolak, bug juga tersembunyi!). HANYA nilai tepat di batas `4 jam` yang menghasilkan perilaku salah (seharusnya diterima, tapi malah ditolak oleh `>= 4`).\n\n🎯 Jawaban Akhir:\nDurasi tepat 4 jam."
    },
    {
      "id": "uas_rpl_27",
      "topic": "Pekan 10a · BVA pada Domain Non-Angka (Tanggal Pengajuan)",
      "question": "Berdasarkan kebutuhan `KF-06`:\n\n'Pengajuan dapat dibuat antara 14 hari sampai 1 hari sebelum tanggal pemakaian ruang.'\n\nJika `H` adalah hari pemakaian ruang, manakah hasil yang diharapkan (expected output) yang BENAR untuk pasangan nilai uji BVA `[H-15, H-14, H-1, H]`?",
      "options": [
        "H-15 Diterima, H-14 Diterima, H-1 Diterima, H Diterima",
        "H-15 Ditolak, H-14 Diterima, H-1 Diterima, H Ditolak",
        "H-15 Diterima, H-14 Ditolak, H-1 Ditolak, H Ditolak",
        "H-15 Ditolak, H-14 Ditolak, H-1 Diterima, H Diterima"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBatas tidak selalu angka murni; tanggal, waktu, dan panjang teks juga punya batas!\nUntuk 14 s.d. 1 hari sebelum hari H (`H-14` .. `H-1` inklusif):\n• `H-15`: di luar batas awal -> Ditolak.\n• `H-14` & `H-13`: batas awal sah -> Diterima.\n• `H-2` & `H-1`: batas akhir sah -> Diterima.\n• `H` (hari yang sama): di luar batas akhir -> Ditolak.\n\n🎯 Jawaban Akhir:\nH-15 Ditolak, H-14 Diterima, H-1 Diterima, H Ditolak."
    },
    {
      "id": "uas_rpl_28",
      "topic": "Pekan 10a · Latihan Penyusunan Test Case KF-07 & KF-08",
      "question": "Perhatikan kebutuhan `KF-07` (durasi bulat 1–4 jam) dan `KF-08` (hanya hari kerja Senin–Jumat). Apabila penguji ingin memastikan seluruh kelas dan nilai batas terwakili dalam tabel test case, manakah item test case berikut yang PALING TEPAT ditambahkan?",
      "options": [
        "Hanya memasukkan durasi 2 jam pada hari Rabu agar semua test case bernilai 'Diterima'",
        "Memasukkan durasi 0, 1, 2, 4, 5 jam (`KF-07`) serta Hari Rabu (diterima) dan Hari Minggu (ditolak: 'Hanya hari kerja') untuk `KF-08`",
        "Memasukkan hanya hari Senin, Selasa, Rabu, Kamis, dan Jumat tanpa menguji akhir pekan",
        "Menguji durasi 3,5 jam untuk membuktikan aplikasi menolak angka desimal meskipun tidak ada di spesifikasi `KF-08`"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBerdasarkan pembahasan latihan Pekan 10a (Hal 15): kedua kelas sah & tidak sah harus diuji, termasuk batas bawah/atas `KF-07` (0, 1, 2, 4, 5 jam) dan kedua kelas `KF-08` (Hari Rabu -> diterima; Hari Minggu -> ditolak: 'Hanya hari kerja').\n\n🎯 Jawaban Akhir:\nMemasukkan durasi 0, 1, 2, 4, 5 jam (`KF-07`) serta Hari Rabu (diterima) dan Hari Minggu (ditolak: 'Hanya hari kerja') untuk `KF-08`."
    },
    {
      "id": "uas_rpl_29",
      "topic": "Pekan 10a · Menuliskan Keluaran yang Diharapkan Secara Spesifik",
      "question": "Dalam menyusun kolom 'Keluaran yang diharapkan' pada tabel test case, penulisan yang BAIK harus bersifat spesifik dan dapat diverifikasi oleh siapa pun dengan jawaban Ya atau Tidak. Manakah penulisan keluaran yang paling memenuhi kaidah tersebut?",
      "options": [
        "Sistem berjalan dengan baik setelah tombol kirim ditekan",
        "Muncul pesan kesalahan yang sesuai pada layar pengguna",
        "Pengajuan ditolak dan muncul pesan 'Jumlah peserta melebihi kapasitas ruang (40)'",
        "Data pengajuan tersimpan dengan benar di dalam sistem kampus"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nPernyataan seperti 'Sistem berjalan dengan baik', 'Muncul pesan kesalahan', atau 'Data tersimpan dengan benar' bersifat SAMAR dan tidak bisa dinilai lulus/gagal secara objektif. Keluaran harus spesifik seperti status akhir dan bunyi pesan persisnya (Hal 12).\n\n🎯 Jawaban Akhir:\nPengajuan ditolak dan muncul pesan 'Jumlah peserta melebihi kapasitas ruang (40)'."
    },
    {
      "id": "uas_rpl_30",
      "topic": "Pekan 10a · Traceability Matrix & Kesalahan Umum Penyusunan Test Case",
      "question": "Perhatikan matriks ketertelusuran test case di bawah ini. Manfaat utama menambahkan kolom test case pada traceability matrix serta temuan langsung dari tabel tersebut adalah...",
      "code": "Kebutuhan                       | TC-01..TC-05 | TC-06 | TC-07 | Cakupan\nKF-01 Pengajuan lewat formulir  |   ✓ (TC-01)  |       |       | 1 TC\nKF-02 Menolak jadwal bentrok    |              |       |       | Belum diuji\nKF-03 Pemberitahuan ke pemohon  |              |       |       | Belum diuji\nKF-04 Jumlah peserta 1–40       |   ✓ (5 TC)   |       |       | 5 TC",
      "options": [
        "Menghapus kebutuhan KF-02 dan KF-03 dari dokumen SRS karena dianggap tidak penting",
        "Mendeteksi celah cakupan pengujian bahwa KF-02 dan KF-03 belum memiliki test case sama sekali",
        "Membuktikan bahwa pengujian pada KF-04 sudah berlebih sehingga TC-03 dan TC-04 harus dihapus",
        "Menggantikan perlunya menulis kolom acuan dan keluaran pada tabel test case"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTraceability matrix test case ke kebutuhan memastikan tidak ada kebutuhan yang terlewat dari daftar uji. Dari matriks tampak jelas bahwa `KF-02` dan `KF-03` belum punya test case (celah uji).\n\n🎯 Jawaban Akhir:\nMendeteksi celah cakupan pengujian bahwa KF-02 dan KF-03 belum memiliki test case sama sekali."
    },

    // ==================== PEKAN 10 SESI B: DEPLOYMENT PERANGKAT LUNAK (31 - 40) ====================
    {
      "id": "uas_rpl_31",
      "topic": "Pekan 10b · Pengertian & Urutan Tahap Deployment",
      "question": "Deployment bukan sekadar mengunggah file ke server. Urutan 5 langkah aktivitas deployment dari kode siap hingga dipakai pengguna sehari-hari menurut Pekan 10b adalah...",
      "options": [
        "Rilis -> Serah terima -> Build -> Operasi -> Pasang dan atur",
        "Build -> Rilis -> Pasang dan atur -> Serah terima -> Operasi",
        "Pasang dan atur -> Build -> Operasi -> Rilis -> Serah terima",
        "Serah terima -> Operasi -> Build -> Rilis -> Pasang dan atur"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nUrutan 5 tahap deployment (Hal 5):\n1. Build (susun kode jadi paket siap pasang)\n2. Rilis (tetapkan versi yang diserahkan)\n3. Pasang dan atur (install & konfigurasi di server produksi)\n4. Serah terima (latih pengguna/petugas ruang)\n5. Operasi (dipakai rutin & dipantau).\n\n🎯 Jawaban Akhir:\nBuild -> Rilis -> Pasang dan atur -> Serah terima -> Operasi."
    },
    {
      "id": "uas_rpl_32",
      "topic": "Pekan 10b · Tiga Lingkungan Kerja & Masalah Host–Target",
      "question": "Pengembang sering mengeluh:\n\n'Di laptop saya program berjalan lancar, kok saat dipasang di server kampus malah gagal?'\n\nMengapa lingkungan Pengujian (staging) perlu dibuat semirip mungkin dengan lingkungan Produksi?",
      "options": [
        "Agar pengembang dapat mengubah kode aplikasi langsung di server produksi setiap jam",
        "Untuk mencegah perbedaan versi pustaka, konfigurasi, maupun data antara lingkungan uji dan server produksi tempat sistem dipakai",
        "Supaya data asli mahasiswa dan jadwal kuliah langsung terhapus setiap kali pengujian unit dijalankan",
        "Agar server produksi tidak memerlukan sertifikat HTTPS dan cadangan basis data"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTiga lingkungan: Pengembangan (laptop + data contoh), Pengujian/Staging (semirip produksi + data uji), Produksi (server nyata + data asli). Masalah klasik 'di laptop jalan, di server tidak' muncul karena perbedaan versi library, konfigurasi, atau struktur data.\n\n🎯 Jawaban Akhir:\nUntuk mencegah perbedaan versi pustaka, konfigurasi, maupun data antara lingkungan uji dan server produksi tempat sistem dipakai."
    },
    {
      "id": "uas_rpl_33",
      "topic": "Pekan 10b · Daftar Periksa Lingkungan Produksi",
      "question": "Sebelum sistem peminjaman ruang dibuka untuk seluruh kampus, tim memastikan server sudah berjalan, jadwal ruang awal sudah diinput, email notifikasi diatur, HTTPS aktif, serta panduan & pelatihan petugas diberikan. Satu item kritis dari daftar periksa produksi yang masih harus dipastikan bukan hanya 'berjalan terjadwal' melainkan juga 'pernah diuji coba caranya' adalah...",
      "options": [
        "Penambahan jumlah cabang branch pada repositori Git pengembang",
        "Cadangan (backup) data dan simulasi pemulihannya (restore)",
        "Pemilihan warna tema tombol pada halaman beranda",
        "Pengubahan struktur kode fungsi cekBentrok agar memakai rekursi"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n6 item daftar periksa produksi (Hal 7): Server & jaringan, Basis data & data awal, Konfigurasi, Keamanan (HTTPS & hak akses), Cadangan (backup terjadwal DAN cara memulihkannya sudah dicoba), serta Dokumentasi & pelatihan. Backup yang belum pernah diuji restore-nya berisiko gagal saat bencana.\n\n🎯 Jawaban Akhir:\nCadangan (backup) data dan simulasi pemulihannya (restore)."
    },
    {
      "id": "uas_rpl_34",
      "topic": "Pekan 10b · Prinsip Deployment (Pressman)",
      "question": "Pressman & Maxim merangkum lima prinsip agar penyerahan perangkat lunak tidak mengecewakan pengguna. Prinsip manakah yang menekankan perbedaan antara dokumentasi bagi tim teknis dan dokumentasi bagi pemakai akhir?",
      "options": [
        "Harapan pengguna perlu dikelola (jangan menjanjikan lebih dari yang diserahkan)",
        "Paket penyerahan dirakit lengkap (program, data, konfigurasi, dokumentasi) dan diuji bersama",
        "Panduan yang memadai disediakan: pengguna perlu tahu cara MEMAKAI, bukan hanya cara memasang",
        "Dukungan disiapkan sebelum penyerahan agar pengguna jelas melapor ke mana bila ada masalah"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nLima prinsip deployment Pressman (Bab 6): (1) Kelola harapan pengguna, (2) Paket dirakit lengkap & diuji bersama, (3) Dukungan/saluran lapor disiapkan sebelum serah terima, (4) Panduan memadai untuk MEMAKAI (bukan cuma cara install), (5) Perbaiki dulu masalah kritis baru serahkan.\n\n🎯 Jawaban Akhir:\nPanduan yang memadai disediakan: pengguna perlu tahu cara MEMAKAI, bukan hanya cara memasang."
    },
    {
      "id": "uas_rpl_35",
      "topic": "Pekan 10b · Isi Satu Paket Rilis",
      "question": "Menurut Sommerville (Bab 25.4 Release Management), satu rilis perangkat lunak bukan hanya file kode program yang bisa dijalankan (`executable/package`). Empat komponen lain yang wajib menyertai satu paket rilis adalah...",
      "options": [
        "Berkas konfigurasi, data awal yang diperlukan, petunjuk pemasangan, dan catatan rilis (release notes)",
        "Kode sumber versi draft mentah, daftar gaji pengembang, jadwal rapat sprint, dan log error tahun lalu",
        "Diagram Gantt chart proyek, catatan konflik merge Git, kuesioner kepuasan pengguna, dan skrip unit test",
        "Desain logo fakultas, dokumen SRS awal sebelum revisi, daftar bug yang dibiarkan, dan kode bahasa pemrograman alternatif"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nIsi satu paket rilis lengkap (Hal 9): (1) Program siap dijalankan, (2) Berkas konfigurasi, (3) Data awal yang diperlukan, (4) Petunjuk pemasangan, dan (5) Catatan rilis (release notes). Setiap rilis diberi nomor versi agar saat pengguna melapor bug, tim tahu pasti versi mana yang dipakai.\n\n🎯 Jawaban Akhir:\nBerkas konfigurasi, data awal yang diperlukan, petunjuk pemasangan, dan catatan rilis (release notes)."
    },
    {
      "id": "uas_rpl_36",
      "topic": "Pekan 10b · Semantic Versioning (MAYOR.MINOR.PATCH)",
      "question": "Rilis perdana sistem peminjaman ruang diberi nomor `1.0.0`. Tim kemudian merilis:\n1) Perbaikan bug batas durasi 4 jam,\n2) Penambahan fitur baru cetak jadwal harian,\n3) Pembaruan besar pada tampilan serta seluruh alur peminjaman.\n\nUrutan penomoran versi (MAYOR.MINOR.PATCH) yang TEPAT untuk ketiga rilis bertahap tersebut adalah...",
      "code": "1.0.0 (Rilis pertama) -> [Rilis A: fix bug 4 jam] -> [Rilis B: fitur cetak jadwal] -> [Rilis C: ubah tampilan & alur besar]",
      "options": [
        "1.0.1 -> 1.1.0 -> 2.0.0",
        "1.1.0 -> 1.1.1 -> 1.2.0",
        "2.0.0 -> 2.0.1 -> 2.1.0",
        "1.0.1 -> 2.0.0 -> 2.1.0"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nAturan Semantic Versioning (`MAYOR.MINOR.PATCH`):\n• PATCH (+0.0.1): perbaikan bug/cacat tanpa ubah fitur (`1.0.0 -> 1.0.1`).\n• MINOR (+0.1.0, patch reset 0): tambah fitur baru yang kompatibel (`1.0.1 -> 1.1.0`).\n• MAYOR (+1.0.0): perubahan besar struktur/tampilan/alur (`1.1.0 -> 2.0.0`).\n\n🎯 Jawaban Akhir:\n1.0.1 -> 1.1.0 -> 2.0.0."
    },
    {
      "id": "uas_rpl_37",
      "topic": "Pekan 10b · Pemilihan Strategi Deployment pada Skenario Kritis",
      "question": "Fakultas ingin mengganti buku catatan peminjaman manual dengan sistem perangkat lunak baru tepat di minggu pertama perkuliahan semester, di mana kehilangan jadwal kuliah sangat fatal. Strategi deployment manakah yang PALING TIDAK DISARANKAN karena risikonya langsung menimpa seluruh pengguna sekaligus jika gagal?",
      "options": [
        "Strategi paralel (buku manual dan sistem baru berjalan bersamaan sementara)",
        "Strategi rilis terbatas (pilot/canary di satu gedung terlebih dahulu)",
        "Strategi sekaligus (big bang: buku manual langsung dihentikan dan seluruh fakultas pindah serentak)",
        "Strategi bertahap (phased per gedung setelah evaluasi)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nBig bang cepat dan sederhana, tetapi risikonya sangat tinggi: bila gagal, semua pengguna terdampak seketika! Untuk sistem kritis jadwal kuliah di awal semester, disarankan kombinasi rilis terbatas, paralel (buku manual sebagai cadangan), dan bertahap.\n\n🎯 Jawaban Akhir:\nStrategi sekaligus (big bang: buku manual langsung dihentikan dan seluruh fakultas pindah serentak)."
    },
    {
      "id": "uas_rpl_38",
      "topic": "Pekan 10b · Strategi Gabungan Deployment (Pilot, Paralel, Bertahap)",
      "question": "Pada lini masa peluncuran sistem peminjaman ruang selama 6 minggu:\n- Minggu 1–2: rilis terbatas `1.0.0` di Gedung E (buku catatan manual tetap dipakai hingga Minggu 5).\n- Minggu 3: perbaikan rilis `1.0.1`.\n- Minggu 4–5: perluasan ke Gedung F dan G.\n- Minggu 6: buku manual dihentikan.\n\nMengapa buku catatan manual dipertahankan hingga Minggu 5?",
      "options": [
        "Karena sistem rilis `1.0.1` hanya dapat memproses transaksi dari Gedung E saja",
        "Sebagai cadangan pengaman (strategi paralel) dan pembanding hasil apabila sistem baru mengalami kendala di lapangan",
        "Karena pengembang wajib menulis ulang seluruh basis data dari awal setiap akhir pekan",
        "Untuk menghindari kewajiban membuat catatan rilis pada versi `1.0.1`"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMenjalankan sistem baru berdampingan dengan buku manual (strategi paralel) menjadikannya paling aman: hasil keduanya dapat dibandingkan dan buku manual siap menjadi cadangan darurat jika sistem baru bermasalah sebelum seluruh fakultas bermigrasi penuh.\n\n🎯 Jawaban Akhir:\nSebagai cadangan pengaman (strategi paralel) dan pembanding hasil apabila sistem baru mengalami kendala di lapangan."
    },
    {
      "id": "uas_rpl_39",
      "topic": "Pekan 10b · Pengenalan CI vs CD dalam Rilis Berulang",
      "question": "Dalam pipeline modern (`Commit -> Build -> Uji otomatis -> Siap rilis -> Deploy`), perbedaan makna antara Continuous Integration (CI) dan Continuous Delivery (CD) yang tepat adalah...",
      "options": [
        "CI berarti kode selalu otomatis terpasang ke server pengguna tanpa pengujian, sedangkan CD adalah pemeriksaan kode secara manual",
        "CI memastikan setiap perubahan kode segera digabung dan diuji otomatis berkali-kali sehari, sedangkan CD memastikan setiap versi yang lolos uji selalu dalam kondisi siap dirilis kapan saja",
        "CI berfokus pada pencadangan basis data produksi, sedangkan CD mengatur hak akses admin",
        "CI menggantikan version control Git, sedangkan CD hanya berlaku pada strategi deployment big bang"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Continuous Integration (CI): setiap perubahan kode dari tim segera digabung ke repositori dan dijalankan build serta uji otomatis berkali-kali dalam sehari.\n• Continuous Delivery (CD): setiap versi yang lolos rangkaian uji otomatis selalu berada dalam kondisi siap dirilis kapan pun dibutuhkan.\n\n🎯 Jawaban Akhir:\nCI memastikan setiap perubahan kode segera digabung dan diuji otomatis berkali-kali sehari, sedangkan CD memastikan setiap versi yang lolos uji selalu dalam kondisi siap dirilis kapan saja."
    },
    {
      "id": "uas_rpl_40",
      "topic": "Pekan 10b · Manajemen Konfigurasi & Penelusuran Log Produksi",
      "question": "Setelah sistem berjalan di produksi, petugas ruang melapor:\n\n'Sejak tadi pagi email notifikasi pengajuan PJ-0231 tidak masuk ke pemohon!'\n\nBerdasarkan praktik pemantauan dan log (Pekan 10b), langkah pemeriksaan PERTAMA yang paling tepat dilakukan tim teknis adalah...",
      "code": "2026-11-03 08:15:02 INFO  Pengajuan PJ-0231 disimpan (Ruang E2.4)\n2026-11-03 08:15:03 ERROR Gagal mengirim notifikasi PJ-0231: server email tidak menjawab\n2026-11-03 08:20:11 INFO  Pengajuan PJ-0232 disimpan (Ruang F3.1)",
      "options": [
        "Langsung menulis ulang seluruh komponen Tampilan dan Penjadwalan dari awal",
        "Memeriksa catatan log sistem untuk mencari pesan ERROR terkait PJ-0231 serta memverifikasi konfigurasi layanan server email",
        "Mematikan server produksi dan mengembalikan aplikasi kembali ke laptop pengembang",
        "Mengubah nomor versi sistem dari `1.0.0` menjadi `2.0.0` tanpa mengubah kode"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nLog adalah catatan kejadian yang ditulis sistem saat berjalan. Tanpa memeriksa log (`ERROR: server email tidak menjawab`) dan konfigurasi layanan email, laporan 'notifikasi tidak masuk' sulit dilacak akar penyebabnya.\n\n🎯 Jawaban Akhir:\nMemeriksa catatan log sistem untuk mencari pesan ERROR terkait PJ-0231 serta memverifikasi konfigurasi layanan server email."
    },

    // ==================== PEKAN 11 SESI A: EVOLUSI DAN PEMELIHARAAN (41 - 50) ====================
    {
      "id": "uas_rpl_41",
      "topic": "Pekan 11a · Fenomena Biaya Setelah Rilis (Sommerville Bab 9)",
      "question": "Dalam analogi gunung es oleh Sommerville, bagian di bawah air (biaya evolusi dan pemeliharaan selama bertahun-tahun) jauh lebih besar daripada puncaknya (pengembangan awal). Tiga faktor utama penyebab tingginya biaya pasca-rilis ini adalah...",
      "options": [
        "Biaya domain web mahal, ukuran monitor pengguna membesar, dan terlalu banyak dokumentasi manual",
        "Sistem dipakai sangat lama (belasan tahun), pengembang awal berganti sehingga perawat harus memahami ulang, serta mutu rancangan awal sangat menentukan murahnya perubahan",
        "Kurangnya jumlah pengguna setelah rilis sehingga tim harus mempromosikan ulang aplikasi",
        "Karena proses deployment big bang mewajibkan pembangunan ulang sistem setiap semester"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMengapa biaya pemeliharaan mendominasi (Sommerville Bab 9)?\n1. Sistem berguna dipakai belasan tahun (jauh lebih lama dari masa pembuatannya).\n2. Orangnya berganti (pengembang baru butuh waktu memahami kode lama).\n3. Kualitas rancangan awal (high cohesion/low coupling) sangat menentukan mahal-murahnya perubahan.\n\n🎯 Jawaban Akhir:\nSistem dipakai sangat lama (belasan tahun), pengembang awal berganti sehingga perawat harus memahami ulang, serta mutu rancangan awal sangat menentukan murahnya perubahan."
    },
    {
      "id": "uas_rpl_42",
      "topic": "Pekan 11a · Tahapan Hidup Sistem (Rajlich & Bennett)",
      "question": "Berdasarkan model tahapan hidup sistem Rajlich & Bennett (Pengembangan -> Evolusi -> Servis -> Pensiun), saat ini sistem peminjaman ruang sudah dipakai kampus namun masih rutin menerima penambahan fitur besar seperti peminjaman proyektor. Berarti sistem tersebut sedang berada pada tahap...",
      "options": [
        "Pengembangan (development), karena masih ada kode baru yang ditulis",
        "Evolusi (evolution), karena perubahan besar dan fitur baru masih rutin ditambahkan",
        "Servis (servicing), karena hanya boleh menerima tambalan bug kecil",
        "Pensiun (phase-out), karena sistem akan segera dihentikan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nModel siklus evolusi Rajlich & Bennett (Sommerville 9.1):\n1. Pengembangan: versi pertama dibangun & diserahkan.\n2. Evolusi: sistem dipakai & masih rutin menerima fitur baru/perubahan besar.\n3. Servis: hanya perbaikan kecil & penyesuaian agar tetap hidup.\n4. Pensiun: sistem dihentikan & datanya dipindahkan ke pengganti.\n\n🎯 Jawaban Akhir:\nEvolusi (evolution), karena perubahan besar dan fitur baru masih rutin ditambahkan."
    },
    {
      "id": "uas_rpl_43",
      "topic": "Pekan 11a · Hukum Lehman pada Sistem Besar",
      "question": "Menurut pengamatan Lehman (Hukum Lehman), ketika sebuah perangkat lunak terus diubah dan ditambah fiturnya dari waktu ke waktu agar tetap berguna bagi pengguna, apa konsekuensi tak terelakkan pada struktur internal sistem jika tim tidak melakukan upaya khusus?",
      "options": [
        "Kerumitan sistem akan makin bertambah dan mutunya terasa menurun seiring berjalannya waktu",
        "Sistem menjadi otomatis semakin sederhana karena kode lama menghilang sendiri",
        "Kebutuhan pengujian regresi tidak lagi diperlukan setelah melewati tahun kedua",
        "Sistem tidak perlu menyesuaikan diri lagi dengan perubahan lingkungan perangkat keras"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nEmpat pola utama Hukum Lehman (1980):\n1. Perubahan terus-menerus (jika tidak berubah, sistem makin tak berguna).\n2. Kerumitan makin bertambah (kecuali ada upaya khusus merapikannya).\n3. Pertumbuhan berlanjut (fungsi terus bertambah).\n4. Mutu menurun (bila tidak dirawat/disesuaikan lingkungan).\n\n🎯 Jawaban Akhir:\nKerumitan sistem akan makin bertambah dan mutunya terasa menurun seiring berjalannya waktu."
    },
    {
      "id": "uas_rpl_44",
      "topic": "Pekan 11a · Jenis Pemeliharaan: Korektif vs Adaptif",
      "question": "Perhatikan dua peristiwa pemeliharaan berikut:\n1) Di Bulan 2 setelah rilis, ditemukan bahwa pemohon mendapat notifikasi ganda untuk satu pengajuan sehingga tim memperbaiki logikanya.\n2) Di Bulan 5, server kampus dipindahkan ke layanan cloud baru sehingga konfigurasi sistem harus disesuaikan.\n\nKedua kegiatan ini berturut-turut termasuk pemeliharaan...",
      "options": [
        "Perfektif dan Preventif",
        "Korektif dan Adaptif",
        "Adaptif dan Korektif",
        "Preventif dan Perfektif"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Korektif: memperbaiki kesalahan/cacat yang ditemukan setelah rilis (contoh: notifikasi terkirim 2 kali, atau penolakan durasi tepat 4 jam).\n• Adaptif: menyesuaikan sistem terhadap lingkungan eksternal yang berubah (contoh: pindah server ke cloud kampus).\n\n🎯 Jawaban Akhir:\nKorektif dan Adaptif."
    },
    {
      "id": "uas_rpl_45",
      "topic": "Pekan 11a · Jenis Pemeliharaan: Perfektif vs Preventif",
      "question": "Perhatikan dua aktivitas pemeliharaan berikut:\n1) Fakultas meminta penambahan fitur mengunduh jadwal ke format lembar kerja dan peminjaman proyektor.\n2) Tim pengembang memecah fungsi `cekBentrok` yang terlalu panjang menjadi beberapa fungsi kecil supaya lebih mudah dibaca pada masa mendatang.\n\nSecara berurutan, kedua aktivitas tersebut adalah pemeliharaan...",
      "options": [
        "Korektif dan Adaptif",
        "Perfektif dan Preventif",
        "Preventif dan Perfektif",
        "Adaptif dan Korektif"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Perfektif: menambah atau menyempurnakan fungsi sesuai permintaan pengguna (fitur ekspor lembar kerja, pinjam proyektor, mempercepat halaman).\n• Preventif: mencegah masalah pemeliharaan di masa depan (misal refactoring memecah fungsi panjang tanpa mengubah perilaku).\n\n🎯 Jawaban Akhir:\nPerfektif dan Preventif."
    },
    {
      "id": "uas_rpl_46",
      "topic": "Pekan 11a · Jebakan Klasifikasi Pemeliharaan (Yang Sering Tertukar)",
      "question": "Perhatikan dua kasus pemeliharaan yang sering tertukar berikut:\n(1) Setelah peramban web (browser) mengeluarkan pembaruan versi terbaru, tampilan formulir pengajuan menjadi berantakan sehingga tim harus memperbaiki CSS agar tampil normal lagi.\n(2) Halaman jadwal sering dikeluhkan terasa lambat oleh pengguna, sehingga tim mengoptimasi query agar tampil lebih cepat.\nJenis pemeliharaan yang TEPAT untuk kasus (1) dan (2) adalah...",
      "options": [
        "(1) Korektif, (2) Preventif",
        "(1) Adaptif, (2) Perfektif",
        "(1) Preventif, (2) Korektif",
        "(1) Perfektif, (2) Adaptif"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMerujuk catatan 'Yang sering tertukar' Pekan 11a (Hal 15):\n• Kasus (1) BUKAN korektif! Kode sistem sebelumnya tidak berubah dan bukan bug baru di sistem; yang berubah adalah lingkungannya (browser versi terbaru) -> ADAPTIF.\n• Kasus (2) adalah PERFEKTIF karena menyempurnakan kinerja sistem sesuai keinginan pengguna.\n\n🎯 Jawaban Akhir:\n(1) Adaptif, (2) Perfektif."
    },
    {
      "id": "uas_rpl_47",
      "topic": "Pekan 11a · Perbedaan & Kesamaan Refactoring vs Reengineering",
      "question": "Manakah pernyataan yang PALING AKURAT mengenai perbedaan sekaligus kesamaan antara Refactoring dan Reengineering?",
      "options": [
        "Refactoring selalu mengubah perilaku output program untuk pengguna, sedangkan Reengineering tidak pernah menyentuh data lama",
        "Refactoring merapikan struktur kode sedikit demi sedikit secara rutin, sedangkan Reengineering membenahi sistem lama secara besar-besaran sebagai proyek tersendiri; kesamaannya adalah keduanya tidak menambah fungsi baru",
        "Reengineering dikerjakan otomatis tiap jam oleh CI/CD, sedangkan Refactoring hanya dilakukan ketika sistem memasuki tahap pensiun",
        "Keduanya bertujuan utama menambah sebanyak mungkin fitur fungsional baru tanpa perlu pengujian ulang"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Refactoring: merapikan struktur kode sedikit demi sedikit tanpa ubah perilaku, rutin sebagai kebiasaan tim (misal memecah `cekBentrok`).\n• Reengineering: membenahi sistem lama besar-besaran sebagai proyek tersendiri (misal migrasi bahasa/spreadsheet ke web app).\n• Kesamaan: keduanya TIDAK menambah fungsi baru, tujuannya membuat sistem lebih mudah dipahami dan diubah.\n\n🎯 Jawaban Akhir:\nRefactoring merapikan struktur kode sedikit demi sedikit secara rutin, sedangkan Reengineering membenahi sistem lama secara besar-besaran sebagai proyek tersendiri; kesamaannya adalah keduanya tidak menambah fungsi baru."
    },
    {
      "id": "uas_rpl_48",
      "topic": "Pekan 11a · Strategi Keputusan Sistem Lama (Legacy System)",
      "question": "Fakultas memiliki sistem peminjaman lama berbasis lembar kerja (spreadsheet) yang sangat krusial dipakai setiap hari (nilai bisnis tinggi), tetapi penuh rumus rumit yang hanya dipahami satu staf dan rawan rusak (mutu sistem rendah). Menurut matriks penilaian Legacy System (Sommerville 9.2), tindakan strategis yang paling tepat untuk kuadran tersebut adalah...",
      "code": "Matriks Legacy System (Sommerville Bab 9.2):\n- Nilai Bisnis Tinggi + Mutu Tinggi -> Dirawat seperti biasa\n- Nilai Bisnis Tinggi + Mutu Rendah -> [ ??? ]\n- Nilai Bisnis Rendah + Mutu Tinggi -> Dirawat seadanya / ganti produk jadi\n- Nilai Bisnis Rendah + Mutu Rendah -> Dihentikan",
      "options": [
        "Langsung dihentikan operasionalnya tanpa membuat pengganti",
        "Dibenahi secara menyeluruh (reengineering) atau diganti dengan sistem baru yang lebih baik",
        "Dibiarkan dan dirawat seperti biasa tanpa perubahan struktur apa pun",
        "Dipindahkan menjadi kode statis tanpa basis data agar tidak ada yang menyentuh rumus"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nEmpat kuadran Legacy System (Nilai Bisnis vs Mutu Sistem):\n• Nilai tinggi, mutu rendah -> Dibenahi (reengineering) atau diganti (seperti kasus spreadsheet lama diganti aplikasi web peminjaman ruang).\n• Nilai tinggi, mutu tinggi -> Dirawat biasa.\n• Nilai rendah, mutu rendah -> Dihentikan.\n• Nilai rendah, mutu tinggi -> Dirawat seadanya / ganti produk jadi.\n\n🎯 Jawaban Akhir:\nDibenahi secara menyeluruh (reengineering) atau diganti dengan sistem baru yang lebih baik."
    },
    {
      "id": "uas_rpl_49",
      "topic": "Pekan 11a · Alur Manajemen Perubahan & Analisis Dampak",
      "question": "Dalam alur Manajemen Perubahan dari permintaan hingga rilis (Permintaan -> Analisis dampak -> Keputusan -> Implementasi -> Uji regresi -> Rilis), instrumen apakah yang paling membantu tim pada tahap 'Analisis dampak' untuk melacak kebutuhan, komponen, dan daftar test case mana saja yang terdampak oleh Change Request (CR-007)?",
      "code": "CR-007: Menambah peminjaman proyektor\nKebutuhan terdampak : KF-01, KF-02, KF-09\nKomponen terdampak  : Tampilan, Penjadwalan, Penyimpanan\nTest case diulang   : TC-01..TC-07 + TC baru untuk KF-09",
      "options": [
        "Diagram Semantic Versioning (MAYOR.MINOR.PATCH)",
        "Traceability Matrix (Matriks Ketertelusuran)",
        "Log error produksi server email",
        "Angket kepuasan pengguna sebelum deployment"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSesuai contoh formulir `CR-007` (Hal 13): daftar kebutuhan, komponen, dan test case yang terdampak diperoleh dari Traceability Matrix (pertemuan 6a & 10a) sebelum pihak berwenang mengambil keputusan menyetujui, menunda, atau menolak perubahan.\n\n🎯 Jawaban Akhir:\nTraceability Matrix (Matriks Ketertelusuran)."
    },
    {
      "id": "uas_rpl_50",
      "topic": "Pekan 11a · Tujuan Uji Regresi Sebelum Rilis Perubahan",
      "question": "Setelah pengembang selesai menambahkan fitur peminjaman proyektor (`CR-007`) pada rilis `1.1.0`, tim tidak cukup hanya menguji fitur proyektor yang baru, melainkan wajib menjalankan ulang `TC-01` sampai `TC-07` yang sudah pernah lulus sebelumnya. Pengujian ulang ini disebut _____ dan bertujuan untuk _____.",
      "options": [
        "Uji penerimaan; melatih petugas ruang cara mengisi formulir peminjaman proyektor",
        "Uji regresi; memastikan perubahan baru tidak merusak fitur lama yang sebelumnya sudah berjalan benar",
        "Inspeksi statis; memeriksa gaya penulisan indentasi serta komentar pada cabang baru",
        "Big bang deployment; menggantikan seluruh server produksi lama menjadi layanan cloud"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nUji regresi (regression testing) adalah menjalankan ulang test case lama setelah ada perubahan kode (ditambah test case fitur baru) untuk memastikan perubahan atau perbaikan tersebut tidak menimbulkan bug baru (regresi) pada bagian yang sebelumnya sudah benar.\n\n🎯 Jawaban Akhir:\nUji regresi; memastikan perubahan baru tidak merusak fitur lama yang sebelumnya sudah berjalan benar."
    }
  ]
};

export const MODULE_NAMES = {
  "sdlc_uml": "1. SDLC, Analisis Kebutuhan, UML & Pengujian",
  "uas_rpl": "2. Prediksi UAS RPL (50 Soal — Pekan 9–11)"
};

export const DIKTAT = [
  {
    "title": "Ringkasan Rekayasa Perangkat Lunak (Dasar)",
    "points": [
      "SDLC: Tahapan Waterfall (terencana) vs Agile/Scrum (iteratif cepat dalam Sprint 1-4 minggu).",
      "UML: Use Case (perilaku pengguna), Activity Diagram (alur kerja), Class Diagram (struktur entitas & relasi).",
      "Prinsip Desain: High Cohesion (fokus satu tanggung jawab) dan Low Coupling (kemandirian modul).",
      "Testing: Black Box (uji fungsionalitas input/output) vs White Box (uji alur logika kode internal)."
    ]
  },
  {
    "title": "Pekan 9a · Implementasi Perangkat Lunak (Sub-CPMK24)",
    "points": [
      "Implementasi mewujudkan rancangan menjadi kode berjalan; dalam praktik perancangan & implementasi berjalan bolak-balik saat kendala rancangan ditemukan.",
      "Traceability komponen: Kebutuhan (KF-02) -> Komponen (Penjadwalan) -> Antarmuka (`cekBentrok`) -> Kode; akses komponen lain lewat antarmuka menjaga coupling longgar.",
      "4 Persoalan Implementasi (Sommerville 7.3): koding/debugging, memakai ulang (reuse), manajemen konfigurasi, pengembangan host–target.",
      "4 Tingkat Reuse: Abstraksi (design pattern) -> Objek (library) -> Komponen (widget siap pakai) -> Sistem (aplikasi utuh); hemat waktu tapi perlu penyesuaian & bergantung pihak lain.",
      "Kriteria Pilih Teknologi: Jenis aplikasi, Kebutuhan non-fungsional, Kemampuan tim, Pustaka/komunitas, Lingkungan target, Biaya/dukungan (harus tertelusur dari kebutuhan).",
      "Clean Code & Prinsip Pressman: Sebelum (paham rancangan & struktur data), Saat (nama bermakna, konstanta bernama, 1 fungsi 1 tugas / cohesion, komentar alasan), Sesudah (code review, unit test, refactoring).",
      "Version Control (Git): Repository menyimpan riwayat; Commit merekam perubahan; Branch memisah pekerjaan; Merge menggabung ke utama; Conflict (baris sama diubah 2 orang) wajib diselesaikan manusia."
    ]
  },
  {
    "title": "Pekan 9b · Konsep Dasar Pengujian Perangkat Lunak (Sub-CPMK24)",
    "points": [
      "Biaya perbaikan kesalahan naik drastis dari fase Kebutuhan -> Perancangan -> Implementasi -> Pengujian -> Setelah dirilis.",
      "2 Tujuan Pengujian (Sommerville): Pengujian Validasi (tunjukkan kebutuhan terpenuhi) & Defect Testing (temukan perilaku salah). Dijkstra: pengujian menunjukkan ada kesalahan, tidak membuktikan kesalahan tidak ada.",
      "Rantai: Kesalahan manusia (Error) -> Cacat kode (Defect/Bug, misal `durasi >= 4`) -> Kegagalan saat jalan (Failure). Test case berisi keadaan awal, masukan, dan keluaran yang diharapkan.",
      "Verifikasi vs Validasi (Boehm): Verifikasi = membangun produk DENGAN BENAR (sesuai spesifikasi); Validasi = membangun produk YANG BENAR (sesuai kebutuhan nyata pengguna). Bisa lolos verifikasi tapi gagal validasi.",
      "Statis (tinjauan/inspeksi tanpa menjalankan program: bisa sebelum selesai & temukan banyak cacat sekaligus) vs Dinamis (menjalankan program: ukur perilaku nyata & kecepatan).",
      "4 Tingkatan Model V: Unit (<-> Rancangan komponen), Integrasi (<-> Rancangan arsitektur), Sistem (<-> Spesifikasi sistem), Penerimaan (<-> Kebutuhan pengguna).",
      "Black-box (dari spesifikasi input-output tanpa lihat kode) vs White-box (dari struktur kode, uji tiap cabang `jika`)."
    ]
  },
  {
    "title": "Pekan 10a · Menyusun Test Case: EP & BVA (Sub-CPMK24)",
    "points": [
      "Masalah jumlah masukan: menguji semua mustahil, asal pilih berisiko; solusi sistematis memakai Equivalence Partitioning (EP) & Boundary Value Analysis (BVA).",
      "Equivalence Partitioning: kelompokkan nilai berperilaku sama, cukup 1 wakil per kelas. Pedoman Pressman: Rentang/Nilai tertentu (1 sah, 2 tidak sah); Anggota himpunan/Boolean (1 sah, 1 tidak sah).",
      "Boundary Value Analysis: bug paling sering tertukar `>` vs `>=`; uji tepat di batas, tepat di bawah, dan tepat di atas batas (contoh 1–40 -> 0, 1, 2 & 39, 40, 41; tanggal H-14..H-1 -> H-15, H-14, H-13 & H-2, H-1, H).",
      "Cacat `durasi >= 4` pada batas maksimal 4 jam HANYA tertangkap oleh nilai uji tepat 4 jam.",
      "Keluaran yang diharapkan harus spesifik & dapat dinilai Ya/Tidak (jangan samar seperti 'Sistem berjalan baik'). Saat dijalankan tambah kolom hasil sebenarnya & status lulus/gagal.",
      "Traceability Matrix test case ke kebutuhan langsung mengungkap kebutuhan yang belum diuji (seperti KF-02 dan KF-03)."
    ]
  },
  {
    "title": "Pekan 10b · Deployment Perangkat Lunak (Sub-CPMK25)",
    "points": [
      "5 Tahap Deployment: Build -> Rilis -> Pasang & atur -> Serah terima -> Operasi.",
      "3 Lingkungan: Pengembangan (laptop + data contoh), Pengujian/Staging (semirip produksi + data uji), Produksi (server nyata + data asli). Staging mencegah masalah 'di laptop jalan, di server tidak'.",
      "6 Daftar Periksa Produksi: Server & jaringan, Basis data & data awal, Konfigurasi (email/zona waktu), Keamanan (akun & HTTPS), Cadangan (backup terjadwal & SUDAH dicoba restore), Dokumentasi & pelatihan.",
      "5 Prinsip Pressman: kelola harapan, paket lengkap diuji bersama, dukungan/lapor siap, panduan MEMAKAI (bukan cuma memasang), perbaiki dulu baru serahkan.",
      "Semantic Versioning (`MAYOR.MINOR.PATCH`): 1.0.0 awal -> 1.0.1 patch/perbaikan -> 1.1.0 fitur baru -> 2.0.0 perubahan besar. Paket rilis memuat program, konfigurasi, data awal, petunjuk pasang, & release notes.",
      "4 Strategi: Big bang (cepat tapi semua terdampak jika gagal), Bertahap/Phased (per unit/gedung), Paralel (lama & baru jalan bareng: paling aman), Rilis terbatas/Pilot-Canary (kelompok kecil dulu).",
      "CI (gabung & uji otomatis berkali-kali sehari), CD (setiap versi lolos uji selalu siap rilis), Manajemen Konfigurasi (versi, build, perubahan, rilis), serta Log Produksi (`INFO`/`ERROR`) untuk melacak keluhan."
    ]
  },
  {
    "title": "Pekan 11a · Evolusi & Pemeliharaan Perangkat Lunak (Sub-CPMK25)",
    "points": [
      "Biaya terbesar terjadi SETELAH rilis (gunung es Sommerville): sistem dipakai belasan tahun, pengembang berganti, rancangan awal menentukan biaya ubah.",
      "4 Tahap Hidup (Rajlich & Bennett): Pengembangan -> Evolusi (masih rutin tambah fitur) -> Servis (hanya perbaikan kecil seperlunya) -> Pensiun (hentikan & pindahkan data).",
      "Hukum Lehman: Perubahan terus-menerus, Kerumitan makin bertambah (jika tak dirapikan), Pertumbuhan berlanjut, Mutu menurun (bila tak dirawat/disesuaikan).",
      "4 Jenis Pemeliharaan: Korektif (perbaiki bug, misal notif ganda / salah batas 4 jam), Adaptif (lingkungan berubah, misal pindah cloud / peramban versi baru bikin berantakan), Perfektif (tambah fitur/tingkatkan performa sesuai user), Preventif (cegah masalah masa depan, misal pecah fungsi).",
      "Refactoring (merapikan sedikit demi sedikit rutin) vs Reengineering (benahi besar-besaran satu proyek tersendiri); kesamaan: keduanya TIDAK menambah fungsi baru.",
      "Matriks Legacy System: Nilai tinggi + Mutu rendah -> Reengineering atau ganti; Nilai tinggi + Mutu tinggi -> Rawat biasa; Nilai rendah + Mutu tinggi -> Rawat seadanya/COTS; Nilai rendah + Mutu rendah -> Hentikan.",
      "Manajemen Perubahan (6 langkah): Permintaan (CR) -> Analisis dampak (pakai Traceability Matrix) -> Keputusan -> Implementasi (di branch) -> Uji Regresi (jalankan ulang TC lama + TC baru) -> Rilis."
    ]
  }
];
