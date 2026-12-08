export const BANK_SOAL = {

  "prediksi_kuis_2": [
    {
      "id": "kuis2_1",
      "topic": "Bab 2: Kinerja & Hukum Amdahl (Amdahl's Law)",
      "question": "Sebuah program komputer memiliki 60% porsi kode yang dapat dieksekusi secara paralel menggunakan coprocessor grafis (GPU). Jika GPU tersebut mampu mempercepat porsi paralel tersebut sebesar 4 kali lipat, berapakah perkiraan percepatan keseluruhan (overall speedup) dari sistem tersebut berdasarkan Hukum Amdahl?",
      "code": "// Formula Amdahl's Law:\n// Speedup S = 1 / [ (1 - f) + (f / s) ]\n// Dimana:\n// f = fraksi komputasi paralel = 0.60\n// s = faktor percepatan pada fraksi f = 4.0",
      "dataPills": ["f = 0.60", "s = 4.0x", "(1-f) = 0.40"],
      "options": [
        "1.82 kali lipat",
        "2.40 kali lipat",
        "3.20 kali lipat",
        "4.00 kali lipat"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Hukum Amdahl):\nPercepatan keseluruhan sistem dibatasi oleh bagian program yang tidak dapat ditingkatkan (bagian serial).\n\n📊 Langkah Perhitungan:\n1. Hitung fraksi serial: (1 - f) = 1 - 0.60 = 0.40\n2. Hitung waktu eksekusi paralel yang baru: f / s = 0.60 / 4 = 0.15\n3. Jumlahkan waktu total baru: 0.40 + 0.15 = 0.55\n4. Hitung Speedup total S = 1 / 0.55 = 100 / 55 ≈ 1.818x (dibulatkan menjadi 1.82x).\n\n🎯 Jawaban Akhir:\n1.82 kali lipat (Opsi A)."
    },
    {
      "id": "kuis2_2",
      "topic": "Bab 9: Standar Floating Point IEEE 754 32-Bit",
      "question": "Nilai desimal pecahan bertanda -13.625 jika dikonversikan ke dalam format bilangan titik mengambang (Floating Point) presisi tunggal IEEE 754 32-bit akan menghasilkan representasi heksadesimal senilai:",
      "code": "// Format IEEE 754 Single Precision 32-Bit:\n// [1 bit Sign] [8 bit Biased Exponent (Bias 127)] [23 bit Mantissa/Fraction]",
      "options": [
        "0xC15A0000",
        "0x415A0000",
        "0xC1DA0000",
        "0x42360000"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Konversi IEEE 754 Single Precision):\n1. Tanda (Sign): Nilai negatif, maka Sign bit S = 1.\n2. Biner Desimal:\n   • 13 = 1101₂\n   • 0.625 = 0.5 + 0.125 = 2⁻¹ + 2⁻³ = 0.101₂\n   • Nilai biner = -1101.101₂\n3. Normalisasi Ilmiah:\n   -1101.101₂ = -1.101101₂ × 2³ (Eksponen aktual e = 3).\n4. Biased Exponent (8 bit, bias 127):\n   E = e + 127 = 3 + 127 = 130 = 10000010₂.\n5. Mantissa (23 bit, leading 1 dibuang):\n   10110100000000000000000₂.\n6. Gabungkan 32-bit biner:\n   1 10000010 10110100000000000000000\n   Kelompokkan per 4-bit:\n   1100 0001 0101 1010 0000 0000 0000 0000₂ = 0xC15A0000.\n\n🎯 Jawaban Akhir:\n0xC15A0000 (Opsi A)."
    },
    {
      "id": "kuis2_3",
      "topic": "Bab 9: Algoritma Perkalian Booth (Two's Complement)",
      "question": "Pada Algoritma Perkalian Booth untuk bilangan bertanda, operasi apakah yang harus dilakukan oleh prosesor ketika memeriksa dua bit kontrol terakhir (Q₀, Q₋₁) dan menemukan kombinasinya bernilai (1, 0)?",
      "code": "// Booth's Transition Table:\n// (Q0, Q-1) = (0, 0) -> No Op\n// (Q0, Q-1) = (0, 1) -> ??\n// (Q0, Q-1) = (1, 0) -> ??\n// (Q0, Q-1) = (1, 1) -> No Op",
      "options": [
        "Lakukan pengurangan A ← A - M, kemudian lakukan Arithmetic Shift Right (ASR) pada register gabungan [A, Q, Q₋₁]",
        "Lakukan penambahan A ← A + M, kemudian lakukan Logical Shift Left (LSL) pada register",
        "Hanya lakukan Arithmetic Shift Right tanpa operasi aritmatika pada akumulator A",
        "Putar register Q ke kiri dan setel carry flag menjadi 1"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Aturan Transisi Algoritma Booth):\n• (Q₀, Q₋₁) = (1, 0): Menandakan awal dari rangkaian deretan bit 1. Operasi: Kurangkan Multiplicand dari Akumulator (A ← A - M), lalu lakukan pergeseran aritmatika ke kanan (Arithmetic Shift Right / ASR) 1 bit pada [A, Q, Q₋₁].\n• (Q₀, Q₋₁) = (0, 1): Menandakan akhir dari rangkaian deretan bit 1. Operasi: Tambahkan Multiplicand ke Akumulator (A ← A + M), lalu ASR.\n• (Q₀, Q₋₁) = (0, 0) atau (1, 1): Tidak ada operasi penjumlahan/pengurangan, hanya lakukan pergeseran ASR.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_4",
      "topic": "Bab 4: Pemetaan Cache Set-Associative Mapping",
      "question": "Sebuah sistem komputer menggunakan arsitektur alamat memori fisik 32-bit. Kapasitas memori cache adalah 64 KB dengan ukuran blok (line size) sebesar 16 Byte. Jika cache tersebut dikonfigurasikan dengan pemetaan 4-Way Set-Associative, bagaimanakah pembagian bit alamat untuk [Tag | Set / Index | Word / Offset]?",
      "code": "// Cache Specs:\n// Physical Address = 32 bit\n// Cache Size = 64 KB = 2^16 Byte\n// Block Size = 16 Byte = 2^4 Byte\n// Associativity = 4-way",
      "dataPills": ["32-bit Addr", "64 KB Cache", "16B Block", "4-Way"],
      "options": [
        "Tag = 18 bit, Set = 10 bit, Word = 4 bit",
        "Tag = 16 bit, Set = 12 bit, Word = 4 bit",
        "Tag = 20 bit, Set = 8 bit, Word = 4 bit",
        "Tag = 14 bit, Set = 14 bit, Word = 4 bit"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perhitungan Bit Set-Associative Cache):\n1. Bit Word / Offset:\n   Ukuran blok = 16 Byte = 2⁴ Byte → butuh 4 bit Word Offset.\n2. Hitung Total Lines (Slot) di Cache:\n   Total Lines = 64 KB / 16 Byte = 65,536 / 16 = 4,096 lines.\n3. Hitung Jumlah Set (karena 4-way set associative):\n   Jumlah Set = Total Lines / 4 = 4,096 / 4 = 1,024 set = 2¹⁰ set → butuh 10 bit Set Index.\n4. Hitung Bit Tag:\n   Panjang alamat total = 32 bit.\n   Tag = 32 - (Set + Word) = 32 - (10 + 4) = 32 - 14 = 18 bit.\n\n🎯 Jawaban Akhir:\nTag = 18 bit, Set = 10 bit, Word = 4 bit (Opsi A)."
    },
    {
      "id": "kuis2_5",
      "topic": "Bab 5: Kode Hamming Error-Correcting (SEC-DED)",
      "question": "Sebuah word data memori memiliki panjang 8 bit (M = 8). Berapakah jumlah bit paritas minimum (k) yang wajib ditambahkan agar sistem mampu menerapkan koreksi kesalahan bit tunggal (Single Error Correction / SEC) berdasarkan rumus Hamming?",
      "code": "// Rumus Koreksi Hamming:\n// 2^k >= M + k + 1\n// M = 8 bit data",
      "options": [
        "4 bit paritas",
        "3 bit paritas",
        "5 bit paritas",
        "8 bit paritas"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Pertidaksamaan Hamming):\nRumus: 2^k ≥ M + k + 1, dengan M = 8 bit data.\n• Uji k = 3: 2³ = 8 ≥ 8 + 3 + 1 = 12 (Salah, 8 < 12).\n• Uji k = 4: 2⁴ = 16 ≥ 8 + 4 + 1 = 13 (Benar, 16 ≥ 13!).\nJadi dibutuhkan minimal 4 bit paritas (k = 4) yang diletakkan pada posisi bit pangkat dua (posisi 1, 2, 4, dan 8). Panjang total codeword menjadi 12 bit.\n\n🎯 Jawaban Akhir:\n4 bit paritas (Opsi A)."
    },
    {
      "id": "kuis2_6",
      "topic": "Bab 8: Memori Virtual & Effective Access Time (EAT)",
      "question": "Sebuah prosesor mengakses memori virtual dengan bantuan Translation Lookaside Buffer (TLB). Waktu pencarian TLB adalah 10 ns dan waktu akses ke memori fisik (RAM) adalah 100 ns. Jika tingkat keberhasilan TLB (Hit Ratio) adalah 90% (0.90), berapakah Waktu Akses Efektif (Effective Access Time / EAT) sistem?",
      "code": "// Parameter:\n// Hit Ratio (h) = 0.90\n// TLB Search Time = 10 ns\n// RAM Access Time = 100 ns\n// EAT = h * (t_TLB + t_RAM) + (1 - h) * (t_TLB + 2 * t_RAM)",
      "dataPills": ["Hit = 90%", "t_TLB = 10ns", "t_RAM = 100ns"],
      "options": [
        "120 ns",
        "110 ns",
        "135 ns",
        "190 ns"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perhitungan EAT Memori Virtual):\n1. Kondisi TLB Hit (probabilitas 0.90):\n   Waktu = t_TLB + t_RAM = 10 ns + 100 ns = 110 ns.\n2. Kondisi TLB Miss (probabilitas 0.10):\n   CPU harus mencari di TLB (10 ns) → gagal → membaca Page Table di RAM (100 ns) → mengakses alamat data fisik di RAM (100 ns).\n   Total waktu Miss = 10 + 100 + 100 = 210 ns.\n3. Hitung Rata-rata EAT:\n   EAT = (0.90 × 110 ns) + (0.10 × 210 ns)\n   EAT = 99 ns + 21 ns = 120 ns.\n\n🎯 Jawaban Akhir:\n120 ns (Opsi A)."
    },
    {
      "id": "kuis2_7",
      "topic": "Bab 10: Arsitektur Endianness (Little vs Big Endian)",
      "question": "Sebuah nilai integer 32-bit heksadesimal 0x5A8B2C4F disimpan pada alamat memori mulai dari 0x1000 hingga 0x1003. Pada sistem yang menggunakan arsitektur Little-Endian (seperti x86), apakah isi nilai byte pada alamat memori 0x1000?",
      "code": "// Word: 0x 5A 8B 2C 4F\n// Byte: MSB = 5A, Mid1 = 8B, Mid2 = 2C, LSB = 4F\n// Memory Address: 0x1000, 0x1001, 0x1002, 0x1003",
      "options": [
        "0x4F",
        "0x5A",
        "0x8B",
        "0x2C"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Little-Endian vs Big-Endian):\n• Nilai data: MSB = 0x5A, LSB = 0x4F.\n• Prinsip Little-Endian (Little End first): Byte paling tidak berbobot (Least Significant Byte / LSB) disimpan di alamat memori terendah.\n  - Alamat 0x1000: 0x4F (LSB)\n  - Alamat 0x1001: 0x2C\n  - Alamat 0x1002: 0x8B\n  - Alamat 0x1003: 0x5A (MSB)\n• Pada Big-Endian (Big End first), alamat 0x1000 justru akan menyimpan MSB (0x5A).\n\n🎯 Jawaban Akhir:\n0x4F (Opsi A)."
    },
    {
      "id": "kuis2_8",
      "topic": "Bab 13/14: Pipeline Hazards & Data Forwarding",
      "question": "Diberikan dua baris instruksi bahasa assembly berikut:\nI1: ADD R1, R2, R3   // R1 <- R2 + R3\nI2: SUB R4, R1, R5   // R4 <- R1 - R5\nJenis ketergantungan data (Data Hazard) apakah yang terjadi antara instruksi I1 dan I2, dan bagaimanakah cara prosesor menanganinya tanpa menyisipkan stall (bubble)?",
      "code": "// Pipeline Dependency:\n// I1 produces result in R1 at Write-Back (WB) stage\n// I2 requires R1 at Execute (EX) stage",
      "options": [
        "Read-After-Write (RAW) / True Data Dependency; ditangani menggunakan teknik Operand Forwarding (Bypassing)",
        "Write-After-Read (WAR) / Anti-dependency; ditangani dengan mematikan clock prosesor",
        "Write-After-Write (WAW) / Output dependency; ditangani dengan branch prediction",
        "Structural Hazard; ditangani dengan mengganti RAM utama"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Pipeline Data Hazard):\n• RAW (Read-After-Write): Terjadi saat I2 mencoba membaca register (R1) sebelum I1 selesai menuliskan hasil kalkulasinya ke register tersebut. Ini adalah ketergantungan sejati (true dependency).\n• Solusi Tanpa Stall (Forwarding/Bypassing): Hasil kalkulasi I1 yang baru keluar dari ALU pada akhir tahap Execute (EX) langsung diumpankan (forward) melalui bus internal ke input ALU untuk I2 pada siklus berikutnya, tanpa harus menunggu I1 melewati tahap Write-Back (WB).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_9",
      "topic": "Bab 5: Struktur Fisik SRAM vs DRAM",
      "question": "Mengapa memori Static RAM (SRAM) memiliki kecepatan akses yang jauh lebih tinggi dibanding Dynamic RAM (DRAM), namun tidak digunakan sebagai memori utama komputer?",
      "code": "// SRAM Cell: 6 Transistors (Flip-flop bistable latch, no leakage)\n// DRAM Cell: 1 Transistor + 1 Capacitor (Charges leak, requires periodic refresh)",
      "options": [
        "Karena sel SRAM menggunakan rangkaian bistable 6-transistor tanpa kapasitor sehingga tidak butuh penyegaran (refresh), namun ukurannya besar dan biayanya sangat mahal",
        "Karena SRAM hanya bisa menyimpan angka 0 sedangkan DRAM menyimpan angka 1",
        "Karena SRAM memerlukan pendingin nitrogen cair agar tidak meleleh",
        "Karena DRAM dibuat dari serat kaca sedangkan SRAM dibuat dari tembaga"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perbandingan Fundamental SRAM vs DRAM):\n• SRAM (Static RAM): Dibuat dari konfigurasi gerbang logika flip-flop 6 transistor (6T). Data stabil selama ada daya listrik, tidak ada muatan yang bocor, dan tidak membutuhkan siklus penyegaran (refresh cycle). Sangat cepat (1-5 ns), tapi makan tempat di die silikon dan harganya mahal → ideal untuk Cache L1/L2/L3.\n• DRAM (Dynamic RAM): Tiap bit hanya terdiri dari 1 transistor dan 1 kapasitor kecil (1T-1C). Muatan kapasitor bocor dalam hitungan milidetik sehingga wajib di-refresh berkala. Lebih lambat, tapi sangat rapat dan murah per gigabyte → ideal untuk Main Memory (RAM).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_10",
      "topic": "Bab 7: Direct Memory Access (DMA) & Cycle-Stealing",
      "question": "Pada arsitektur sistem I/O, bagaimanakah kontroler Direct Memory Access (DMA) mentransfer blok data berkecepatan tinggi ke memori utama tanpa membebani CPU secara berlebihan?",
      "code": "// DMA Operation:\n// CPU inisialisasi parameter transfer -> DMA ambil alih bus -> Cycle-Stealing -> DMA kirim interupsi penutup",
      "options": [
        "DMA meminjam satu siklus bus CPU (Cycle-Stealing) untuk memindahkan tiap word data langsung ke RAM, dan hanya mengirim satu sinyal interupsi saat seluruh blok data selesai ditransfer",
        "DMA memaksa CPU berhenti beroperasi permanen hingga komputer dimatikan",
        "DMA mengeksekusi instruksi perulangan IN dan OUT pada register akumulator CPU",
        "DMA mengubah data hard disk menjadi sinyal suara"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Prinsip Kerja DMA & Cycle Stealing):\n1. CPU mendelegasikan tugas: CPU hanya menulis alamat asal, alamat tujuan, dan jumlah byte ke register DMA, lalu CPU bebas mengerjakan proses komputasi lain.\n2. Cycle Stealing: Setiap kali modul DMA siap memindahkan satu word data, DMA mengambil alih bus sistem selama tepat satu siklus bus clock dari CPU.\n3. Interupsi Tunggal: Setelah seluruh blok (misal 4 KB data disk) selesai disalin ke RAM, kontroler DMA membangkitkan tepat 1 interupsi penutup ke CPU untuk memberi tahu bahwa transfer telah tuntas.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_11",
      "topic": "Bab 6: Arsitektur RAID (RAID 5 vs RAID 6)",
      "question": "Sebuah server basis data membutuhkan kapasitas penyimpanan yang besar dengan toleransi kerusakan perangkat keras. Apakah keunggulan utama arsitektur RAID 6 dibandingkan dengan RAID 5 saat terjadi kegagalan disk?",
      "code": "// RAID Comparison:\n// RAID 5: Distributed single parity -> Toleransi max 1 disk failure\n// RAID 6: Distributed dual parity (P + Q) -> Toleransi max 2 disk failures",
      "options": [
        "RAID 6 menggunakan skema dual-parity terdistribusi sehingga tetap dapat beroperasi normal dan memulihkan data meskipun terjadi kerusakan hingga 2 hard disk secara bersamaan",
        "RAID 6 tidak memerlukan hard disk tambahan untuk menyimpan bit paritas",
        "RAID 6 melipatgandakan kecepatan putaran motor piringan hard disk",
        "RAID 6 menghapus seluruh file virus secara otomatis"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (RAID 5 vs RAID 6):\n• RAID 5: Menggunakan paritas tunggal terdistribusi (XOR). Membutuhkan minimal 3 disk. Hanya mampu menoleransi kehilangan tepat 1 disk. Jika disk kedua rusak sebelum proses rebuild selesai, seluruh data hilang.\n• RAID 6: Menggunakan dua blok paritas independen terdistribusi (misalnya skema XOR dan Reed-Solomon P+Q). Membutuhkan minimal 4 disk. Sanggup bertahan dari kegagalan 2 disk secara bersamaan, memberikan keandalan jauh lebih tinggi pada array disk berkapasitas masif.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_12",
      "topic": "Digital Logic: Karnaugh Map & Gerbang Universal",
      "question": "Mengapa dalam perancangan sirkuit digital modern gerbang NAND dan NOR disebut sebagai 'Gerbang Universal' (Universal Gates)?",
      "code": "// Universal Logic Gates:\n// AND, OR, dan NOT dapat direalisasikan seluruhnya hanya dengan kombinasi gerbang NAND (atau NOR)",
      "options": [
        "Karena sembarang fungsi logika Boolean (termasuk AND, OR, dan NOT) dapat diimplementasikan sepenuhnya hanya menggunakan kombinasi jenis gerbang tersebut saja",
        "Karena gerbang tersebut dapat beroperasi di seluruh dunia tanpa tegangan listrik",
        "Karena gerbang tersebut hanya memiliki 1 input dan tidak memiliki output",
        "Karena gerbang tersebut dibuat oleh konsorsium PBB"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Gerbang Universal):\n• Definisi Universal: Sekumpulan gerbang logika dikatakan fungsional komplit / universal bila dapat merepresentasikan ketiga operasi logika dasar: konjungsi (AND), disjungsi (OR), dan negasi (NOT).\n• Pembuktian NAND:\n  1. NOT A = A NAND A\n  2. A AND B = (A NAND B) NAND (A NAND B)\n  3. A OR B = (A NAND A) NAND (B NAND B)  [Hukum De Morgan]\nHal ini sangat menyederhanakan proses fabrikasi sirkuit terpadu (IC) karena pabrik hanya perlu mencetak satu jenis sirkuit dasar secara berulang.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_13",
      "topic": "Bab 1: Komputer IAS & Register Eksekusi Instruksi",
      "question": "Pada arsitektur komputer IAS (Von Neumann klasik), sebuah word memori 40-bit dapat memuat dua instruksi 20-bit (Instruksi Kiri dan Instruksi Kanan). Register internal manakah yang berfungsi menampung sementara instruksi sebelah kanan saat instruksi sebelah kiri sedang dieksekusi?",
      "code": "// IAS Memory Word (40 bits):\n// [ 8b Opcode | 12b Address ] (Left)  |  [ 8b Opcode | 12b Address ] (Right)\n// Execution: Left -> IR/MAR, Right -> IBR",
      "options": [
        "Instruction Buffer Register (IBR)",
        "Memory Buffer Register (MBR)",
        "Accumulator (AC)",
        "Multiplier Quotient (MQ)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Register Komputer IAS):\n• IBR (Instruction Buffer Register): Menampung instruksi sebelah kanan (right-hand instruction) dari word memori 40-bit agar saat eksekusi instruksi kiri selesai, prosesor tidak perlu melakukan siklus baca memori (memory fetch) kedua.\n• MBR: Berisi word yang baru dibaca dari atau akan ditulis ke memori.\n• MAR: Menentukan alamat memori yang akan dibaca/ditulis.\n• IR: Memuat 8-bit kode operasi (opcode) instruksi yang sedang dieksekusi.\n• AC & MQ: Menampung operan dan hasil operasi ALU sementara.\n\n🎯 Jawaban Akhir:\nInstruction Buffer Register (IBR) (Opsi A)."
    },
    {
      "id": "kuis2_14",
      "topic": "Bab 8: Fenomena Thrashing pada Memori Virtual",
      "question": "Pada sistem operasi yang menerapkan sistem Paging Memori Virtual, kondisi apakah yang menyebabkan timbulnya fenomena 'Thrashing' (Labrakan) dan apa dampak langsungnya terhadap performa komputer?",
      "code": "// Thrashing Cause & Effect:\n// Total Working Sets > Physical RAM Size -> Continuous Page Faults -> CPU spends all time Swapping -> CPU Utilization drops to ~0%",
      "options": [
        "Jumlah ukuran gabungan working set seluruh proses melebihi kapasitas RAM fisik sehingga sistem terjebak dalam siklus pertukaran halaman (swapping) terus-menerus dan utilisasi CPU merosot tajam",
        "Hard disk komputer kehabisan ruang penyimpanan akibat virus trojan",
        "Kabel bus data terputus sehingga monitor tidak dapat menampilkan gambar",
        "Cache L1 terlalu cepat sehingga memori utama mengalami panas berlebih"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Fenomena Thrashing):\n• Penyebab: Saat derajat multiprogramming terlalu tinggi atau memori fisik terlalu terbatas, alokasi frame halaman untuk tiap proses lebih kecil dari himpunan halaman yang aktif digunakan (Working Set). Akibatnya, setiap kali suatu halaman dieksekusi, halaman lain yang segera dibutuhkan terpaksa dibuang ke disk.\n• Dampak: Page fault terjadi berulang-ulang tanpa henti. Antrean I/O disk menjadi penuh sesak, prosesor menghabiskan hampir 100% waktunya hanya untuk menunggu operasi I/O swapping halaman disk alih-alih mengeksekusi instruksi program, dan utilisasi komputasi CPU runtuh mendekati nol.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
      "id": "kuis2_15",
      "topic": "Bab 10: Fitur ISA ARM (Eksekusi Kondisional & Link Register)",
      "question": "Arsitektur ARM memiliki keistimewaan desain di mana hampir setiap instruksinya memuat kode kondisi 4-bit, serta menyediakan instruksi Branch with Link (BL). Mengapa mekanisme panggilan prosedur via instruksi 'BL' pada ARM dinilai jauh lebih cepat daripada mekanisme 'CALL' pada arsitektur x86?",
      "code": "// Procedure Call Comparison:\n// x86 CALL : PUSH return address to Stack in RAM (slow memory write)\n// ARM BL   : Copies (PC + 4) directly to Link Register R14 (fast register write)",
      "options": [
        "Karena instruksi BL otomatis menyimpan alamat kembali (return address) langsung ke register internal (Link Register / R14) tanpa perlu melakukan operasi push yang lambat ke memori stack di RAM",
        "Karena instruksi BL menghapus seluruh instruksi berikutnya dari sistem operasi",
        "Karena arsitektur ARM tidak memerlukan sinyal clock untuk memanggil fungsi",
        "Karena ARM mengeksekusi fungsi di dalam chip kartu grafis eksternal"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Keunggulan Branch with Link ARM):\n• Pada arsitektur CISC seperti x86, instruksi CALL harus melakukan operasi PUSH alamat kembali ke dalam struktur Stack di RAM utama (yang memerlukan siklus tulis memori dan manipulasi Stack Pointer ESP).\n• Pada RISC ARM, instruksi BL otomatis menyalin alamat instruksi berikutnya (PC + 4) secara instan ke dalam register fisik prosesor yaitu Link Register (R14 / LR). Karena register internal berada di dalam inti CPU, latensi operasinya hanya 1 siklus clock tanpa overhead akses memori RAM.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },

    {
        "id": "kuis2_16",
        "topic": "Bab 2: Perhitungan Waktu Eksekusi CPU & MIPS",
        "question": "Sebuah prosesor berjalan pada frekuensi clock 2.0 GHz (2 × 10⁹ Hz). Suatu program uji memerlukan 10⁷ instruksi untuk diselesaikan dengan rata-rata Cycles Per Instruction (CPI) sebesar 2.5. Berapakah waktu eksekusi CPU (CPU Execution Time) dan nilai rating MIPS dari prosesor tersebut?",
        "code": "// Rumus CPU Time: T = (Instruction Count * CPI) / Clock Rate\n// Rumus MIPS: MIPS = Clock Rate / (CPI * 10^6)",
        "dataPills": [
            "f = 2.0 GHz",
            "I = 10^7 inst",
            "CPI = 2.5"
        ],
        "options": [
            "Waktu = 12.5 ms, MIPS = 800",
            "Waktu = 25.0 ms, MIPS = 500",
            "Waktu = 5.0 ms, MIPS = 1000",
            "Waktu = 1.25 ms, MIPS = 400"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Metrik Performa CPU):\n1. Hitung Waktu Eksekusi CPU (T):\n   Total siklus clock = I × CPI = 10⁷ × 2.5 = 25 × 10⁶ siklus.\n   T = Total Siklus / Frekuensi = (25 × 10⁶) / (2 × 10⁹) = 12.5 × 10⁻³ detik = 12.5 milidetik (ms).\n2. Hitung Nilai MIPS (Million Instructions Per Second):\n   MIPS = f / (CPI × 10⁶) = (2 × 10⁹) / (2.5 × 10⁶) = 2000 / 2.5 = 800 MIPS.\n\n🎯 Jawaban Akhir:\nWaktu = 12.5 ms, MIPS = 800 (Opsi A)."
    },
    {
        "id": "kuis2_17",
        "topic": "Bab 2: Periode Clock Cycle Time vs Clock Rate",
        "question": "Sebuah pabrikan prosesor meningkatkan frekuensi clock prosesor dari 2.5 GHz menjadi 4.0 GHz. Berapakah penurunan durasi satu siklus clock (Clock Cycle Time / τ) yang diperoleh?",
        "code": "// Periode clock: tau = 1 / f\n// tau_1 = 1 / (2.5 * 10^9) = 0.40 ns\n// tau_2 = 1 / (4.0 * 10^9) = 0.25 ns",
        "options": [
            "Berkurang sebesar 0.15 ns (turun 37.5%)",
            "Berkurang sebesar 0.25 ns (turun 50.0%)",
            "Berkurang sebesar 0.05 ns (turun 12.5%)",
            "Berkurang sebesar 0.30 ns (turun 60.0%)"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Durasi Siklus Clock):\n• Pada f₁ = 2.5 GHz: τ₁ = 1 / (2.5 × 10⁹) detik = 0.40 nanodetik (ns).\n• Pada f₂ = 4.0 GHz: τ₂ = 1 / (4.0 × 10⁹) detik = 0.25 nanodetik (ns).\n• Penurunan durasi siklus = τ₁ - τ₂ = 0.40 ns - 0.25 ns = 0.15 ns.\n• Persentase penurunan = (0.15 / 0.40) × 100% = 37.5%.\n\n🎯 Jawaban Akhir:\nBerkurang sebesar 0.15 ns (turun 37.5%) (Opsi A)."
    },
    {
        "id": "kuis2_18",
        "topic": "Bab 9: Pengurangan Biner Komplemen Dua (Two's Complement)",
        "question": "Dalam representasi bertanda Two's Complement 8-bit, bagaimanakah proses kalkulasi 45 - 60 dilakukan oleh sirkuit Adder/Subtractor pada ALU?",
        "code": "// Desimal: 45 - 60 = -15\n// 45  = 00101101_2\n// 60  = 00111100_2\n// -60 = Two's Complement(60) = Invert + 1 = 11000011 + 1 = 11000100_2",
        "options": [
            "Menjumlahkan 00101101₂ dengan 11000100₂, menghasilkan 11110001₂ (-15)",
            "Mengurangkan bit per bit secara langsung tanpa mengubah tanda operan kedua",
            "Membalik semua bit 45 dan menambahkannya dengan 60",
            "Menghasilkan nilai biner 00001111₂ dengan bit tanda 0"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Pengurangan Komplemen Dua):\n• Rumus hardware: A - B = A + (~B + 1).\n• Biner 45 = 00101101₂.\n• Biner 60 = 00111100₂. Invert bit-bitnya: 11000011₂. Tambah 1: 11000100₂ (ini adalah -60).\n• Lakukan penjumlahan:\n    00101101 (45)\n  + 11000100 (-60)\n  -----------\n    11110001 (-15)\n• Verifikasi: ~11110001 + 1 = 00001110 + 1 = 00001111₂ (15), sehingga nilainya benar -15.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_19",
        "topic": "Bab 9: Aturan Deteksi Integer Overflow Hardware",
        "question": "Kapan kondisi Integer Overflow dipastikan terjadi pada operasi penjumlahan dua bilangan bertanda komplemen dua, dan bagaimanakah kondisi sirkuit logika gerbang XOR pada ALU mendeteksinya?",
        "code": "// Overflow Detection Logic:\n// V = C_in XOR C_out pada bit tanda (MSB)\n// Terjadi HANYA JIKA dua bilangan dengan tanda SAMA menghasilkan tanda yang BERBEDA",
        "options": [
            "Overflow terjadi jika dua bilangan positif menghasilkan hasil negatif, atau dua bilangan negatif menghasilkan hasil positif; dideteksi dari C_in XOR C_out pada bit MSB",
            "Overflow terjadi setiap kali ada bit carry keluar dari bit paling kanan (LSB)",
            "Overflow terjadi jika hasil penjumlahan bernilai nol",
            "Overflow terjadi hanya saat mengalikan dua bilangan ganjil"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Deteksi Overflow Hardware):\n1. Aturan Tanda: Menjumlahkan positif + negatif tidak akan pernah memicu overflow. Overflow hanya terjadi jika Positif + Positif = Negatif, atau Negatif + Negatif = Positif (karena kapasitas bit tidak cukup menampung magnitudo).\n2. Implementasi Gerbang Logika: Flag Overflow (V) dibangkitkan dari gerbang XOR antara carry-in yang masuk ke bit tanda (MSB) dan carry-out yang keluar dari bit tanda (V = C_in ⊕ C_out). Jika C_in ≠ C_out, maka V = 1.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_20",
        "topic": "Bab 9: Algoritma Pembagian Pemulihan (Restoring Division)",
        "question": "Pada Algoritma Pembagian Pemulihan (Restoring Division) perangkat keras untuk integer biner, apakah yang dilakukan prosesor jika setelah operasi pengurangan A ← A - M diperoleh nilai akumulator A bernilai negatif (bit tanda A = 1)?",
        "code": "// Restoring Division Step:\n// 1. Shift Left [A, Q]\n// 2. A = A - M\n// 3. If A < 0 -> Set Q0 = 0, RESTORE: A = A + M\n//    If A >= 0 -> Set Q0 = 1",
        "options": [
            "Setel bit hasil bagi Q₀ = 0 dan pulihkan nilai akumulator dengan menambahkan kembali M (A ← A + M)",
            "Setel bit hasil bagi Q₀ = 1 dan abaikan nilai akumulator A",
            "Hentikan prosesor dan bangkitkan ArithmeticException",
            "Geser akumulator ke kanan sebanyak 2 bit tanpa memulihkan nilai"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Restoring Division):\n• Dinamakan 'Restoring' karena nilai A dipulihkan kembali jika tebakan pembagian salah (hasil negatif).\n• Jika A - M menghasilkan nilai negatif (bit tanda A bernilai 1), ini berarti M tidak muat pada A. Maka bit kuosien paling rendah disetel Q₀ = 0, lalu nilai A segera dikembalikan ke nilai sebelumnya dengan menambahkan Multiplicand kembali: A ← A + M.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_21",
        "topic": "Bab 9: Nilai Khusus Format IEEE 754 (Infinity, NaN, Denormalized)",
        "question": "Pada format floating-point standar IEEE 754 32-bit, kombinasi nilai apakah yang merepresentasikan nilai 'Not a Number' (NaN)?",
        "code": "// IEEE 754 Special Bit Patterns:\n// E = 00000000, M = 0 -> Angka Nol (+0 / -0)\n// E = 00000000, M != 0 -> Bilangan Denormalized\n// E = 11111111, M = 0 -> Tak Hingga (+/- Infinity)\n// E = 11111111, M != 0 -> NaN (Not a Number)",
        "options": [
            "Seluruh bit Eksponen bernilai 1 (E = 255) dan Mantissa/Fraction tidak sama dengan nol (M ≠ 0)",
            "Seluruh bit Eksponen bernilai 0 dan Mantissa bernilai 0",
            "Seluruh bit Eksponen bernilai 1 dan Mantissa bernilai tepat 0",
            "Bit tanda bernilai 1 dan seluruh bit lainnya bernilai 0"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Pola Khusus IEEE 754):\n• Zero: E = 0, M = 0.\n• Denormalized (Subnormal): E = 0, M ≠ 0 (bilangan sangat kecil mendekati nol dengan leading 0 implisit).\n• Infinity (±∞): E = 255 (semua bit 1), M = 0.\n• NaN (Not a Number, hasil dari 0/0 atau √-1): E = 255 (semua bit 1), M ≠ 0.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_22",
        "topic": "Bab 5: Sindrom Koreksi Kode Hamming (Hamming SEC)",
        "question": "Sebuah codeword Hamming 7-bit (4 bit data + 3 bit paritas di posisi 1, 2, 4) diterima oleh memori komputer. Setelah dihitung kembali, sindrom paritas menghasilkan nilai biner C = C₄C₂C₁ = 110₂ (desimal 6). Apakah arti dari nilai sindrom ini?",
        "code": "// Hamming Syndrome Evaluation:\n// C = 000 -> Tidak ada error\n// C != 000 -> Terjadi error bit tunggal tepat pada posisi indeks C!",
        "options": [
            "Terjadi kerusakan (bit-flip) tepat pada bit posisi ke-6 dari codeword, sehingga bit ke-6 harus dibalik (invert)",
            "Terdapat 6 buah bit yang rusak secara bersamaan",
            "Seluruh data rusak permanen dan sistem harus reboot",
            "Paritas genap tidak berlaku untuk kelipatan 3"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Evaluasi Sindrom Hamming):\n• Nilai sindrom C = C₄C₂C₁ bertindak sebagai penunjuk alamat bit yang mengalami galat (error locator).\n• Jika C = 0, tidak ada error.\n• Jika C ≠ 0, nilai biner desimalnya langsung menunjukkan posisi nomor bit yang terbalik. Karena C = 110₂ = 6, maka hardware secara otomatis membalik bit pada posisi ke-6 (0 menjadi 1 atau 1 menjadi 0) untuk mengoreksi data.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_23",
        "topic": "Bab 4: Algoritma Penggantian Cache (LRU vs FIFO)",
        "question": "Sebuah cache memiliki 3 slot baris kosong. Diberikan urutan referensi blok memori: 1, 2, 3, 2, 4, 1. Menggunakan algoritma Least Recently Used (LRU), blok manakah yang akan digusur (evicted) saat blok 4 dipanggil?",
        "code": "// Slot Capacity = 3\n// Ref sequence: 1 -> [1], 2 -> [1, 2], 3 -> [1, 2, 3]\n// Ref 2 (HIT!) -> [1, 3, 2] (2 menjadi most recently used, 1 adalah least recently used)\n// Ref 4 (MISS! Cache Full) -> Siapa yang digusur?",
        "options": [
            "Blok 1",
            "Blok 2",
            "Blok 3",
            "Blok 4"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Tracing LRU Cache):\n1. Akses 1: [1]\n2. Akses 2: [1, 2]\n3. Akses 3: [1, 2, 3] (Slot penuh)\n4. Akses 2: HIT! Karena 2 baru saja disentuh, urutan waktu pemakaian dari terlama ke terbaru adalah: 1 (paling lama tidak dipakai), 3, 2 (baru saja dipakai).\n5. Akses 4: MISS! Algoritma LRU menggusur blok yang paling lama tidak disentuh, yaitu Blok 1. Isi slot menjadi [4, 3, 2].\n\n🎯 Jawaban Akhir:\nBlok 1 (Opsi A)."
    },
    {
        "id": "kuis2_24",
        "topic": "Bab 4: Kebijakan Penulisan Cache (Write-Through vs Write-Back)",
        "question": "Apakah perbedaan mekanisme kerja dan efisiensi bandwidth bus antara kebijakan Write-Through dengan Write-Back pada memori cache?",
        "code": "// Write-Through: CPU -> Cache AND Main Memory synchronously\n// Write-Back   : CPU -> Cache only; writes to Main Memory ONLY when block is evicted (uses Dirty Bit)",
        "options": [
            "Write-Through selalu menulis ke cache dan RAM utama secara bersamaan (konsisten tapi boros bus); Write-Back hanya menulis ke cache dan menandai 'Dirty Bit', penulisan ke RAM ditunda hingga blok digusur",
            "Write-Back tidak pernah menyimpan data di RAM",
            "Write-Through menghapus data dari cache setiap kali instruksi store dijalankan",
            "Keduanya memiliki kecepatan dan penggunaan bus yang persis sama"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Write-Through vs Write-Back):\n• Write-Through: Setiap operasi penulisan langsung disalurkan ke cache dan RAM secara simultan. Keuntungan: memori utama selalu up-to-date (konsistensi terjamin). Kerugian: menciptakan kemacetan (bottleneck) pada bus memori karena operasi tulis RAM sangat lambat.\n• Write-Back: Operasi penulisan hanya memodifikasi blok di cache dan mengaktifkan bit penanda kotor (Dirty/Modified Bit = 1). Penulisan ke RAM utama hanya dilakukan saat blok tersebut digusur (evicted) oleh blok baru. Keuntungan: menghemat bandwidth bus secara dramatis.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_25",
        "topic": "Bab 4: Average Memory Access Time (AMAT)",
        "question": "Sebuah sistem komputer memiliki L1 Cache dengan waktu akses 2 ns dan tingkat keberhasilan (Hit Ratio) sebesar 95% (0.95). Jika waktu penalti saat terjadi cache miss untuk mengambil data dari RAM adalah 50 ns, berapakah Average Memory Access Time (AMAT) sistem tersebut?",
        "code": "// Rumus AMAT: T_avg = Hit Time + (Miss Rate * Miss Penalty)\n// Hit Time = 2 ns\n// Miss Rate = 1 - 0.95 = 0.05\n// Miss Penalty = 50 ns",
        "options": [
            "4.5 ns",
            "2.5 ns",
            "5.2 ns",
            "12.0 ns"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Perhitungan AMAT):\n• Rumus standar AMAT = T_hit + (Miss Rate × Miss Penalty)\n• Miss Rate = 1 - Hit Ratio = 1 - 0.95 = 0.05 (5%).\n• AMAT = 2 ns + (0.05 × 50 ns)\n• AMAT = 2 ns + 2.5 ns = 4.5 ns.\nTerlihat bahwa dengan Hit Ratio 95%, rata-rata akses memori terpangkas drastis dari 50 ns menjadi hanya 4.5 ns!\n\n🎯 Jawaban Akhir:\n4.5 ns (Opsi A)."
    },
    {
        "id": "kuis2_26",
        "topic": "Bab 4: Hirarki Multi-Level Cache (L1, L2, L3)",
        "question": "Mengapa pada arsitektur prosesor multicore kontemporer, L1 Cache umumnya dipisahkan menjadi Instruction Cache (I-Cache) dan Data Cache (D-Cache), sedangkan L3 Cache dirancang menyatu (Unified)?",
        "code": "// Split L1 Cache: I-Cache (Fetch Unit) | D-Cache (Load/Store Unit)\n// Unified L3 Cache: Shared across all Cores for data sharing & coherence",
        "options": [
            "L1 dipisah agar unit Fetch instruksi dan unit Load/Store data dapat mengakses memori pada siklus yang sama tanpa benturan (mencegah Structural Hazard di pipeline); sedangkan L3 disatukan agar fleksibel berbagi data antar core",
            "Karena instruksi prosesor berukuran 8 byte sedangkan data berukuran 1 bit",
            "Karena I-Cache hanya dibuat dari tembaga sedangkan D-Cache dibuat dari emas",
            "Agar prosesor tidak dapat mengeksekusi instruksi perulangan"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Split L1 vs Unified L3):\n• Pemisahan L1 (Split Harvard Architecture): Tahap Instruction Fetch (IF) dan Memory Access (MEM) terjadi bersamaan di pipeline prosesor. Jika cache L1 menyatu, akan terjadi perebutan port akses memori (Structural Hazard). Dengan memisahkannya menjadi I-Cache dan D-Cache mandiri, kedua operasi dapat berjalan paralel tanpa stall.\n• L3 Cache Bersama (Unified): Terletak di luar inti dan dibagi bersama seluruh core untuk memfasilitasi pertukaran data antar thread, mengoptimalkan utilisasi kapasitas, dan mempermudah protokol koherensi cache (MESI).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_27",
        "topic": "Bab 6: Komponen Waktu Akses Disk Magnetik (Hard Disk)",
        "question": "Waktu total yang dibutuhkan hard disk magnetik untuk membaca sebuah sektor data terdiri dari beberapa komponen mekanis. Komponen manakah yang didefinisikan sebagai waktu yang dibutuhkan lengan mekanis (actuator arm) untuk menggerakkan read/write head ke silinder/track target?",
        "code": "// Total Disk Access Time = Seek Time + Rotational Latency + Transfer Time\n// Seek Time: Waktu head bergerak ke track\n// Rotational Latency: Waktu sektor berputar ke bawah head",
        "options": [
            "Seek Time",
            "Rotational Latency",
            "Transfer Time",
            "Queuing Delay"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Komponen Latensi Hard Disk):\n1. Seek Time: Waktu mekanis menggerakkan lengan head ke track/silinder target (komponen paling lambat, skala milidetik).\n2. Rotational Latency: Waktu tunggu piringan (platter) berputar hingga sektor yang diinginkan berada tepat di bawah head (rata-rata setengah putaran: 1 / (2 × RPM)).\n3. Transfer Time: Waktu mentransfer bit data dari media magnetik ke buffer disk.\n\n🎯 Jawaban Akhir:\nSeek Time (Opsi A)."
    },
    {
        "id": "kuis2_28",
        "topic": "Bab 6: Efisiensi Kapasitas Penyimpanan RAID (RAID 0, 1, 5)",
        "question": "Sebuah server dipasangi 4 buah hard disk dengan kapasitas masing-masing 2 TB (total kapasitas fisik 8 TB). Berapakah kapasitas penyimpanan bersih yang dapat digunakan (usable storage capacity) jika array disk tersebut dikonfigurasikan sebagai RAID 5?",
        "code": "// RAID 5 Usable Capacity Formula:\n// Usable = (N - 1) * Disk Size\n// N = 4 hard disk, Size = 2 TB",
        "options": [
            "6 TB (efisiensi 75%)",
            "8 TB (efisiensi 100%)",
            "4 TB (efisiensi 50%)",
            "2 TB (efisiensi 25%)"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Kapasitas Array RAID):\n• RAID 0 (Striping): Usable = N × Size = 4 × 2 TB = 8 TB (100% efisiensi, tanpa toleransi kesalahan).\n• RAID 1 (Mirroring murni): Usable = 2 TB (25% efisiensi).\n• RAID 5 (Distributed Parity): Paritas setara dengan 1 kapasitas disk disebar di seluruh drive. Rumus: (N - 1) × Size = (4 - 1) × 2 TB = 3 × 2 TB = 6 TB (efisiensi 75%). Mampu bertahan jika salah satu dari ke-4 disk rusak.\n\n🎯 Jawaban Akhir:\n6 TB (efisiensi 75%) (Opsi A)."
    },
    {
        "id": "kuis2_29",
        "topic": "Bab 13/14: Pipeline Structural Hazards & Harvard Architecture",
        "question": "Apakah yang dimaksud dengan 'Structural Hazard' pada pipeline prosesor dan bagaimanakah arsitektur memori Harvard menghilangkannya?",
        "code": "// Structural Hazard: Hardware resource conflict at the same clock cycle\n// Cycle 4: Instruction 4 in Fetch (needs Memory) AND Instruction 1 in Memory Access (needs Memory)",
        "options": [
            "Konflik perangkat keras di mana dua instruksi pada stage berbeda memerlukan komponen hardware fisik yang sama pada siklus clock yang sama; diatasi dengan memisahkan bus memori instruksi dan data (arsitektur Harvard)",
            "Kondisi ketika kabel motherboard patah akibat getaran kipas",
            "Kondisi ketika instruksi melompat ke alamat yang belum dikompilasi",
            "Kondisi ketika tegangan listrik prosesor drop"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Structural Hazard & Arsitektur Harvard):\n• Terjadi saat hardware tidak dapat mendukung seluruh kombinasi eksekusi instruksi secara bersamaan dalam satu siklus clock. Contoh paling klasik: Stage IF (Instruction Fetch) dan Stage MEM (Data Memory Access) sama-sama memerlukan akses ke memori.\n• Pada arsitektur Von Neumann (bus tunggal), salah satu instruksi harus di-stall (menganggur 1 siklus).\n• Solusi Arsitektur Harvard / Split L1 Cache: Memisahkan memori instruksi dan data secara fisik sehingga pembacaan instruksi dan pembacaan/penulisan data dapat berlangsung bersamaan tanpa stall.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_30",
        "topic": "Bab 13/14: Branch Penalty & Prediksi Percabangan (Branch Prediction)",
        "question": "Pada pipeline standar 5-tahap (IF, ID, EX, MEM, WB), hasil evaluasi instruksi percabangan bersyarat (conditional branch) baru diketahui pada akhir tahap EX (tahap ke-3). Jika prosesor salah memprediksi arah cabang (Branch Misprediction), berapa siklus clock yang terbuang sia-sia (Branch Penalty)?",
        "code": "// Pipeline Stages: [1. IF] -> [2. ID] -> [3. EX] -> [4. MEM] -> [5. WB]\n// Branch outcome resolved at Stage 3 (EX).\n// Instructions fetched during Cycle 2 and 3 must be FLUSHED!",
        "options": [
            "2 siklus clock",
            "5 siklus clock",
            "1 siklus clock",
            "0 siklus clock"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Branch Penalty Calculation):\n• Siklus 1: Instruksi Branch di-Fetch (IF).\n• Siklus 2: Branch di-Decode (ID); Instruksi spekulatif berikutnya I+1 di-Fetch (IF).\n• Siklus 3: Branch di-Execute (EX) dan target alamat dihitung; Instruksi spekulatif I+2 di-Fetch (IF).\n• Pada akhir Siklus 3, prosesor menyadari bahwa cabang harus berbelok (prediksi salah!). Maka kedua instruksi (I+1 dan I+2) yang terlanjur masuk harus dibatalkan (Pipeline Flush) dan diganti gelembung (bubble). Akibatnya, tepat 2 siklus clock terbuang.\n\n🎯 Jawaban Akhir:\n2 siklus clock (Opsi A)."
    },
    {
        "id": "kuis2_31",
        "topic": "Bab 13/14: Register Renaming & Eliminasi False Dependency",
        "question": "Bagaimanakah teknik 'Register Renaming' pada prosesor Superscalar Out-of-Order mampu melipatgandakan Instruction-Level Parallelism (ILP)?",
        "code": "// False Dependencies:\n// WAR (Anti-dependency): I2 writes to R1 after I1 reads R1\n// WAW (Output dependency): I2 writes to R1 after I1 writes to R1\n// Renaming: Map architectural R1 to physical P1 and P2 -> Now I1 and I2 can execute in PARALLEL!",
        "options": [
            "Dengan memetakan register arsitektural perangkat lunak ke sekumpulan register fisik hardware yang lebih banyak, sehingga ketergantungan semu (WAR dan WAW) dapat dieliminasi sepenuhnya",
            "Dengan mengubah nama variabel Java secara otomatis saat runtime",
            "Dengan menghapus kebutuhan program counter (PC)",
            "Dengan mengganti ALU dengan coprocessor grafis"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Register Renaming):\n• Ketergantungan data sejati adalah RAW (Read-After-Write) yang merefleksikan alur data program murni dan tidak bisa dihilangkan.\n• Namun WAR (Write-After-Read) dan WAW (Write-After-Write) adalah ketergantungan semu (false dependencies) yang hanya timbul karena keterbatasan jumlah nama register arsitektural (misal hanya ada 16 atau 32 register).\n• Hardware Register Renaming memetakan nama register yang sama ke register fisik berbeda di dalam prosesor (misal 128 physical registers), memungkinkan instruksi dieksekusi secara independen dan paralel di luar urutan aslinya (Out-of-Order Execution).\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_32",
        "topic": "Bab 13/14: Reorder Buffer (ROB) & In-Order Commit",
        "question": "Meskipun prosesor modern mengeksekusi instruksi secara tidak berurutan (Out-of-Order Execution) demi performa maksimal, mengapa hasil akhir instruksi tetap wajib di-commit secara berurutan (In-Order Commit) menggunakan Reorder Buffer (ROB)?",
        "code": "// Out-of-Order Engine:\n// Fetch (In-Order) -> Dispatch/Execute (Out-of-Order) -> Commit via ROB (In-Order)\n// Purpose: Precise Exceptions & Program Consistency",
        "options": [
            "Untuk menjamin konsistensi status program dan mendukung penanganan interupsi/eksepsi yang presisi (Precise Interrupts) jika terjadi kegagalan instruksi di tengah jalan",
            "Karena memori utama menolak menerima data berkecepatan tinggi",
            "Agar prosesor dapat dimatikan dengan aman setiap 100 siklus",
            "Karena instruksi percabangan tidak memiliki alamat tujuan"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Peran Vital In-Order Commit & ROB):\n• Jika instruksi diizinkan menulis langsung ke status permanen prosesor (arsitektur register/RAM) di luar urutan, maka saat terjadi pembagian nol atau Page Fault pada instruksi sebelumnya, sistem tidak dapat menentukan batas instruksi mana yang sah dieksekusi dan mana yang belum (Imprecise Interrupts).\n• Reorder Buffer (ROB) menampung hasil eksekusi sementara dalam antrean sirkular FIFO. Hasil hanya dituliskan secara resmi ke register arsitektural (Commit/Retire) sesuai urutan asli kode program, sehingga saat terjadi interupsi, status CPU dapat dipulihkan dengan presisi sempurna.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_33",
        "topic": "Bab 7: Overhead CPU pada Programmed I/O vs Interrupt-Driven",
        "question": "Mengapa teknik Programmed I/O dinilai sangat tidak efisien dan merupakan pemborosan sumber daya komputasi yang masif untuk perangkat periferal lambat seperti keyboard?",
        "code": "// Programmed I/O Busy-Waiting Loop:\n// read_status: READ STATUS_REG -> IF NOT READY GOTO read_status (CPU burns billions of cycles waiting for human fingers!)",
        "options": [
            "Karena CPU terjebak dalam perulangan pengujian status (busy-waiting loop) yang menyita hampir 100% kapasitas pemrosesan hanya untuk menunggu pengguna menekan tombol",
            "Karena Programmed I/O hanya dapat bekerja pada komputer mainframe",
            "Karena keyboard tidak memiliki kabel data",
            "Karena Programmed I/O merusak register akumulator"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Kelemahan Programmed I/O):\n• Kecepatan manusia mengetik keyboard berkisar beberapa byte per detik, sedangkan CPU beroperasi pada miliaran siklus per detik (GHz).\n• Pada Programmed I/O, prosesor mengeksekusi instruksi pengujian status terus menerus (busy-waiting / polling). CPU menghabiskan miliaran siklus clock hanya untuk menanyakan: 'Apakah tombol sudah ditekan?'.\n• Interrupt-Driven I/O mengatasi ini: CPU membiarkan keyboard dan mengerjakan program lain. Saat tombol ditekan, modul I/O mengirim interupsi perangkat keras untuk meminta perhatian CPU sesaat.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_34",
        "topic": "Bab 7: Mekanisme Penanganan Interupsi Perangkat Keras",
        "question": "Bagaimanakah urutan tahapan yang dilakukan perangkat keras prosesor saat menerima sinyal interupsi (Interrupt Request) dari saluran bus?",
        "code": "// Interrupt Cycle Flow:\n// 1. Finish Current Instruction -> 2. Push PC & PSW to Stack -> 3. Load ISR Address -> 4. Run Handler -> 5. IRET (Restore)",
        "options": [
            "Menyelesaikan eksekusi instruksi saat ini → Menyimpan status prosesor (PC dan PSW) ke memori stack → Memuat alamat Interrupt Service Routine (ISR) ke PC → Mengeksekusi penangan",
            "Menghentikan eksekusi secara mendadak di tengah siklus decode dan mematikan daya bus",
            "Menghapus seluruh isi register akumulator dan mereboot sistem operasi",
            "Mengirim data hard disk ke monitor secara acak"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Siklus Interupsi Hardware):\n1. Tahap Eksekusi: CPU tidak pernah memotong instruksi di tengah jalan; CPU selalu menyelesaikan instruksi saat ini terlebih dahulu.\n2. Simpan Status: Nilai Program Counter (alamat kembali) dan Program Status Word (flag PSW) disimpan otomatis ke dalam Call Stack di memori.\n3. Lompat ke ISR: Alamat vektor interupsi dimuat ke PC untuk memulai rutin pelayanan interupsi (Interrupt Service Routine).\n4. Pemulihan: Di akhir rutin, instruksi khusus (seperti IRET) memulihkan PC dan PSW dari stack agar program semula berlanjut transparan seolah tidak terjadi apa-apa.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_35",
        "topic": "Bab 8: Struktur Tabel Halaman Bertingkat (Two-Level Page Table)",
        "question": "Pada sistem memori virtual 32-bit dengan ukuran halaman 4 KB, mengapa sistem operasi mengimplementasikan Tabel Halaman Dua Tingkat (Two-Level Page Table) alih-alih tabel halaman linier tunggal?",
        "code": "// Single Page Table Size: 2^32 / 4 KB = 1 Million Entries * 4 Byte = 4 MB PER PROSES di RAM!\n// Two-Level Table: Only active page tables need to be allocated in RAM.",
        "options": [
            "Karena tabel halaman linier tunggal membutuhkan 4 MB ruang memori berurutan untuk setiap proses bahkan jika proses hanya memakai sedikit memori; tabel dua tingkat menghemat RAM karena hanya mengalokasikan tabel level-2 yang aktif",
            "Karena prosesor 32-bit tidak mampu melakukan pembagian matematika",
            "Agar alamat memori fisik dapat diakses tanpa Memory Management Unit (MMU)",
            "Karena sistem operasi tidak mendukung array berindeks besar"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Motivasi Multi-Level Page Table):\n• Ruang alamat 32-bit memiliki 4 GB memori virtual. Dengan ukuran page 4 KB (2¹² byte), terdapat 2²⁰ (1.048.576) halaman.\n• Jika tiap entri berukuran 4 byte, tabel linier membutuhkan 4 MB memori fisik kontigu per proses. Jika ada 100 proses, terbuang 400 MB hanya untuk tabel halaman!\n• Pada Two-Level Paging, terdapat Page Directory (10 bit) dan Page Table (10 bit). Tabel halaman tingkat kedua hanya dibuat jika halaman virtual tersebut benar-benar digunakan oleh program, menghemat ruang memori fisik secara drastis.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_36",
        "topic": "Bab 8: Anomali Belady pada Algoritma Penggantian Halaman FIFO",
        "question": "Apakah yang dimaksud dengan 'Anomali Belady' dalam konteks algoritma penggantian halaman (Page Replacement) pada sistem operasi?",
        "code": "// Belady's Anomaly:\n// Intuisi normal: Tambah RAM Frame -> Page Fault turun\n// Anomali Belady pada FIFO: Tambah RAM Frame -> Page Fault JUSTRU MENINGKAT!",
        "options": [
            "Fenomena di mana penambahan alokasi frame memori fisik pada algoritma FIFO justru mengakibatkan peningkatan jumlah Page Fault pada pola akses tertentu",
            "Kondisi saat hard disk komputer berputar berlawanan arah jarum jam",
            "Kesalahan kompilasi akibat penulisan fungsi rekursif tanpa basis",
            "Fenomena hilangnya data memori cache saat suhu prosesor naik"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Anomali Belady):\n• Logika umum: Semakin banyak frame RAM yang dialokasikan ke proses, semakin sedikit page fault yang terjadi.\n• Anomali Belady: Pada algoritma FIFO (First-In First-Out), terdapat pola referensi halaman tertentu (seperti 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5) di mana menambah frame dari 3 menjadi 4 frame justru meningkatkan page fault dari 9 menjadi 10 kali!\n• Algoritma seperti LRU dan Optimal termasuk golongan *Stack Algorithms* dan terbukti secara matematis kebal dari Anomali Belady.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_37",
        "topic": "Bab 8: Segmentasi vs Paging pada Memori",
        "question": "Apakah perbedaan mendasar antara teknik Segmentasi dan Paging dalam manajemen memori virtual?",
        "code": "// Paging     : Fixed-size blocks (Hardware-driven, transparent to programmer, no external fragmentation)\n// Segmentation: Variable-size blocks (Logical program units: Code, Data, Stack; programmer-visible, external fragmentation)",
        "options": [
            "Paging membagi memori menjadi blok fisik berukuran tetap tanpa fragmentasi eksternal; sedangkan Segmentasi membagi memori secara logis berdasarkan modul program dengan ukuran bervariasi",
            "Paging hanya digunakan pada kartu memori SD card sedangkan Segmentasi pada SSD",
            "Paging tidak memerlukan alamat biner sedangkan Segmentasi memerlukan",
            "Segmentasi selalu menggunakan ukuran blok 4 KB tetap"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Paging vs Segmentasi):\n• Paging: Membagi ruang alamat menjadi potongan berukuran tetap (Page dan Frame, misal 4 KB). Diatur sepenuhnya oleh hardware MMU, transparan bagi programmer. Keuntungan: bebas dari fragmentasi eksternal, penggantian blok sangat mudah.\n• Segmentasi: Membagi ruang alamat menjadi segmen-segmen logis yang merefleksikan struktur program (Segmen Fungsi Utama, Segmen Data Global, Segmen Stack, Segmen Heap). Ukuran tiap segmen fleksibel sesuai panjang kode/data. Kerugian: memicu fragmentasi eksternal di RAM.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_38",
        "topic": "Bab 10: Karakteristik Filosofi Desain RISC vs CISC",
        "question": "Manakah di antara karakteristik berikut yang merupakan ciri khas arsitektur prosesor Reduced Instruction Set Computer (RISC) murni?",
        "code": "// RISC Philosophy (ARM, RISC-V, MIPS):\n// - Simple & fixed-length instructions (e.g. 32-bit)\n// - Load/Store Architecture (Only LOAD & STORE touch RAM)\n// - Large General-Purpose Register File\n// - Hardwired Control Unit for single-cycle execution",
        "options": [
            "Instruksi berukuran seragam (fixed-length), model Load/Store murni di mana instruksi aritmatika hanya beroperasi pada register, serta unit kontrol berbasis hardwired",
            "Ratusan instruksi berukuran bervariasi yang dapat langsung mengakses RAM pada operasi aritmatika (seperti ADD [EBX], EAX)",
            "Unit kontrol berbasis Microcode kompleks di memori ROM",
            "Hanya memiliki 1 register akumulator tunggal tanpa register umum"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Karakteristik RISC vs CISC):\n• RISC (Reduced Instruction Set Computer):\n  1. Format instruksi seragam (biasanya 32-bit tetap), menyederhanakan decoding dan pipeline.\n  2. Arsitektur Load/Store: Operasi aritmatika/logika HANYA dapat memproses data di dalam register. Hanya instruksi LOAD dan STORE yang diizinkan mengakses memori utama.\n  3. Memiliki banyak register umum (biasanya 32 register).\n  4. Dieksekusi via Hardwired Control Unit dalam 1 siklus clock per instruksi.\n• CISC (Complex Instruction Set Computer, seperti x86): Instruksi panjang variabel, mode pengalamatan sangat banyak, operasi aritmatika langsung ke memori diizinkan, unit kontrol mikrokode.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_39",
        "topic": "Bab 10: Mode Pengalamatan Displacement: PC-Relative & Base-Register",
        "question": "Dalam mode pengalamatan PC-Relative, alamat efektif (Effective Address / EA) dihitung dengan menjumlahkan isi register Program Counter dengan field displacement alamat instruksi (EA = PC + A). Apakah keuntungan utama dari penggunaan mode pengalamatan ini?",
        "code": "// PC-Relative Addressing: EA = (PC) + Offset\n// Advantage: Code can be loaded ANYWHERE in memory without rewriting addresses (Position-Independent Code / PIC)",
        "options": [
            "Menghasilkan kode program yang bebas relokasi (Position-Independent Code / PIC) sehingga kode dapat ditempatkan di alamat memori mana pun tanpa perlu mengubah alamat lompatan",
            "Menghilangkan kebutuhan RAM utama pada saat eksekusi instruksi percabangan",
            "Membuat prosesor dapat mengeksekusi instruksi tanpa sinyal clock",
            "Menyimpan nilai data langsung di dalam opcode instruksi"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Keunggulan Mode PC-Relative):\n• Alamat Efektif dihitung relatif terhadap lokasi instruksi saat ini: EA = (PC) + A.\n• Keuntungan Utama: Mendukung pembuatan Position-Independent Code (PIC) dan Shared Libraries (.so / .dll). Karena jarak percabangan diukur relatif terhadap PC (misal: 'lompat 12 byte ke depan'), maka blok kode tersebut dapat diletakkan di alamat memori fisik mana pun oleh OS tanpa perlu menata ulang (re-link) alamat lompatan branch di dalam biner.\n\n🎯 Jawaban Akhir:\nOpsi A."
    },
    {
        "id": "kuis2_40",
        "topic": "Bab 1: Konsep Fundamental Von Neumann Bottleneck",
        "question": "Apakah yang dimaksud dengan fenomena 'Von Neumann Bottleneck' dan faktor arsitektural apakah yang menyebabkannya timbul pada sistem komputer modern?",
        "code": "// Von Neumann Bottleneck:\n// CPU Speed (exponential growth) >> Memory Bus Throughput (linear growth)\n// System throughput is constrained by the data transfer rate between CPU and Memory across the shared bus",
        "options": [
            "Keterbatasan throughput sistem yang disebabkan oleh laju transfer data bus antara CPU dan Memori yang jauh lebih lambat dibanding kecepatan kalkulasi pemrosesan CPU",
            "Kelemahan sistem karena prosesor hanya dapat memproses bilangan bulat positif",
            "Kerusakan sirkuit komputer yang terjadi saat mematikan tombol daya secara mendadak",
            "Kondisi ketika kartu grafis bekerja lebih cepat daripada monitor"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Kilat (Von Neumann Bottleneck):\n• Pada arsitektur Von Neumann, program dan data disimpan bersama di memori utama, dan CPU berkomunikasi dengan memori melalui satu saluran bus sistem.\n• Selama beberapa dekade, performa kecepatan CPU meningkat pesat (~50% per tahun), sedangkan kecepatan akses memori dan throughput bus hanya meningkat lambat (~7% per tahun) — fenomena ini dikenal sebagai Memory Wall.\n• Akibatnya, CPU yang sangat cepat sering kali harus menganggur menunggu data dan instruksi dialirkan dari memori melintasi bus. Fenomena inilah yang dinamakan Von Neumann Bottleneck, dan merupakan alasan utama diciptakannya hierarki memori cache multi-level.\n\n🎯 Jawaban Akhir:\nOpsi A."
    }

  ],

  "pengantar_struktur": [
    {
      "id": "aok_1",
      "topic": "Arsitektur vs Organisasi Komputer",
      "question": "Dalam ilmu komputer, apa perbedaan paling fundamental antara 'Arsitektur Komputer' dan 'Organisasi Komputer' menurut William Stallings?",
      "code": "// Architecture vs Organization Concept\n// Referensi: Stallings COA 10th Ed. Bab 1",
      "options": [
        "Arsitektur berkaitan dengan kecepatan GHz prosesor, sedangkan Organisasi berkaitan dengan kapasitas memori RAM",
        "Arsitektur adalah atribut yang tampak bagi pemrogram (programmer-visible) seperti set instruksi dan format data, sedangkan Organisasi adalah realisasi operasional hardware seperti sinyal kontrol dan teknologi memori",
        "Arsitektur berfokus pada software sistem operasi, sedangkan Organisasi berfokus pada motherboard fisik",
        "Arsitektur berubah setiap kali prosesor dirilis ke pasar, sedangkan Organisasi selalu tetap tidak pernah berubah demi kompatibilitas"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Arsitektur Komputer: Atribut-atribut sistem komputer yang tampak langsung bagi pemrogram bahasa mesin (programmer-visible attributes) dan memiliki dampak langsung pada eksekusi logis program. Mencakup: Instruction Set Architecture (ISA), representasi tipe data biner, mekanisme I/O, serta teknik pengalamatan memori (addressing modes).\n• Organisasi Komputer: Unit-unit operasional perangkat keras dan interkoneksi fisik di antaranya yang merealisasikan spesifikasi arsitektur tersebut. Mencakup: sinyal kontrol hardware, antarmuka antar periferal, dan teknologi sirkuit memori.\n\n🔍 Contoh Nyata Industri:\nKeluarga prosesor Intel x86 mempertahankan Arsitektur (ISA) dasar yang konsisten selama berdekad-dekad sehingga software lama tetap kompatibel (backward compatibility). Namun, Organisasi hardware di dalamnya terus dirombak total di setiap generasi chip (ukuran transistor, jumlah pipeline stage, sirkuit cache) agar lebih kencang dan hemat daya.\n\n⚠️ Jebakan Ujian:\nMahasiswa sering terbalik: menyangka 'arsitektur' adalah susunan fisik hardware. Ingat: Arsitektur = 'Apa yang dilihat programmer' (kontrak software-hardware); Organisasi = 'Bagaimana hardware membuatnya bekerja di lapangan'.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_2",
      "topic": "Empat Fungsi Dasar Komputer",
      "question": "Sebuah sistem komputer secara umum hanya menjalankan 4 fungsi dasar operasi. Manakah klasifikasi yang tepat mengenai keempat fungsi tersebut?",
      "code": "// 4 Basic Computer Functions\n// 1. Data Processing\n// 2. Data Storage\n// 3. Data Movement\n// 4. Control",
      "options": [
        "Kompilasi, Eksekusi, Debugging, dan Optimasi",
        "Pengolahan Data (Processing), Penyimpanan Data (Storage), Pemindahan Data (Movement), dan Kontrol (Control)",
        "Input Keyboard, Output Layar, Download Internet, dan Shutdown",
        "Arithmetic Logic, Register Fetch, Paging Virtual, dan Interrupt Handling"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBerdasarkan buku ajar standar arsitektur komputer (Stallings / Tanenbaum), terlepas dari kerumitan superkomputer maupun mikrokontroler IoT, seluruh komputer di dunia hanya menjalankan 4 fungsi esensial:\n1. Data Processing (Pengolahan Data): Operasi komputasi aritmatika & logika pada data oleh ALU.\n2. Data Storage (Penyimpanan Data): Penyimpanan jangka pendek (RAM/Register) maupun jangka panjang (HDD/SSD/File).\n3. Data Movement (Pemindahan Data): Transfer data antara komputer dengan dunia luar (I/O) atau antar perangkat komunikasi jarak jauh (jaringan).\n4. Control (Kendali): Pengaturan seluruh sumber daya dan pengarahan operasi unit-unit fungsional oleh Control Unit (CU) berdasarkan instruksi yang dieksekusi.\n\n⚠️ Jebakan Ujian:\nOpsi lain berisi aktivitas software tingkat tinggi (kompilasi/debugging) atau spesifik periferal tertentu, bukan 4 fungsi sistemik level arsitektur.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_3",
      "topic": "Struktur Internal CPU",
      "question": "Komponen struktural utama di dalam CPU yang bertanggung jawab langsung untuk menerjemahkan (decode) kode biner instruksi dan membangkitkan sinyal-sinyal kendali ke seluruh sirkuit hardware adalah...",
      "code": "// CPU Internal Core Structure:\n// - ALU (Arithmetic & Logic Unit)\n// - CU (Control Unit)\n// - Registers\n// - Internal CPU Interconnection",
      "options": [
        "Arithmetic and Logic Unit (ALU)",
        "System Bus Interface",
        "Control Unit (CU)",
        "Program Counter (PC)"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nEmpat pilar struktur internal CPU:\n• Control Unit (CU): Otak dari prosesor yang mengendalikan seluruh operasi komputer. CU bertugas menjemput instruksi, mendekodenya, dan membangkitkan micro-operation timing control signals ke ALU, register, dan bus eksternal.\n• ALU (Arithmetic and Logic Unit): Sirkuit pelaksana fungsi komputasi data murni (penjumlahan, pengurangan, pergeseran bit, operasi logika AND/OR/XOR).\n• Registers: Area memori internal berkecepatan paling tinggi di dalam chip prosesor untuk menampung data/instruksi sementara.\n• CPU Interconnection: Jalur komunikasi internal penghubung antara CU, ALU, dan register.\n\n⚠️ Jebakan Ujian:\nProgram Counter (PC) memang register penunjuk alamat instruksi berikutnya, namun PC BUKAN unit yang membangkitkan sinyal kontrol ke seluruh hardware—tugas penafsir dan orkestrator adalah milik Control Unit (CU).\n\n🎯 Jawaban Akhir:\nControl Unit (CU)."
    }
  ],

  "evolusi_kinerja": [
    {
      "id": "aok_4",
      "topic": "Mesin IAS Von Neumann & Register",
      "question": "Pada arsitektur Mesin IAS (Stored-Program Concept) rancangan John von Neumann, memori menyimpan format Word 40-bit yang memuat dua instruksi 20-bit. Register manakah yang bertugas menampung opcode instruksi 8-bit yang sedang dieksekusi?",
      "code": "// IAS Machine Word Format:\n// [0..7: Opcode] [8..19: Memory Address] (20-bit Left Instruction)\n// [20..27: Opcode] [28..39: Memory Address] (20-bit Right Instruction)",
      "options": [
        "IBR (Instruction Buffer Register)",
        "IR (Instruction Register)",
        "MAR (Memory Address Register)",
        "MBR (Memory Buffer Register)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Register Penting Mesin IAS):\n• MBR (Memory Buffer Register): Menampung sebuah word 40-bit yang baru saja dibaca dari atau akan ditulis ke memori utama.\n• MAR (Memory Address Register): Menyimpan alamat fisik memori 12-bit yang sedang dituju oleh pembacaan/penulisan.\n• IR (Instruction Register): Berisi 8-bit Opcode instruksi yang sedang didekode dan dieksekusi saat ini.\n• IBR (Instruction Buffer Register): Menyimpan sementara instruksi 20-bit sebelah kanan (Right Instruction) dari word yang baru diambil.\n• PC (Program Counter): Menyimpan alamat pasangan instruksi berikutnya di memori.\n• AC (Accumulator) & MQ (Multiplier Quotient): Menyimpan operan dan hasil komputasi ALU sementara.\n\n🔍 Analisis Soal:\nInstruksi 20-bit terdiri dari 8-bit Opcode dan 12-bit Alamat Memori. Bagian 8-bit opcode inilah yang langsung diarahkan ke Instruction Register (IR) untuk diterjemahkan oleh sirkuit kontrol.\n\n🎯 Jawaban Akhir:\nInstruction Register (IR)."
    },
    {
      "id": "aok_5",
      "topic": "Hukum Moore & Implikasinya",
      "question": "Hukum Moore (Gordon Moore, 1965) menyatakan bahwa jumlah transistor yang dapat dipadatkan ke dalam satu keping chip silikon akan berlipat ganda kira-kira setiap...",
      "code": "// Moore's Law Trend:\n// Transistor count doubles every ~18-24 months",
      "options": [
        "6 bulan",
        "18 hingga 24 bulan",
        "5 tahun",
        "10 tahun"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nGordon Moore (salah satu pendiri Intel) pada tahun 1965 mengamati bahwa jumlah transistor per chip silikon terintegrasi meningkat dua kali lipat setiap tahun, yang kemudian pada pertengahan 1970-an direvisi menjadi kira-kira setiap 18 hingga 24 bulan.\n\n🔍 Konsekuensi Luar Biasa Hukum Moore:\n1. Biaya per transistor turun drastis (komputer semakin murah dan terjangkau).\n2. Kerapatan komponen yang makin padat memperpendek jarak fisik jalur listrik antar gerbang logika, sehingga kecepatan clock prosesor meningkat drastis.\n3. Ukuran fisik komputer semakin menyusut (dari seukuran lemari hingga ke jam tangan pintar).\n4. Konsumsi daya dan pelepasan panas per fungsi logika menurun.\n\n⚠️ Jebakan Ujian:\nJangan keliru antara 18 bulan (Moore's Law) dengan 'kecepatan clock CPU berlipat'. Sejak 2004, batas panas (thermal wall) menghentikan kenaikan frekuensi single-core (GHz), sehingga industri beralih ke arsitektur Multicore (banyak core dalam 1 chip) untuk mempertahankan pertumbuhan daya komputasi.\n\n🎯 Jawaban Akhir:\n18 hingga 24 bulan."
    },
    {
      "id": "aok_6",
      "topic": "Hukum Amdahl & Multiprocessor Speedup",
      "question": "Sebuah program komputasi memiliki bagian kode yang dapat diparalelkan sebesar 75% (f = 0.75), sedangkan sisa 25% kodenya bersifat sekuensial murni. Berdasarkan Hukum Amdahl, berapa percepatan (Speedup) teoritis maksimal yang dapat dicapai meskipun kita menggunakan prosesor dengan jumlah core tak hingga (N -> ∞)?",
      "code": "// Amdahl's Law Formula:\n// Speedup = 1 / [ (1 - f) + (f / N) ]\n// f = 0.75 (fraksi paralel)\n// N -> infinity",
      "options": [
        "2 kali lipat",
        "4 kali lipat",
        "10 kali lipat",
        "Tak terhingga (infinite speedup)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Hukum Amdahl):\nGene Amdahl (1967) merumuskan batas percepatan sistem paralel:\nSpeedup = 1 / [ (1 - f) + (f / N) ]\ndi mana:\n• f = proporsi program yang bisa diparalelkan secara sempurna.\n• (1 - f) = proporsi serial/sekuensial murni yang tidak bisa diparalelkan.\n• N = jumlah core/prosesor.\n\n🔍 Langkah Pengerjaan:\nJika jumlah core bertambah sangat banyak menuju tak hingga (N -> ∞), suku (f / N) akan mendekati 0:\nLimit Speedup (N -> ∞) = 1 / (1 - f)\n\nMasukkan nilai f = 0.75:\nLimit Speedup = 1 / (1 - 0.75) = 1 / 0.25 = 4 kali lipat!\n\n⚠️ Jebakan Ujian:\nBanyak mahasiswa beranggapan bahwa menambah 1000 core prosesor akan membuat program 1000x lebih cepat. Hukum Amdahl membuktikan bahwa kinerja sistem paralel selalu dibatasi secara ketat oleh bagian program yang bersifat serial (bottleneck serial)!\n\n🎯 Jawaban Akhir:\n4 kali lipat (Opsi B)."
    },
    {
      "id": "aok_7",
      "topic": "Klasifikasi Prosesor ARM Cortex",
      "question": "Keluarga prosesor ARM RISC membagi lini arsitektur Cortex ke dalam tiga profil utama (A, R, M). Profil manakah yang dirancang khusus untuk sistem 'Real-Time' dengan latensi deterministik tinggi seperti kontroler rem ABS otomotif dan hard disk drive?",
      "code": "// ARM Cortex Family Profiles:\n// - Cortex-A (Application)\n// - Cortex-R (Real-time)\n// - Cortex-M (Microcontroller)",
      "options": [
        "ARM Cortex-A",
        "ARM Cortex-R",
        "ARM Cortex-M",
        "ARM Cortex-X"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Tiga Varian ARM Cortex):\n1. Cortex-A (Application):\n   • Dirancang untuk beban komputasi tinggi dengan frekuensi > 1 GHz.\n   • Memiliki Memory Management Unit (MMU) lengkap untuk menjalankan sistem operasi modern seperti Android, Linux, dan iOS (contoh: smartphone, tablet).\n2. Cortex-R (Real-Time):\n   • Dirancang khusus untuk sistem dengan tenggat waktu kritis (hard/soft real-time) dan respons deterministik mikrodetik.\n   • Menggunakan MPU (Memory Protection Unit) dan toleransi kesalahan tinggi (contoh: ECU mesin mobil, sistem pengereman ABS, avionik pesawat, kontroler baseband 5G).\n3. Cortex-M (Microcontroller):\n   • Dirancang untuk perangkat IoT berdaya sangat rendah, biaya murah, dan footprint silikon sekecil mungkin (contoh: sensor, smart meter, Arduino).\n\n🎯 Jawaban Akhir:\nARM Cortex-R."
    }
  ],

  "logika_digital": [
    {
      "id": "aok_8",
      "topic": "Gerbang Logika Universal (NAND & NOR)",
      "question": "Mengapa gerbang NAND dan NOR disebut sebagai 'Universal Gate' dalam perancangan rangkaian digital?",
      "code": "// Universal Logic Gate Proof:\n// NOT(A) = A NAND A\n// A AND B = NOT(A NAND B) = (A NAND B) NAND (A NAND B)\n// A OR B = (NOT A) NAND (NOT B) = (A NAND A) NAND (B NAND B)",
      "options": [
        "Karena hanya gerbang NAND yang dapat diproduksi dengan teknologi silikon",
        "Karena seluruh fungsi logika dasar (NOT, AND, OR, XOR) dapat dibangun secara utuh hanya dengan menggunakan kombinasi gerbang NAND saja atau NOR saja",
        "Karena memiliki delay propagasi sinyal paling rendah di antara semua gerbang logika",
        "Karena gerbang NAND tidak memerlukan sumber tegangan VCC"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nGerbang Universal (NAND dan NOR) memiliki sifat matematis yang komplet secara fungsional (functional completeness): dengan hanya menyusun gerbang NAND saja (atau NOR saja), kita dapat merekayasa fungsi NOT, AND, OR, XOR, hingga membangun full adder dan memori flip-flop tanpa membutuhkan tipe IC gerbang logika lain sama sekali!\n\n🔍 Pembuktian Rangkaian Setara NAND:\n• NOT(A) = A NAND A\n• A AND B = (A NAND B) NAND (A NAND B)\n• A OR B = (A NAND A) NAND (B NAND B)\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_9",
      "topic": "Hukum De Morgan & Aljabar Boolean",
      "question": "Berdasarkan Hukum De Morgan, ekspresi logika Boolean ¬(A ∧ B) ekuivalen secara identik dengan...",
      "code": "// De Morgan's Law Formulation:\n// ~(A . B) = ?\n// Jembatan Keledai: 'Pecah garis barnya, ubah operatornya!'",
      "options": [
        "(¬A) ∨ (¬B)",
        "(¬A) ∧ (¬B)",
        "A ∨ B",
        "¬(A ∨ B)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Dua Teorema De Morgan):\n1. Komplementasi Perkalian Logika (AND):\n   NOT(A AND B) = (NOT A) OR (NOT B)  ->  ~(A . B) = ~A + ~B\n2. Komplementasi Penjumlahan Logika (OR):\n   NOT(A OR B) = (NOT A) AND (NOT B)  ->  ~(A + B) = ~A . ~B\n\n🔍 Jembatan Keledai Ruangguru:\n'Break the line, change the sign!'\nPecahkan garis bar negasi di atasnya, lalu ubah tanda AND menjadi OR (atau sebaliknya).\n\n🎯 Jawaban Akhir:\n(¬A) ∨ (¬B) atau (NOT A) OR (NOT B)."
    },
    {
      "id": "aok_10",
      "topic": "Peta Karnaugh (K-Map) & Gray Code",
      "question": "Pada penyusunan Peta Karnaugh (K-Map) 4-variabel (AB untuk baris, CD untuk kolom), mengapa label urutan biner antar sel diatur secara spesifik: 00, 01, 11, 10 (bukan 00, 01, 10, 11)?",
      "code": "// K-Map 4-Variable Coordinate Setup:\n// Rows (AB):    00, 01, 11, 10\n// Columns (CD): 00, 01, 11, 10",
      "options": [
        "Karena urutan tersebut adalah standar heksadesimal kuno",
        "Untuk memastikan penerapan Gray Code, di mana hanya tepat SATU bit yang berubah nilai di antara dua sel yang bertetangga",
        "Agar nilai desimal ganjil dan genap terpisah sempurna di setiap kuadran",
        "Karena memori komputer hanya bisa membaca bit 1 jika didahului oleh bit 1"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Gray Code pada K-Map):\nPrinsip kerja Karnaugh Map bertumpu pada penyederhanaan aljabar Boolean: X·Y + X·¬Y = X(Y + ¬Y) = X·(1) = X.\nAgar dua sel yang posisinya berdampingan (geometris bertetangga) dapat disederhanakan dengan mengeliminasi variabel yang saling berkebalikan (Y dan ¬Y), maka kedua sel tersebut HANYA BOLEH BERBEDA TEPAT 1 BIT!\n\n🔍 Analisis Urutan:\n• 00 ke 01: beda 1 bit (bit kedua berubah).\n• 01 ke 11: beda 1 bit (bit pertama berubah).\n• 11 ke 10: beda 1 bit (bit kedua berubah).\n• 10 ke 00 (wrap-around siklis ujung ke ujung): beda 1 bit (bit pertama berubah).\nJika memakai biner konvensional (01 ke 10), kedua bit langsung berubah serentak (beda 2 bit) sehingga sifat ketetanggaan aljabar Boolean gagal terpenuhi!\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_11",
      "topic": "Flip-Flop Sekuensial (JK & D Flip-Flop)",
      "question": "Pada rangkaian sekuensial, sebuah JK Flip-Flop mengatasi kelemahan kondisi terlarang (invalid state S=1, R=1) pada SR Latch. Apa yang terjadi pada output Q dari JK Flip-Flop ketika kedua input diberi nilai J = 1 dan K = 1 saat pulsa clock tiba?",
      "code": "// JK Flip-Flop Truth Table State:\n// J=0, K=0 -> No Change (Memory)\n// J=0, K=1 -> Reset (Q = 0)\n// J=1, K=0 -> Set (Q = 1)\n// J=1, K=1 -> ?",
      "options": [
        "Kondisi output Q menjadi tidak tentu (race condition / error)",
        "Output Q melakukan Toggle (membalikkan nilai state sebelumnya: jika sebelumnya 0 menjadi 1, jika 1 menjadi 0)",
        "Output Q selalu dipaksa bernilai 0",
        "Sirkuit flip-flop langsung mengalami korsleting internal"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Karakteristik JK Flip-Flop):\n• J = 0, K = 0: No change (Hold / Mempertahankan state lama Q).\n• J = 0, K = 1: Reset (Output Q dipaksa menjadi 0).\n• J = 1, K = 0: Set (Output Q dipaksa menjadi 1).\n• J = 1, K = 1: TOGGLE! Nilai Q akan membalik (Q_next = ¬Q_prev).\n\n🔍 Aplikasi Nyata:\nSifat Toggle pada J=1, K=1 adalah fondasi utama pembuatan Frequency Divider (pembagi frekuensi clock dengan faktor 2) dan Binary Ripple Counter (pencacah biner).\n\n🎯 Jawaban Akhir:\nOutput Q melakukan Toggle (Opsi B)."
    }
  ],

  "aritmatika_komputer": [
    {
      "id": "aok_12",
      "topic": "Representasi Two's Complement 8-Bit",
      "question": "Berapakah representasi biner 8-bit Two's Complement dari bilangan desimal bertanda -43?",
      "code": "// Hitung representasi Two's Complement 8-bit dari desimal -43:\n// Langkah 1: Ubah +43 ke biner 8-bit\n// Langkah 2: Lakukan One's Complement (inversi semua bit)\n// Langkah 3: Tambahkan 1",
      "options": [
        "11010101",
        "11010100",
        "10101011",
        "11101011"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Metode 3 Langkah Two's Complement):\nLangkah 1: Tulis nilai positifnya (+43) dalam format biner 8-bit:\n43 = 32 + 8 + 2 + 1 = 00101011_2\n\nLangkah 2: Lakukan Inversi Bit (One's Complement):\n00101011 -> 11010100_2\n\nLangkah 3: Tambahkan biner 1 pada LSB (Least Significant Bit):\n  11010100\n+        1\n----------\n  11010101_2\n\n🔍 Pembuktian Nilai Pembobotan Two's Complement:\nBit 7 (bobot -128) bernilai 1 = -128\nBit 6 (bobot 64) bernilai 1 = +64\nBit 4 (bobot 16) bernilai 1 = +16\nBit 2 (bobot 4) bernilai 1 = +4\nBit 0 (bobot 1) bernilai 1 = +1\nTotal = -128 + 64 + 16 + 4 + 1 = -128 + 85 = -43. Tepat terbukti!\n\n🎯 Jawaban Akhir:\n11010101 (Opsi A)."
    },
    {
      "id": "aok_13",
      "topic": "Aturan Deteksi Overflow Penjumlahan",
      "question": "Pada sistem aritmatika biner Two's Complement, kapankah kondisi Overflow (kejenuhan kapasitas bit) PASTI terjadi saat melakukan penjumlahan dua bilangan?",
      "code": "// Two's Complement Overflow Rule:\n// Contoh 8-bit: Rentang valid [-128 s.d. +127]\n// Kasus 1: (+70) + (+80) = +150 (Melebihi batas +127 -> Overflow!)\n// Kasus 2: (+70) + (-30) = +40 (Beda tanda -> Tidak pernah overflow)",
      "options": [
        "Setiap kali ada bit carry-out yang keluar dari posisi paling kiri (MSB)",
        "Jika dan hanya jika dua bilangan bertanda sama dijumlahkan dan menghasilkan nilai dengan tanda yang berlawanan",
        "Setiap kali bilangan positif dijumlahkan dengan bilangan negatif",
        "Hanya terjadi jika kedua bilangan yang dijumlahkan bernilai nol"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Aturan Emas Deteksi Overflow):\nDalam aritmatika Two's Complement:\n• Penjumlahan dua bilangan beda tanda (Positif + Negatif) TIDAK PERNAH menghasilkan overflow, karena hasilnya pasti berada di antara kedua bilangan tersebut.\n• Overflow HANYA TERJADI jika:\n  1. Bilangan Positif + Bilangan Positif menghasilkan angka NEGATIF.\n  2. Bilangan Negatif + Bilangan Negatif menghasilkan angka POSITIF.\n\n🔍 Implementasi Sirkuit Hardware:\nOverflow dideteksi menggunakan satu gerbang XOR sederhana antara Carry-in ke bit tanda (MSB) dan Carry-out dari bit tanda:\nOverflow = C_in(MSB) ⊕ C_out(MSB).\n\n⚠️ Jebakan Ujian:\nBanyak siswa mengira munculnya carry-out dari MSB otomatis berarti overflow. Ini SALAH BESAR! Pada Two's Complement, carry-out sering muncul pada operasi normal (misal -5 + 7) tanpa terjadi overflow sama sekali.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_14",
      "topic": "Algoritma Perkalian Booth (Booth's Algorithm)",
      "question": "Pada Algoritma Perkalian Booth untuk bilangan bertanda Two's Complement, sepasang bit multiplier [Q0, Q-1] diperiksa pada setiap iterasi. Jika pasangan bit bernilai '1 0', operasi aritmatika apa yang harus dilakukan sebelum pergeseran biner (Arithmetic Shift Right)?",
      "code": "// Booth's Algorithm Bit Inspection Table:\n// [Q0, Q-1] = 0 0 -> No-op (langsung Shift)\n// [Q0, Q-1] = 0 1 -> A = A + M, lalu Shift\n// [Q0, Q-1] = 1 0 -> ?\n// [Q0, Q-1] = 1 1 -> No-op (langsung Shift)",
      "options": [
        "A = A + M (Penjumlahan Akumulator dengan Multiplicand)",
        "A = A - M (Pengurangan Akumulator dengan Multiplicand)",
        "A = A * 2 (Penggandaan nilai Akumulator)",
        "Reset nilai register Q menjadi nol"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Aturan Pasangan Bit Booth):\nAlgoritma Booth mempercepat perkalian bilangan bertanda dengan mendeteksi batas string angka biner 1:\n• 1 0 : Transisi awal blok angka 1 -> Lakukan A = A - M (atau A = A + ~M + 1).\n• 0 1 : Transisi akhir blok angka 1 -> Lakukan A = A + M.\n• 0 0 : Bagian tengah deretan nol -> Tidak ada operasi aritmatika (No-op).\n• 1 1 : Bagian tengah deretan satu -> Tidak ada operasi aritmatika (No-op).\nSetelah salah satu aksi di atas dieksekusi, selalu lakukan Arithmetic Shift Right (ASR) pada gabungan register [A, Q, Q_-1] dengan tetap mempertahankan bit tanda MSB dari A.\n\n🎯 Jawaban Akhir:\nA = A - M (Opsi B)."
    },
    {
      "id": "aok_15",
      "topic": "Standar Floating-Point IEEE 754",
      "question": "Format bilangan titik kambang IEEE 754 Presisi Tunggal (Single Precision 32-bit) terdiri dari 1 bit tanda (Sign), 8 bit eksponen, dan 23 bit fraksi. Berapakah nilai Bias eksponen yang digunakan, dan apa arti khusus jika seluruh 8 bit eksponen bernilai '1' sementara seluruh bit fraksi bernilai '0'?",
      "code": "// IEEE 754 Single Precision 32-bit:\n// [s: 1 bit] [e: 8 bit] [f: 23 bit]\n// Exponent Bias = ?\n// Special case: e = 11111111 (255), f = 000...0 -> ?",
      "options": [
        "Bias = 128; merepresentasikan bilangan Denormalized",
        "Bias = 127; merepresentasikan Infinity (±∞)",
        "Bias = 1023; merepresentasikan Not a Number (NaN)",
        "Bias = 63; merepresentasikan angka nol (0.0)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Struktur IEEE 754 Single Precision 32-bit):\n• 1 bit Sign: 0 untuk positif, 1 untuk negatif.\n• 8 bit Exponent: Menggunakan nilai BIAS = 127 (Excess-127), sehingga nilai eksponen aktual E = e - 127.\n• 23 bit Fraction (Significand): Memiliki implicit leading 1 (1.F) untuk format normalized.\n\n🔍 Nilai-Nilai Khusus (Special Values):\n1. Exponent = 255 (semua 1) & Fraction = 0 -> Merepresentasikan INFINITY (±∞, hasil pembagian bilangan dengan nol).\n2. Exponent = 255 (semua 1) & Fraction ≠ 0 -> Merepresentasikan NaN (Not a Number, hasil operasi tidak terdefinisi seperti 0/0 atau akar negatif).\n3. Exponent = 0 & Fraction = 0 -> Merepresentasikan angka 0 (+0 atau -0).\n4. Exponent = 0 & Fraction ≠ 0 -> Merepresentasikan Denormalized / Subnormal number (tanpa leading 1, yaitu 0.F) untuk mencegah abrupt underflow.\n\n🎯 Jawaban Akhir:\nBias = 127; merepresentasikan Infinity (±∞) (Opsi B)."
    }
  ],

  "memori_internal": [
    {
      "id": "aok_16",
      "topic": "SRAM vs DRAM Semikonduktor",
      "question": "Manakah pernyataan yang paling akurat mengenai perbandingan teknologi antara Static RAM (SRAM) dan Dynamic RAM (DRAM)?",
      "code": "// Semiconductor Memory Comparison:\n// SRAM: Flip-flop circuit (~6 transistors/bit)\n// DRAM: Capacitor + 1 transistor/bit",
      "options": [
        "DRAM lebih cepat daripada SRAM sehingga DRAM selalu dipakai untuk Cache CPU L1 dan L2",
        "SRAM menyimpan bit menggunakan sirkuit flip-flop gerbang logika dan tidak memerlukan penyegaran (refresh), sedangkan DRAM menyimpan bit sebagai muatan pada kapasitor sehingga memerlukan sirkuit penyegaran berkala",
        "DRAM mempertahankan datanya secara permanen saat komputer dimatikan, sedangkan SRAM bersifat volatile",
        "SRAM memiliki kerapatan sel yang jauh lebih tinggi dan harga per bit yang jauh lebih murah dibandingkan DRAM"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Perbandingan SRAM vs DRAM):\n1. SRAM (Static RAM):\n   • Sel memori dibangun dari rangkaian flip-flop gerbang logika (umumnya 6 transistor per bit).\n   • Tidak ada muatan yang bocor sehingga TIDAK MEMERLUKAN refresh berkala selama catu daya menyala.\n   • Waktu akses super cepat (dalam satuan fraksi nanodetik).\n   • Struktur sirkuit memakan area silikon besar -> kerapatan rendah dan harga mahal -> Digunakan untuk Cache Memory (L1, L2, L3).\n2. DRAM (Dynamic RAM):\n   • Sel memori hanya tersusun dari 1 kapasitor mikro dan 1 transistor switching per bit.\n   • Muatan kapasitor bocor seiring waktu sehingga WAJIB disegarkan secara berkala (refresh cycles).\n   • Struktur sangat ringkas -> kerapatan sel super tinggi dan harga murah per gigabyte -> Digunakan untuk Memori Utama (Main Memory / RAM komputer).\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_17",
      "topic": "Prinsip Locality of Reference",
      "question": "Dalam hierarki memori dan desain cache, manakah skenario yang menjadi contoh konkret dari penerapan prinsip 'Spatial Locality' (Lokalisasi Spasial)?",
      "code": "// Locality of Reference:\n// 1. Temporal Locality: Mengakses data yang SAMA berulang kali dalam waktu dekat.\n// 2. Spatial Locality: Mengakses data di SEKITAR lokasi yang baru saja diakses.",
      "options": [
        "CPU membaca nilai variabel counter loop 'int i = 0' yang terus dicek pada setiap iterasi pengulangan",
        "CPU memanggil method rekursif berulang-ulang di stack frame yang sama",
        "CPU membaca elemen-elemen array 1-dimensi secara berurutan dari indeks 0, 1, 2, hingga N",
        "CPU membaca instruksi acak hasil branch tak terprediksi di lokasi memori yang berjauhan"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (Dua Jenis Prinsip Locality):\n• Spatial Locality (Lokalisasi Ruang): Jika sebuah lokasi memori diakses, maka lokasi memori yang letaknya berdekatan secara fisik kemungkinan besar akan segera diakses berikutnya. Contoh: Pembacaan elemen array secara sekuensial (a[0], a[1], a[2]) atau eksekusi baris kode instruksi berurutan tanpa jump.\n• Temporal Locality (Lokalisasi Waktu): Jika sebuah lokasi memori diakses, data di alamat yang SAMA kemungkinan besar akan diakses berulang kali dalam waktu dekat. Contoh: Variabel penghitung perulangan (loop counter `i++`) atau badan loop kecil.\n\n🎯 Jawaban Akhir:\nCPU membaca elemen-elemen array secara berurutan (Opsi C)."
    },
    {
      "id": "aok_18",
      "topic": "Klasifikasi Memori ROM & Flash",
      "question": "Tipe memori semikonduktor non-volatile manakah yang dapat dihapus dan ditulis ulang secara elektrik pada tingkat blok (block-level), tersusun rapat dengan 1 gerbang transistor per sel, dan menjadi teknologi dasar Solid State Drive (SSD) serta flashdisk USB?",
      "code": "// ROM Technologies:\n// - Mask ROM (Pabrikasi)\n// - PROM (Write Once)\n// - EPROM (UV Light erase)\n// - EEPROM (Byte-level electric erase)\n// - Flash Memory (Block-level electric erase)",
      "options": [
        "EPROM (Erasable Programmable ROM)",
        "EEPROM (Electrically Erasable Programmable ROM)",
        "Flash Memory",
        "Mask ROM"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (Evolusi ROM ke Flash):\n• Mask ROM: Data ditanam permanen saat pabrikasi di pabrik silikon (tidak bisa diubah).\n• PROM: Kosong dari pabrik, diprogram 1 kali dengan membakar fuse listrik (Write-Once).\n• EPROM: Dihapus seluruh isinya menggunakan paparan sinar ultraviolet (UV light) melalui jendela kaca kuarsa.\n• EEPROM: Dapat dihapus dan ditulis ulang menggunakan sinyal elektrik pada tingkat BYTE demi byte tanpa sinar UV, namun sel memori transistornya rumit (2-3 transistor per bit).\n• Flash Memory: Penyempurnaan dari EEPROM yang menggunakan 1 floating-gate transistor per sel. Menghapus data secara serentak dalam satuan BLOK (Block-level erase). Jauh lebih padat dan murah, menjadi tulang punggung SSD dan kartu memori modern (NAND Flash).\n\n🎯 Jawaban Akhir:\nFlash Memory (Opsi C)."
    },
    {
      "id": "aok_19",
      "topic": "Kode Hamming SEC-DED (Error Correction)",
      "question": "Pada algoritma Kode Hamming penentu kesalahan memori (SEC-DED), di manakah posisi bit-bit paritas (check bits) selalu diletakkan di dalam rangkaian codeword biner?",
      "code": "// Hamming Code Bit Positioning:\n// Posisi bit: 1, 2, 3, 4, 5, 6, 7, 8, ...\n// Di mana letak Parity Bit P1, P2, P4, P8?",
      "options": [
        "Diletakkan di bagian paling depan codeword secara berurutan",
        "Diletakkan di posisi indeks bit yang merupakan bilangan pangkat dua (posisi 1, 2, 4, 8, 16, ...)",
        "Diletakkan di posisi indeks bit ganjil saja (posisi 1, 3, 5, 7, ...)",
        "Diletakkan acak tergantung instruksi kompilator"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Struktur Kode Hamming SEC-DED):\nRichard Hamming (1950) merancang tata letak bit paritas secara matematis elegan:\nSetiap bit paritas $P_i$ ditempatkan pada posisi bit yang merupakan BILANGAN PANGKAT DUA ($2^n$):\n• Posisi 1 ($2^0$): Parity Bit 1\n• Posisi 2 ($2^1$): Parity Bit 2\n• Posisi 4 ($2^2$): Parity Bit 3\n• Posisi 8 ($2^3$): Parity Bit 4\n• Posisi sisanya (3, 5, 6, 7, 9, 10, ...) diisi oleh Bit Data sesungguhnya ($D_1, D_2, D_3, \dots$).\n\n🔍 Mengapa Pangkat Dua?\nKarena representasi biner dari bilangan pangkat dua hanya memiliki tepat satu angka '1' (misal: 1 = 001, 2 = 010, 4 = 100). Ini memudahkan perhitungan sindrom kesalahan (syndrome word). Jika terjadi single error, nilai desimal dari syndrome word langsung menunjukkan nomor indeks posisi bit yang mengalami bit-flip sehingga dapat langsung dibalikkan untuk diperbaiki (Single Error Correction)!\n\n🎯 Jawaban Akhir:\nPosisi bilangan pangkat dua (1, 2, 4, 8, 16, ...) (Opsi B)."
    }
  ],

  "cache_memory": [
    {
      "id": "aok_20",
      "topic": "Fungsi Pemetaan Cache (Cache Mapping)",
      "question": "Pada pemetaan Cache memori, teknik 'Direct Mapping' memetakan setiap blok memori utama j ke baris cache i dengan rumus i = j mod m (di mana m adalah jumlah baris cache). Apa kelemahan utama dari teknik pemetaan ini?",
      "code": "// Direct Mapping vs Set-Associative:\n// i = j mod m\n// Contoh: Blok 0, Blok 16, Blok 32 memperebutkan Line 0 yang sama!",
      "options": [
        "Sirkuit komparator pencariannya sangat rumit dan mahal",
        "Rentan terjadi 'Thrashing' (dua blok memori yang sering diakses berebut baris cache yang sama sehingga terus-menerus saling menendang keluar)",
        "Tidak bisa digunakan pada prosesor 64-bit",
        "Waktu penjemputan cache line menjadi paling lambat dibanding metode lain"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Kelemahan Direct Mapping & Solusinya):\n• Direct Mapping sangat murah dan cepat karena setiap blok memori hanya punya SATU lokasi baris pasti di dalam cache.\n• Namun jika sebuah program mengeksekusi instruksi dari dua blok memori yang berbeda yang kebetulan memiliki nilai `j mod m` yang sama, CPU akan mengalami THRASHING (cache miss beruntun karena kedua blok terus-menerus saling menggusur keluar dari baris cache yang sama).\n\n🔍 Solusi Industri:\nProsesor modern beralih ke K-Way Set-Associative Mapping (misal 4-way atau 8-way), di mana satu blok memori dapat ditempatkan di salah satu dari $k$ baris dalam set yang bersangkutan, sehingga secara drastis menekan rasio thrashing.\n\n🎯 Jawaban Akhir:\nRentan terjadi 'Thrashing' (Opsi B)."
    },
    {
      "id": "aok_21",
      "topic": "Perhitungan Format Alamat Set-Associative Cache",
      "question": "Sebuah sistem komputer 32-bit memiliki Cache berukuran 64 KB dengan ukuran blok (line size) 64 Byte. Cache tersebut dirancang dengan arsitektur 4-Way Set-Associative. Berapakah pembagian panjang bit alamat fisik untuk [ Tag | Set Index | Word Offset ]?",
      "code": "// Parameter Perhitungan:\n// Alamat Fisik = 32 bit\n// Kapasitas Cache = 64 KB = 2^16 Byte\n// Ukuran Blok = 64 Byte = 2^6 Byte\n// K = 4-way",
      "options": [
        "Tag: 18 bit, Set Index: 8 bit, Word Offset: 6 bit",
        "Tag: 16 bit, Set Index: 10 bit, Word Offset: 6 bit",
        "Tag: 20 bit, Set Index: 6 bit, Word Offset: 6 bit",
        "Tag: 14 bit, Set Index: 12 bit, Word Offset: 6 bit"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Langkah Menghitung Field Alamat Cache):\n1. Hitung Word / Byte Offset:\n   Ukuran Blok = 64 Byte = 2^6 Byte.\n   -> Jumlah bit Word Offset = 6 bit.\n\n2. Hitung Jumlah Baris (Lines) dalam Cache:\n   Total Lines = Kapasitas Cache / Ukuran Blok = (64 × 1024) / 64 = 1024 baris.\n\n3. Hitung Jumlah Set (karena 4-Way Set-Associative):\n   Setiap set berisi 4 baris.\n   Jumlah Set (v) = 1024 / 4 = 256 Set.\n   256 = 2^8.\n   -> Jumlah bit Set Index = 8 bit.\n\n4. Hitung Bit Tag Sisanya:\n   Total Alamat Fisik = 32 bit.\n   Panjang Tag = 32 bit - (Set Index + Word Offset)\n   Panjang Tag = 32 - (8 + 6) = 32 - 14 = 18 bit.\n\n🔍 Format Pembagian Alamat:\n[ Tag: 18 bit ] [ Set Index: 8 bit ] [ Word Offset: 6 bit ].\n\n🎯 Jawaban Akhir:\nTag: 18 bit, Set Index: 8 bit, Word Offset: 6 bit (Opsi A)."
    },
    {
      "id": "aok_22",
      "topic": "Kebijakan Penulisan Cache (Write Policy)",
      "question": "Pada kebijakan penulisan cache 'Write-Back', bagaimanakah cara prosesor mengetahui bahwa data pada suatu baris cache telah mengalami modifikasi dan harus dituliskan kembali ke RAM saat baris tersebut digusur?",
      "code": "// Cache Write Policies:\n// 1. Write-Through: Tulis ke Cache dan RAM secara bersamaan\n// 2. Write-Back: Tulis ke Cache saja, baru update RAM saat digusur (menggunakan Dirty Bit)",
      "options": [
        "CPU selalu menulis ulang seluruh isi cache ke RAM setiap siklus clock",
        "Menggunakan satu bit penanda khusus bernama 'Dirty Bit' (atau Update Bit) pada baris cache tersebut",
        "Dengan membandingkan seluruh isi memori secara berkala melalui polling",
        "Dengan mengirim interupsi hardware ke kartu grafis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Write-Through vs Write-Back):\n• Write-Through: Setiap operasi penulisan CPU langsung dituliskan ke Cache DAN Memori Utama secara serentak. Sangat aman dan konsisten, tetapi boros bandwidth bus memori sehingga memperlambat eksekusi.\n• Write-Back: Operasi penulisan HANYA dilakukan pada Cache untuk kecepatan maksimal. Setiap kali ada perubahan nilai data, sirkuit cache akan mengaktifkan sebuah flag 1-bit bernama 'Dirty Bit' (atau Modified Bit).\n\n🔍 Cara Kerja Penggusuran (Eviction):\nKetika baris cache yang memegang dirty bit = 1 hendak digantikan oleh blok memori baru, controller cache akan menyalin blok lama tersebut ke RAM utama terlebih dahulu sebelum menimpanya. Jika dirty bit = 0 (data tidak pernah diubah), blok lama langsung ditimpa tanpa perlu membuang waktu menulis ke RAM!\n\n🎯 Jawaban Akhir:\nMenggunakan Dirty Bit (Opsi B)."
    }
  ],

  "memori_eksternal_ilp": [
    {
      "id": "aok_23",
      "topic": "Karakteristik Disk Magnetik & Waktu Akses",
      "question": "Pada piringan keras magnetik (Hard Disk Drive), komponen waktu akses manakah yang membutuhkan durasi paling lama karena melibatkan pergerakan mekanik fisik lengan aktuator menuju nomor silinder/lintasan yang dituju?",
      "code": "// Magnetic Disk Total Access Time Formula:\n// T_akses = T_seek + T_rotational_latency + T_transfer\n// Manakah komponen paling lambat?",
      "options": [
        "Transfer Time",
        "Seek Time",
        "Rotational Latency",
        "Controller Overhead"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Tiga Komponen Waktu Akses Disk):\n1. Seek Time (Waktu Cari): Waktu mekanik yang dibutuhkan oleh actuator arm untuk menggerakkan head baca/tulis dari posisinya saat ini hingga tepat berada di atas track (lintasan) yang dituju. Membutuhkan waktu sekitar 3 - 10 milidetik. Ini adalah KOMPONEN PALING LAMBAT dan paling mendominasi waktu akses hard disk!\n2. Rotational Latency (Latensi Putar): Waktu tunggu hingga sektor data yang dituju berputar tepat di bawah head. Rata-rata bernilai setengah periode putaran disk (misal pada disk 7200 RPM, latensi putar rata-rata ~4.17 ms).\n3. Transfer Time: Waktu elektris yang diperlukan untuk menyalin bit-bit data dari permukaan magnetik ke buffer memori setelah head berada di sektor yang benar (paling cepat, dalam satuan fraksi milidetik).\n\n🎯 Jawaban Akhir:\nSeek Time (Opsi B)."
    },
    {
      "id": "aok_24",
      "topic": "Tingkatan Arsitektur RAID (RAID 0 - 6)",
      "question": "Konfigurasi RAID manakah yang menggunakan teknik 'Block-level Striping dengan Paritas Terdistribusi' (Distributed Parity), menghilangkan bottleneck pada satu disk paritas tunggal, dan dapat menoleransi kegagalan tepat 1 disk tanpa kehilangan data sama sekali?",
      "code": "// RAID Comparison:\n// - RAID 0: Non-redundant striping (0 fault tolerance)\n// - RAID 1: Mirroring (duplikasi 100%)\n// - RAID 4: Dedicated Parity disk (Parity bottleneck)\n// - RAID 5: Distributed Parity (1 disk failure tolerated)\n// - RAID 6: Dual Distributed Parity (2 disk failures tolerated)",
      "options": [
        "RAID 0",
        "RAID 1",
        "RAID 5",
        "RAID 6"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (Perbandingan Komprehensif RAID):\n• RAID 0: Striping data murni tanpa redundansi. Kecepatan baca/tulis maksimal, tetapi 1 disk rusak = SELURUH DATA HANCUR (toleransi kegagalan = 0).\n• RAID 1: Mirroring (duplikasi identik). Toleran terhadap kegagalan disk, tetapi kapasitas efektif hanya 50% karena ada salinan kembar.\n• RAID 4: Block striping dengan SATU DEDICATED PARITY DISK. Memiliki kelemahan parah: Parity Disk Bottleneck (setiap proses penulisan ke disk mana pun harus mengantre menulis ke disk paritas yang sama).\n• RAID 5: Menyebarkan blok-blok paritas secara bergantian (Round-Robin Distributed Parity) ke seluruh disk dalam array. Menghilangkan bottleneck paritas, menoleransi 1 disk rusak, dengan kapasitas efektif (N - 1) × kapasitas disk.\n• RAID 6: Menggunakan Dual Distributed Parity (skema P + Q) sehingga sanggup menoleransi kegagalan HINGGA 2 DISK sekaligus!\n\n🎯 Jawaban Akhir:\nRAID 5 (Opsi C)."
    },
    {
      "id": "aok_25",
      "topic": "Superscalar & Ketergantungan Data (Data Hazards)",
      "question": "Perhatikan dua instruksi bahasa assembly berikut ini:\nInstruksi 1: R1 <- R2 + R3\nInstruksi 2: R4 <- R1 + R5\nKetergantungan data jenis apakah yang terjadi antara Instruksi 1 dan Instruksi 2?",
      "code": "// Program Segment:\n// I1: R1 <- R2 + R3  (Menulis ke R1)\n// I2: R4 <- R1 + R5  (Membaca dari R1)",
      "options": [
        "True Data Dependency / Read-After-Write (RAW)",
        "Output Dependency / Write-After-Write (WAW)",
        "Antidependency / Write-After-Read (WAR)",
        "Structural Hazard"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Tiga Bentuk Ketergantungan Register):\n1. Read-After-Write (RAW) / True Data Dependency:\n   Instruksi 2 mencoba membaca operan dari register (R1) sebelum Instruksi 1 selesai menuliskan hasilnya ke R1. Ini adalah ketergantungan SEJATI (intrinsic algorithmic dependency). Instruksi 2 mutlak harus menunggu nilai baru R1 selesai dihitung!\n2. Write-After-Write (WAW) / Output Dependency:\n   Dua instruksi menulis ke register tujuan yang sama (I1: R1 <- ...; I2: R1 <- ...). Urutan akhir penulisan harus dijaga agar isi register konsisten.\n3. Write-After-Read (WAR) / Antidependency:\n   Instruksi 2 mencoba menulis ke register yang masih sedang dibaca oleh Instruksi 1 (I1: R4 <- R1 + R5; I2: R1 <- R2 + R3). Nilai lama R1 tidak boleh tertimpa sebelum I1 selesai membacanya.\n\n⚠️ Catatan Penting:\nWAW dan WAR disebut 'Ketergantungan Semu' (False/Storage Dependency) karena hanya disebabkan oleh keterbatasan nama register, dan DAPAT DIHILANGKAN DENGAN REGISTER RENAMING. Sedangkan RAW adalah ketergantungan sejati yang tidak bisa dihilangkan dengan renaming!\n\n🎯 Jawaban Akhir:\nTrue Data Dependency / Read-After-Write (RAW) (Opsi A)."
    },
    {
      "id": "aok_26",
      "topic": "Register Renaming & Reorder Buffer (ROB)",
      "question": "Pada prosesor Superscalar modern dengan eksekusi tidak berurutan (Out-of-Order Execution), teknik arsitektural manakah yang digunakan untuk menghilangkan ketergantungan semu WAR (Antidependency) dan WAW (Output Dependency)?",
      "code": "// Register Renaming Concept:\n// Logical Register R1 dipetakan secara dinamis ke Physical Register:\n// I1: R1b <- R2 + R3\n// I2: R1c <- R4 + R5\n// Tidak ada lagi konflik nama register R1!",
      "options": [
        "Branch Target Buffer (BTB)",
        "Register Renaming (Penggantian Nama Register secara Dinamis ke Register Fisik Perangkat Keras)",
        "Static Compiler Profiling",
        "Hardware Watchdog Timer"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Mengapa Register Renaming Dibutuhkan?):\n• Ketergantungan WAR dan WAW terjadi semata-mata karena jumlah register arsitektural logis yang didefinisikan oleh ISA (misalnya RAX, RBX, RCX pada x86) terbatas jumlahnya, sehingga instruksi yang berbeda terpaksa menggunakan nama register yang sama untuk data yang tidak saling berhubungan.\n• Register Renaming memetakan register logis tersebut ke dalam kumpulan register fisik hardware yang jumlahnya jauh lebih banyak secara transparan di dalam chip CPU.\n\n🔍 Contoh Kerja Renaming:\n• I1: R1a <- R2 + R3\n• I2: R4 <- R1a + R5\n• I3: R1b <- R6 + R7 (I3 menggunakan register fisik baru R1b, bukan menimpa R1a!)\nDengan demikian, I3 dapat dieksekusi secara paralel tanpa perlu menunggu I2 selesai membaca R1a! Konflik WAR dan WAW lenyap sepenuhnya.\n• Selanjutnya, Reorder Buffer (ROB) memastikan bahwa saat instruksi selesai dihitung secara out-of-order, hasil akhirnya tetap di-commit dan di-retire secara IN-ORDER ke register arsitektural demi menjaga integritas eksekusi program.\n\n🎯 Jawaban Akhir:\nRegister Renaming (Opsi B)."
    },
    {
      "id": "aok_27",
      "topic": "Studi Kasus Superscalar: Pentium 4 vs Cortex-A8",
      "question": "Prosesor Intel Pentium 4 mengimplementasikan arsitektur NetBurst dengan pipeline yang sangat dalam (20-stage hingga 31-stage). Komponen unik manakah pada Pentium 4 yang menggantikan Cache L1 instruksi konvensional dan bertugas menyimpan instruksi x86 yang sudah diterjemahkan ke dalam bentuk micro-operations (µops)?",
      "code": "// Pentium 4 NetBurst Innovation:\n// Replaces conventional L1 Instruction Cache\n// Stores decoded micro-ops (~12,000 uops)",
      "options": [
        "Execution Trace Cache",
        "Data Translation Lookaside Buffer (DTLB)",
        "Floating Point Matrix Unit",
        "Branch History Table (BHT)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Execution Trace Cache pada Pentium 4):\n• Instruksi CISC x86 memiliki panjang biner yang bervariasi (variable-length) dan rumit didekode. Men-decode instruksi ini berulang kali di setiap loop memboroskan daya dan menambah tahapan pipeline.\n• Inovasi besar arsitektur NetBurst Intel Pentium 4 adalah mengganti L1 Instruction Cache biasa dengan EXECUTION TRACE CACHE:\n  Trace Cache menampung sekitar 12.000 micro-operations (µops) yang SUDAH DIDEKODE secara berurutan sesuai alur eksekusi dinamis (trace), termasuk melintasi percabangan yang diprediksi.\n• Manfaatnya: Saat CPU mengeksekusi instruksi dari Trace Cache, tahapan decode x86 yang lambat dilewati sama sekali, sehingga micro-ops langsung dapat disalurkan ke Out-of-Order Execution Logic dengan latensi minimal!\n\n🎯 Jawaban Akhir:\nExecution Trace Cache (Opsi A)."
    }
  ],

  "sistem_io": [
    {
      "id": "aok_28",
      "topic": "Alasan Modul I/O & Karakteristik Periferal",
      "question": "Mengapa perangkat periferal eksternal (seperti keyboard, printer, sensor, dan disk) tidak dihubungkan langsung ke bus sistem utama (System Bus) komputer secara mandiri tanpa perantara modul I/O?",
      "code": "// Generic I/O Interface Rationale:\n// System Bus (High Speed) <---> I/O Module (Bridge/Buffer) <---> Peripheral Devices (Varying Speeds)",
      "options": [
        "Karena bus sistem hanya dapat mengalirkan tegangan listrik arus searah (DC) sedangkan periferal selalu menggunakan arus bolak-balik (AC)",
        "Karena kecepatan transfer periferal jauh lebih lambat dibanding CPU/memori, metode operasinya sangat beragam, serta format dan panjang data sering kali berbeda",
        "Karena periferal eksternal tidak memiliki alamat memori fisik dan dilarang berkomunikasi dengan komponen digital",
        "Karena sistem operasi tidak mengizinkan perangkat lunak membaca data dari luar motherboard"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (3 Alasan Modul I/O Mutlak Diperlukan):\n1. Disparitas Kecepatan: Laju transfer periferal (keyboard beberapa byte/detik) jauh lebih lambat dibanding bus CPU/memori (gigabyte/detik). Jika dihubungkan langsung, CPU akan mengalami idle time ekstrem.\n2. Ragam Metode Operasi: Setiap periferal memiliki mekanisme mekanis/elektromagnetik yang unik; tidak praktis bila CPU harus memuat logika kontrol hardware tiap periferal.\n3. Format & Ukuran Data: Format data dan panjang word periferal sering kali berlainan dengan arsitektur internal CPU, sehingga modul I/O bertindak sebagai penerjemah dan buffer.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_29",
      "topic": "Programmed I/O: Memory-Mapped vs Isolated I/O",
      "question": "Pada teknik Programmed I/O, apa perbedaan utama dan konsekuensi arsitektural antara metode Memory-Mapped I/O dengan Isolated I/O?",
      "code": "// I/O Addressing Approaches:\n// Memory-Mapped: Single address space for Memory & I/O\n// Isolated I/O: Separate address spaces & separate bus control lines",
      "options": [
        "Memory-Mapped I/O memisahkan bus alamat menjadi dua kabel terpisah, sedangkan Isolated I/O menggabungkan CPU dengan periferal",
        "Memory-Mapped I/O menggunakan ruang alamat tunggal sehingga instruksi memori biasa (LOAD/STORE) dapat mengakses I/O namun memakan ruang alamat RAM; sedangkan Isolated I/O memisahkan ruang alamat dan membutuhkan instruksi khusus (seperti IN/OUT)",
        "Memory-Mapped I/O hanya dapat digunakan untuk keyboard, sedangkan Isolated I/O hanya untuk monitor",
        "Isolated I/O selalu menggunakan interupsi perangkat keras, sedangkan Memory-Mapped I/O tidak membutuhkan sinyal clock"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Memory-Mapped vs Isolated I/O):\n• Memory-Mapped I/O: Terdapat ruang tunggal untuk memori dan I/O. Register I/O diperlakukan persis seperti lokasi memori biasa. Keuntungan: pemrograman sangat efisien karena semua instruksi pengolahan memori bisa dipakai langsung ke I/O. Kerugian: memakan porsi ruang pengalamatan memori fisik.\n• Isolated I/O (Port-Mapped): Ruang pengalamatan I/O terpisah dari memori. Membutuhkan saluran kontrol khusus pada bus sistem serta instruksi mesin spesifik (misalnya IN dan OUT pada arsitektur x86). Keuntungan: ruang alamat memori tetap utuh sepenuhnya.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_30",
      "topic": "Interrupt-Driven I/O: Daisy Chain & Arbitrasi",
      "question": "Ketika CPU menerima sinyal interupsi perangkat keras dari beberapa modul I/O, bagaimanakah cara kerja teknik 'Daisy Chain' (Hardware Poll) dalam menentukan modul mana yang meminta layanan?",
      "code": "// Daisy Chain Hardware Polling:\n// CPU ---> [Interrupt Ack Signal] ---> Modul 1 ---> Modul 2 ---> Modul N\n// Modul pertama yang meminta interupsi menangkap sinyal acknowledge tersebut",
      "options": [
        "CPU menjalankan loop software untuk membaca register status setiap modul satu demi satu",
        "CPU mengirimkan sinyal Interrupt Acknowledge yang merambat secara seri (melingkar/chain) melalui modul-modul I/O, dan modul pertama yang mengajukan interupsi akan mengklaim sinyal tersebut",
        "Seluruh modul I/O mengirimkan datanya secara bersamaan ke bus data untuk saling bertabrakan",
        "CPU mematikan seluruh modul I/O yang terhubung dan melakukan reboot otomatis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Teknik Identifikasi Interupsi):\n• Software Poll: CPU melompat ke rutin interupsi dan menguji register status tiap modul secara berurutan. Kerugian: lambat karena harus memeriksa seluruh modul.\n• Daisy Chain (Hardware Poll): Sinyal Interrupt Acknowledge dilewatkan secara berantai dari satu modul ke modul berikutnya. Modul prioritas tertinggi yang mengajukan interupsi akan mencegat sinyal tersebut dan menempatkan vektor alamatnya ke bus data.\n• Bus Arbitration: Modul I/O harus memenangkan hak kepemilikan bus (bus grant) terlebih dahulu sebelum mengaktifkan saluran interupsi.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_31",
      "topic": "Direct Memory Access (DMA) & Cycle-Stealing",
      "question": "Bagaimanakah prinsip kerja Direct Memory Access (DMA) dan apakah yang dimaksud dengan fenomena 'Cycle-Stealing' dalam transfer data berkecepatan tinggi?",
      "code": "// DMA Operation & Cycle-Stealing:\n// CPU delegates block transfer -> DMA Controller takes bus control -> transfers word directly to RAM\n// Cycle-Stealing = DMA borrows 1 bus clock cycle from CPU without full interrupt",
      "options": [
        "DMA menghapus seluruh isi memori utama dan menggantikannya dengan cache prosesor",
        "CPU mendelegasikan transfer blok data kepada kontroler DMA; DMA mengambil alih satu siklus bus dari CPU (Cycle-Stealing) untuk mentransfer data langsung ke/dari memori tanpa melalui register CPU di setiap word",
        "DMA menghentikan sistem komputer secara permanen hingga seluruh data disk terbaca",
        "Cycle-Stealing adalah infeksi virus yang mencuri frekuensi GHz prosesor"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Direct Memory Access & Cycle-Stealing):\n• Peran DMA: Menghilangkan overhead CPU pada transfer data bervolume besar (seperti membaca blok disk/jaringan). CPU hanya menginisialisasi DMA di awal (memberikan alamat awal memori, alamat I/O, dan jumlah byte), lalu CPU bebas mengerjakan komputasi lain.\n• Cycle-Stealing: Ketika modul DMA siap memindahkan satu word data, DMA meminta kendali bus dari CPU. DMA 'mencuri' tepat 1 siklus bus (bus cycle). CPU sedikit tertunda jika sedang butuh bus, namun tidak terjadi interupsi penuh atau context switch. Setelah seluruh blok selesai, baru DMA mengirim 1 interupsi penutup ke CPU.\n\n🎯 Jawaban Akhir:\nOpsi B."
    }
  ],

  "dukungan_os": [
    {
      "id": "aok_32",
      "topic": "Multiprogramming & Pemanfaatan Sumber Daya",
      "question": "Pada sistem komputer uniprogramming, prosesor sering kali menghabiskan lebih dari 90% waktunya dalam keadaan menganggur (idle). Mengapa sistem Multiprogramming sanggup melipatgandakan utilisasi CPU secara drastis?",
      "code": "// Utilization Comparison:\n// Uniprogramming: Run A -> Wait I/O (CPU Idle) -> Run A -> Wait I/O\n// Multiprogramming: Run A -> A Waits I/O -> Immediately Switch to Run B -> CPU Stays Busy!",
      "options": [
        "Karena Multiprogramming melipatgandakan kecepatan clock fisik transistor prosesor",
        "Karena ketika sebuah proses tertahan menunggu operasi I/O yang lambat, CPU langsung dialihkan untuk mengeksekusi proses lain yang berada di memori",
        "Karena Multiprogramming menghapus kebutuhan sistem operasi dan driver perangkat",
        "Karena Multiprogramming menggabungkan seluruh instruksi program menjadi satu file gambar"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Esensi Multiprogramming):\n• Operasi I/O periferal berlangsung ribuan kali lebih lambat dibanding kecepatan kalkulasi CPU. Pada Uniprogramming, CPU terpaksa menganggur menunggu I/O selesai.\n• Pada Multiprogramming, memori menampung beberapa proses sekaligus. Begitu Proses A terhambat menunggu I/O, CPU segera melakukan context switch ke Proses B yang berstatus Ready. Hal ini menjaga CPU tetap sibuk dan meningkatkan throughput sistem secara dramatis.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_33",
      "topic": "Hierarki Penjadwalan: Long, Medium, Short-Term",
      "question": "Sistem operasi modern mengimplementasikan beberapa tingkatan penjadwalan proses. Manakah jenis penjadwal yang dikenal sebagai 'Dispatcher' dan bertugas menentukan proses siap (Ready) mana yang akan segera dialokasikan ke CPU?",
      "code": "// 3 Levels of Scheduling:\n// 1. Long-Term: Add to process pool (Degree of Multiprogramming)\n// 2. Medium-Term: Swapping (Disk <-> RAM)\n// 3. Short-Term (Dispatcher): Allocate CPU to Ready process (Milliseconds frequency)",
      "options": [
        "Long-Term Scheduler",
        "Medium-Term Scheduler",
        "Short-Term Scheduler (Dispatcher)",
        "I/O Queue Manager"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (3 Level Penjadwalan OS):\n• Long-Term Scheduling: Menentukan program mana yang diizinkan masuk ke dalam antrean proses sistem (mengontrol derajat multiprogramming).\n• Medium-Term Scheduling: Bagian dari fungsi swapping; memutuskan kapan suatu proses ditukar keluar ke disk (swap-out) atau ditarik kembali ke RAM (swap-in) untuk mengelola ruang memori.\n• Short-Term Scheduling (Dispatcher): Mengambil keputusan instan mengenai proses mana di memori utama yang akan dieksekusi oleh CPU berikutnya. Dijalankan sangat sering (skala milidetik) setiap kali terjadi interupsi clock, I/O, atau system call.\n\n🎯 Jawaban Akhir:\nShort-Term Scheduler (Dispatcher) (Opsi C)."
    },
    {
      "id": "aok_34",
      "topic": "Memori Virtual: Demand Paging & Thrashing",
      "question": "Pada sistem Memori Virtual dengan skema Demand Paging, apakah yang memicu terjadinya 'Page Fault', dan apa dampak buruk jika terjadi fenomena 'Thrashing' (Labrakan)?",
      "code": "// Demand Paging & Page Fault Handling:\n// CPU accesses Virtual Address -> Page NOT in RAM (Present bit = 0) -> Page Fault Interrupt!\n// Thrashing: System spends more time swapping pages than executing instructions!",
      "options": [
        "Page Fault dipicu oleh kabel bus yang putus, dan Thrashing menyebabkan hard disk terformat ulang secara otomatis",
        "Page Fault terjadi saat program mengakses alamat halaman yang belum ada di memori utama (RAM); sedangkan Thrashing terjadi saat prosesor menghabiskan sebagian besar waktunya hanya untuk bertukar halaman (swapping) daripada menjalankan instruksi",
        "Page Fault terjadi saat prosesor kehabisan instruksi register, dan Thrashing adalah teknik percepatan cache L1",
        "Page Fault terjadi saat kompilator menemukan sintaks salah, dan Thrashing adalah pembersihan memori otomatis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Demand Paging, Page Fault & Thrashing):\n• Demand Paging: Halaman program hanya dimuat ke RAM fisik saat benar-benar dipanggil (just-in-time) memanfaatkan prinsip lokalitas referensi.\n• Page Fault: Jika instruksi CPU mereferensikan halaman yang bit keberadaannya (Present bit) bernilai 0 (belum ada di RAM), hardware membangkitkan interupsi Page Fault. OS menghentikan proses sesaat, membaca halaman dari disk ke frame kosong di RAM, memperbarui Page Table, lalu mengulang instruksi yang gagal.\n• Thrashing (Labrakan): Jika memori fisik terlalu sempit atau derajat multiprogramming terlalu tinggi, halaman yang baru digusur segera dibutuhkan kembali. Akibatnya sistem terjebak dalam siklus tanpa henti menukar halaman ke disk (swapping), dan utilisasi CPU merosot tajam menuju nol!\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_35",
      "topic": "Translation Lookaside Buffer (TLB) & Paging",
      "question": "Mengapa dalam sistem arsitektur translasi alamat memori virtual diperlukan hardware khusus bernama Translation Lookaside Buffer (TLB)?",
      "code": "// Virtual Memory Translation Flow:\n// CPU Virtual Address [Page # | Offset]\n//       |\n//       v\n// [TLB Check] --HIT--> Get Frame # instantly (Fast Cache!)\n//       |\n//     MISS\n//       v\n// Access Page Table in RAM (2 Memory Accesses overhead without TLB)",
      "options": [
        "Untuk menyimpan salinan backup sistem operasi saat komputer mengalami mati listrik",
        "Karena tanpa TLB setiap kali CPU mengakses memori virtual dibutuhkan minimal dua kali akses memori fisik (satu untuk membaca Page Table dan satu untuk mengambil data); TLB bertindak sebagai cache penampung entri translasi halaman terbaru untuk memangkas latensi tersebut",
        "Untuk menghubungkan printer eksternal dengan kartu grafis",
        "Untuk menggantikan peran register ALU dalam operasi pembagian biner"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Peran Vital TLB):\n• Masalah Translasi Paging: Setiap kali CPU ingin mengakses alamat memori virtual, CPU harus membaca entri Page Table di memori utama terlebih dahulu untuk menemukan Frame fisik, baru kemudian mengakses data aslinya di memori fisik (2x akses RAM = penurunan kecepatan 50%).\n• Solusi Hardware TLB: TLB adalah memori asosiatif berkecepatan sangat tinggi di dalam Memory Management Unit (MMU) chip prosesor yang menyimpan entri pemetaan halaman yang baru saja digunakan. Jika terjadi TLB Hit, nomor frame fisik diperoleh dalam fraksi nanodetik tanpa perlu mengakses RAM!\n\n🎯 Jawaban Akhir:\nOpsi B."
    }
  ],

  "set_instruksi_isa": [
    {
      "id": "aok_36",
      "topic": "Format Jumlah Alamat Instruksi (3, 2, 1, vs 0 Alamat)",
      "question": "Dalam perancangan Instruction Set Architecture (ISA), bagaimanakah perbandingan antara format instruksi 1-Alamat dengan format instruksi 0-Alamat saat mengeksekusi operasi aritmatika?",
      "code": "// Instruction Formats Comparison:\n// 1-Address: ADD B  -->  AC <- AC + B (Implicit Accumulator)\n// 0-Address: ADD    -->  S[top] <- S[top-1] + S[top] (Implicit Stack via PUSH/POP)",
      "options": [
        "Instruksi 1-alamat tidak menggunakan register sama sekali, sedangkan 0-alamat membutuhkan 16 register",
        "Instruksi 1-alamat menggunakan register implisit bernama Akumulator (AC) untuk menampung salah satu operan dan hasil; sedangkan instruksi 0-alamat menggunakan struktur Stack implisit di mana operan diambil dari puncak stack (TOS) via operasi PUSH dan POP",
        "Instruksi 0-alamat hanya dapat mengeksekusi percabangan tanpa syarat",
        "Format 1-alamat selalu menghasilkan kode program yang lebih pendek daripada format 3-alamat"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Klasifikasi Format Alamat Instruksi):\n• 3-Alamat (OP Y, A, B): Format paling ekspresif (Y = A op B), program lebih pendek jumlah instruksinya, namun format bit instruksi sangat panjang dan butuh banyak register.\n• 2-Alamat (OP Y, B): Format standar industri (Y = Y op B), hasil menimpa salah satu operan.\n• 1-Alamat (OP B): Menggunakan Akumulator implisit (AC = AC op B). Hanya perlu menyertakan 1 alamat operan kedua.\n• 0-Alamat (OP, misal ADD): Semua alamat operan bersifat implisit di dalam Stack memori (mengambil 2 elemen teratas stack dan menyimpan kembali hasilnya ke puncak stack). Memerlukan instruksi eksplisit PUSH dan POP untuk memasukkan/mengambil data.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_37",
      "topic": "Endianness: Big-Endian vs Little-Endian & ARM E-Bit",
      "question": "Sebuah nilai integer heksadesimal 32-bit 0x12674592 disimpan ke dalam memori mulai dari alamat 0x00400000. Bagaimanakah urutan byte yang tersimpan pada mode Big-Endian dibandingkan dengan Little-Endian?",
      "code": "// Hex Word: 0x12 0x67 0x45 0x92 (MSB = 12, LSB = 92)\n// Memory Addresses: 0x00, 0x01, 0x02, 0x03\n// Big-Endian   : [0x12] [0x67] [0x45] [0x92] (MSB at Lowest Address)\n// Little-Endian: [0x92] [0x45] [0x67] [0x12] (LSB at Lowest Address)",
      "options": [
        "Big-Endian menyimpan [0x92, 0x45, 0x67, 0x12], sedangkan Little-Endian menyimpan [0x12, 0x67, 0x45, 0x92]",
        "Big-Endian menyimpan Most Significant Byte (MSB) pada alamat terendah [0x12, 0x67, 0x45, 0x92]; sedangkan Little-Endian menyimpan Least Significant Byte (LSB) pada alamat terendah [0x92, 0x45, 0x67, 0x12]",
        "Keduanya menyimpan urutan yang persis sama karena format biner selalu identik",
        "Little-Endian hanya dapat menyimpan angka ganjil, sedangkan Big-Endian menyimpan angka genap"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Big-Endian vs Little-Endian):\n• Nilai data 0x12674592 memiliki byte MSB = 12h dan byte LSB = 92h.\n• Big-Endian (Big-End first): Byte paling berbobot (MSB) disimpan di alamat memori paling rendah (awal): alamat 0x00=12, 0x01=67, 0x02=45, 0x03=92.\n• Little-Endian (Little-End first, dipakai Intel x86): Byte paling tidak berbobot (LSB) disimpan di alamat memori paling rendah (awal): alamat 0x00=92, 0x01=45, 0x02=67, 0x03=12.\n• Fitur ARM Bi-Endian: Prosesor ARM mendukung kedua mode secara dinamis melalui status E-bit (Endian bit) pada register kontrol yang dapat diubah dengan instruksi SETEND.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_38",
      "topic": "Ekstensi SIMD x86 (MMX) & Aritmatika Saturasi",
      "question": "Mengapa pada instruksi multimedia SIMD (seperti Intel MMX) diperkenalkan fitur 'Aritmatika Saturasi' (Saturating Arithmetic) sebagai pengganti aritmatika modular wraparound standar?",
      "code": "// Saturation vs Wraparound Example (8-bit Pixel Addition):\n// Color pixel: F0h (very bright) + 30h (addition)\n// Wraparound: F0h + 30h = 120h -> 20h (tiba-tiba piksel menjadi sangat GELAP!)\n// Saturation: F0h + 30h = FFh (mentok di batas maksimum putih terang, tidak overflow)",
      "options": [
        "Untuk mencegah data multimedia bocor keluar dari register ke internet",
        "Untuk mencegah efek visual cacat (seperti piksel warna sangat terang yang tiba-tiba meluap dan berubah menjadi warna sangat gelap akibat overflow wraparound); hasil operasi dibatasi mentok pada nilai representasi maksimum atau minimum",
        "Untuk mengompres file video menjadi ukuran 0 byte",
        "Karena instruksi MMX tidak memiliki sirkuit adder"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Aritmatika Saturasi pada MMX):\n• Masalah Wraparound Standar: Pada aritmatika unsigned 8-bit biasa, jika nilai 240 (F0h) ditambah 48 (30h) menghasilkan 288, bit carry dipotong (truncation/wraparound) sehingga tersisa 32 (20h). Dalam pengolahan gambar/video, menambahkan cahaya pada warna terang justru membuatnya tiba-tiba menjadi gelap gulita (artefak visual cacat).\n• Solusi Aritmatika Saturasi: Jika hasil perhitungan meluap (overflow), nilainya dijenuhkan (saturate) dan dikunci pada batas representasi tertinggi (FFh / 255 untuk unsigned byte). Jika underflow, dikunci pada nilai terendah (00h). Hal ini menjaga konsistensi visual pada manipulasi grafis, video, dan audio.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "aok_39",
      "topic": "Karakteristik ISA ARM: Eksekusi Kondisional & Link Register",
      "question": "Arsitektur ARM memiliki keunikan desain di mana hampir setiap instruksinya memuat field kode kondisi 4-bit (Conditional Execution). Apa keuntungan utama dari fitur ini, dan di manakah alamat kembali disimpan saat instruksi Branch with Link (BL) dipanggil?",
      "code": "// ARM Conditional Execution:\n// ADDEQ R1, R2, R3  (Hanya dieksekusi jika Zero Flag Z = 1)\n// BL subroutine     (Melompat ke subrutin dan menyimpan return address di R14 / LR)",
      "options": [
        "Keuntungannya memangkas kebutuhan instruksi percabangan pendek (branch) yang dapat merusak alur pipeline prosesor; dan alamat kembali disimpan di Link Register (R14 / LR)",
        "Keuntungannya membuat prosesor dapat berjalan tanpa arus listrik; dan alamat kembali disimpan di flash disk",
        "Keuntungannya menggantikan peran cache L2; dan alamat kembali disimpan di accumulator",
        "Keuntungannya menghapus semua register dan hanya menyisakan stack"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Inovasi ISA ARM):\n1. Eksekusi Kondisional Penuh: Setiap instruksi 32-bit ARM memiliki 4-bit Condition Code (EQ, NE, CS, CC, MI, PL, VS, VC, HI, LS, GE, LT, GT, LE, AL). Jika kondisi tidak terpenuhi, instruksi dianggap NOP (No Operation). Ini menghilangkan lompatan branch pendek yang sering mengacaukan pipeline prosesor (branch penalty).\n2. Branch with Link (BL): Saat memanggil prosedur, instruksi BL otomatis menyalin alamat instruksi berikutnya ke Link Register (R14 / LR). Ini jauh lebih cepat daripada prosesor x86 yang harus melakukan operasi push ke stack di memori utama.\n\n🎯 Jawaban Akhir:\nOpsi A."
    }
  ],
  "addressing_modes": [
    {
      "id": "aok_addr_1",
      "topic": "Bab 11 · 7 Basic Addressing Modes",
      "question": "Manakah pasangan Mode Pengalamatan (Addressing Mode) dan rumus Effective Address (EA) / Operand yang TEPAT?",
      "options": [
        "Immediate: EA = (A); Direct: Operand = A; Indirect: EA = R",
        "Immediate: Operand = A; Direct: EA = A; Indirect: EA = (A)",
        "Register: EA = (R); Register Indirect: EA = R; Displacement: EA = A",
        "Stack: EA = A + (PC); Direct: EA = top of stack; Indirect: EA = R"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n7 Mode Pengalamatan Dasar:\n• Immediate: Operand = A (tanpa akses memori)\n• Direct: EA = A (1 akses memori)\n• Indirect: EA = (A) (2+ akses memori)\n• Register: EA = R\n• Register Indirect: EA = (R)\n• Displacement: EA = A + (R)\n• Stack: EA = top of stack.\n\n🎯 Jawaban Akhir:\nImmediate: Operand = A; Direct: EA = A; Indirect: EA = (A)."
    },
    {
      "id": "aok_addr_2",
      "topic": "Bab 11 · Latihan Nilai Akumulator (LOAD)",
      "question": "Diketahui isi memori:\n• Word 20 berisi 40\n• Word 30 berisi 50\n• Word 40 berisi 60\n• Word 50 berisi 70\n\nBerapakah nilai yang dimuat ke akumulator secara berurutan untuk instruksi: `LOAD IMMEDIATE 20`, `LOAD DIRECT 20`, dan `LOAD INDIRECT 20`?",
      "options": [
        "40, 60, 20",
        "20, 40, 60",
        "20, 60, 40",
        "40, 20, 60"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• LOAD IMMEDIATE 20 -> operand langsung angka 20.\n• LOAD DIRECT 20 -> ambil isi Word 20 = 40.\n• LOAD INDIRECT 20 -> Word 20 berisi alamat 40, lalu ambil isi Word 40 = 60.\n\n🎯 Jawaban Akhir:\n20, 40, 60."
    },
    {
      "id": "aok_addr_3",
      "topic": "Bab 11 · Immediate Addressing",
      "question": "Keuntungan utama dan kerugian utama dari mode Immediate Addressing adalah...",
      "options": [
        "Keuntungan: ruang alamat sangat luas 2^n; Kerugian: memerlukan 2 referensi memori",
        "Keuntungan: tidak ada referensi memori ekstra selain fetch instruksi sehingga cepat; Kerugian: ukuran operand dibatasi oleh ukuran address field",
        "Keuntungan: mendukung relokasi program otomatis; Kerugian: membutuhkan register pointer khusus",
        "Keuntungan: instruksi berukuran variabel; Kerugian: selalu membutuhkan akses stack"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPada Immediate Addressing, nilai operand langsung berada di dalam address field instruksi (umumnya dalam two's complement). Proses sangat cepat karena tidak perlu referensi memori tambahan, tetapi besar nilainya dibatasi oleh lebar bit address field.\n\n🎯 Jawaban Akhir:\nKeuntungan: tidak ada referensi memori ekstra selain fetch instruksi sehingga cepat; Kerugian: ukuran operand dibatasi oleh ukuran address field."
    },
    {
      "id": "aok_addr_4",
      "topic": "Bab 11 · Direct vs Indirect Addressing",
      "question": "Mengapa Indirect Addressing (`EA = (A)`) mampu mereferensikan ruang alamat memori yang jauh lebih besar (`2^n`) dibanding Direct Addressing (`EA = A`), dan apa konsekuensi kinerjanya?",
      "options": [
        "Karena operand disimpan langsung di opcode sehingga eksekusi menjadi 2x lebih cepat",
        "Karena field alamat A menunjuk ke word memori (panjang n bit) yang menyimpan alamat operand sebenarnya, namun konsekuensinya membutuhkan 2 referensi memori dalam satu fetch sehingga lebih lambat",
        "Karena alamat efektif dihitung dengan menjumlahkan isi Program Counter sehingga tidak perlu akses memori",
        "Karena hanya menggunakan register internal CPU tanpa menyentuh RAM"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nDirect Addressing dibatasi panjang field alamat instruksi. Indirect Addressing menunjuk ke word memori penuh (lebar n bit -> ruang alamat 2^n) sebagai pointer ke operand, tetapi harus mengakses memori dua kali (ambil pointer, lalu ambil operand).\n\n🎯 Jawaban Akhir:\nKarena field alamat A menunjuk ke word memori (panjang n bit) yang menyimpan alamat operand sebenarnya, namun konsekuensinya membutuhkan 2 referensi memori dalam satu fetch sehingga lebih lambat."
    },
    {
      "id": "aok_addr_5",
      "topic": "Bab 11 · Register vs Register Indirect Addressing",
      "question": "Perbedaan utama antara Register Addressing (`EA = R`) dan Register Indirect Addressing (`EA = (R)`) terletak pada...",
      "options": [
        "Register Addressing tidak memerlukan akses memori karena operand ada di register, sedangkan Register Indirect menggunakan isi register sebagai alamat memori (1 referensi memori)",
        "Register Addressing memakai 2 referensi memori, sedangkan Register Indirect memakai 0 referensi memori",
        "Register Indirect hanya bisa dipakai untuk konstanta immediate",
        "Register Addressing memiliki ruang alamat 2^n yang lebih luas daripada Register Indirect"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Register Addressing: field alamat menunjuk langsung ke register (3–4 bit untuk 8–16 register), 0 akses memori, sangat cepat.\n• Register Indirect: isi register berisi alamat memori tempat operand berada, sehingga butuh 1 referensi memori (lebih cepat dari Indirect biasa yang butuh 2).\n\n🎯 Jawaban Akhir:\nRegister Addressing tidak memerlukan akses memori karena operand ada di register, sedangkan Register Indirect menggunakan isi register sebagai alamat memori (1 referensi memori)."
    },
    {
      "id": "aok_addr_6",
      "topic": "Bab 11 · Displacement Addressing (Relative, Base-Register, Indexed)",
      "question": "Pada Displacement Addressing (`EA = A + (R)`), terdapat tiga variasi utama. Variasi manakah yang menggunakan Program Counter (`PC`) sebagai register implisit dan variasi mana yang digunakan untuk relokasi program di memori?",
      "options": [
        "Indexed memakai PC; Stack memakai Base-Register",
        "Relative Addressing memakai PC (`EA = A + (PC)`); Base-Register Addressing digunakan untuk relokasi segmen program di memori",
        "Base-Register memakai PC; Relative Addressing digunakan khusus untuk iterasi array",
        "Direct memakai PC; Indirect memakai Base-Register"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTiga model Displacement (`EA = A + (R)`):\n1. Relative Addressing: `R = PC` (`EA = A + (PC)`), memanfaatkan lokalitas memori.\n2. Base-Register Addressing: untuk relokasi program/segmen di memori multiprogramming tanpa mengubah instruksi.\n3. Indexed Addressing: `A` = alamat dasar array, `R` = indeks/displacement, cocok untuk program iteratif.\n\n🎯 Jawaban Akhir:\nRelative Addressing memakai PC (`EA = A + (PC)`); Base-Register Addressing digunakan untuk relokasi segmen program di memori."
    },
    {
      "id": "aok_addr_7",
      "topic": "Bab 11 · Postindex vs Preindex",
      "question": "Dalam kombinasi Indexed Addressing dan Indirect Addressing, perbedaan rumus antara **Postindex** dan **Preindex** adalah...",
      "options": [
        "Postindex: `EA = (A + (R))`; Preindex: `EA = (A) + (R)`",
        "Postindex: `EA = (A) + (R)`; Preindex: `EA = (A + (R))`",
        "Postindex: `EA = A + R`; Preindex: `EA = (R)`",
        "Postindex: `EA = (PC) + A`; Preindex: `EA = A`"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Postindex (`EA = (A) + (R)`): melakukan pengindeksan SETELAH indirection (ambil alamat dari memori A dulu, baru tambahkan isi R).\n• Preindex (`EA = (A + (R))`): melakukan pengindeksan SEBELUM indirection (jumlahkan A + isi R dulu, lalu hasilnya dianggap alamat pointer di memori).\n\n🎯 Jawaban Akhir:\nPostindex: `EA = (A) + (R)`; Preindex: `EA = (A + (R))`."
    },
    {
      "id": "aok_addr_8",
      "topic": "Bab 11 · Stack Addressing",
      "question": "Pernyataan yang PALING TEPAT mengenai Stack Addressing adalah...",
      "options": [
        "Instruksi wajib mencantumkan dua field alamat 32-bit secara eksplisit",
        "Merupakan bentuk implied addressing (tanpa referensi alamat eksplisit) yang beroperasi pada puncak stack (LIFO), menghasilkan ukuran instruksi kecil namun pemakaiannya terbatas",
        "Selalu membutuhkan 3 akses memori utama untuk setiap operasi ADD",
        "Menggunakan register index untuk merelokasi segmen program"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nStack Addressing bekerja secara implisit pada Top of Stack (Last In First Out). Dua elemen teratas biasanya berada di register CPU sehingga cepat dan ukuran instruksinya sangat kecil, namun fleksibilitas pemakaiannya terbatas.\n\n🎯 Jawaban Akhir:\nMerupakan bentuk implied addressing (tanpa referensi alamat eksplisit) yang beroperasi pada puncak stack (LIFO), menghasilkan ukuran instruksi kecil namun pemakaiannya terbatas."
    },
    {
      "id": "aok_addr_9",
      "topic": "Bab 11 · Pengalamatan Pentium & PowerPC",
      "question": "Pada arsitektur **Pentium (x86)** tersedia 12 mode pengalamatan dengan pemetaan segmen ke alamat linear, sedangkan pada arsitektur **PowerPC** (load/store) mode Indirect dan Indirect Indexed masing-masing dirumuskan sebagai...",
      "options": [
        "Indirect: `EA = (BR) + D`; Indirect Indexed: `EA = (BR) + (IR)`",
        "Indirect: `EA = (PC) + 1`; Indirect Indexed: `EA = A`",
        "Indirect: `EA = R`; Indirect Indexed: `EA = top of stack`",
        "Indirect: `EA = (A)`; Indirect Indexed: `EA = (A + (R))`"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada PowerPC (load/store architecture):\n• Indirect: `EA = (BR) + D` (Base Register + 16-bit displacement).\n• Indirect Indexed: `EA = (BR) + (IR)` (Base Register + Index Register).\n\n🎯 Jawaban Akhir:\nIndirect: `EA = (BR) + D`; Indirect Indexed: `EA = (BR) + (IR)`."
    },
    {
      "id": "aok_addr_10",
      "topic": "Bab 11 · Instruction Format & Alokasi Bit",
      "question": "Dalam merancang Instruction Format (layout bit opcode dan operand), panjang instruksi umumnya merupakan kelipatan 8-bit dan sejalan dengan ukuran *word*. Empat faktor utama yang saling memengaruhi dalam alokasi bit-bit pengalamatan adalah...",
      "options": [
        "Jumlah mode pengalamatan & operand, jumlah set register, pemisahan register vs memori, serta jangkauan alamat",
        "Kecepatan kipas CPU, kapasitas harddisk, resolusi monitor, dan jenis kabel bus",
        "Jumlah pengguna OS, ukuran cache L3, protokol HTTP, dan jumlah port USB",
        "Panjang nama variabel HLL, jumlah komentar kode, dan versi compiler"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nAlokasi bit pengalamatan melibatkan trade-off antara kelengkapan instruksi dan penghematan ruang: (1) Jumlah mode pengalamatan & operand, (2) Jumlah set register, (3) Register dan Memori, dan (4) Jangkauan Alamat.\n\n🎯 Jawaban Akhir:\nJumlah mode pengalamatan & operand, jumlah set register, pemisahan register vs memori, serta jangkauan alamat."
    }
  ],
  "risc_cisc": [
    {
      "id": "aok_risc_1",
      "topic": "Bab 15 · Karakteristik RISC vs CISC",
      "question": "Manakah kombinasi karakteristik yang paling tepat membedakan arsitektur **RISC** murni (seperti SPARC / MIPS) dari **CISC** (seperti VAX / Intel 80486)?",
      "options": [
        "RISC: panjang instruksi variabel (1–57 byte), banyak mode pengalamatan, memakai control memory microprogram",
        "RISC: panjang instruksi tetap (umumnya 4 byte), mode pengalamatan sederhana, operasi register-to-register (hanya LOAD/STORE yang akses memori), dan kontrol hardwired tanpa control memory",
        "CISC: hanya memiliki 1 mode pengalamatan dan melarang operasi aritmetika langsung ke memori",
        "CISC: tidak pernah memiliki instruksi lebih dari 50 buah"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTabel 15.1 & ciri-ciri RISC:\n• RISC: instruksi tunggal ukuran tetap (4 byte), mode pengalamatan sedikit (<5), hanya LOAD/STORE yang mengakses memori, kontrol hardwired.\n• CISC: instruksi banyak & kompleks, ukuran variabel (misal 2–57 byte pada VAX), banyak mode pengalamatan, memakai control memory (mikroprogram).\n\n🎯 Jawaban Akhir:\nRISC: panjang instruksi tetap (umumnya 4 byte), mode pengalamatan sederhana, operasi register-to-register (hanya LOAD/STORE yang akses memori), dan kontrol hardwired tanpa control memory."
    },
    {
      "id": "aok_risc_2",
      "topic": "Bab 15 · Pendekatan MULT (CISC) vs LOAD-PROD-STORE (RISC)",
      "question": "Pada CISC, perkalian dua lokasi memori cukup ditulis `MULT 2:3, 5:2`, sedangkan pada RISC dipecah menjadi 4 instruksi (`LOAD`, `LOAD`, `PROD`, `STORE`). Mengapa pendekatan RISC tetap mampu menyamai atau mengungguli kecepatan eksekusi?",
      "options": [
        "Karena tiap instruksi RISC sederhana dan selesai dalam 1 siklus detak sehingga sangat ideal untuk pipelining, serta operan tetap dipertahankan di register tanpa terhapus otomatis",
        "Karena RISC tidak perlu menerjemahkan instruksi HLL melalui compiler",
        "Karena RISC langsung mengeksekusi perkalian di dalam RAM tanpa melewati ALU",
        "Karena RISC memiliki ukuran program biner yang selalu jauh lebih kecil daripada CISC"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nMeski baris instruksi RISC lebih banyak, tiap instruksi berdurasi seragam 1 siklus detak sehingga memungkinkan pipelining efisien. Selain itu, operan tetap tersimpan di register setelah operasi sehingga mengurangi akses memori berulang.\n\n🎯 Jawaban Akhir:\nKarena tiap instruksi RISC sederhana dan selesai dalam 1 siklus detak sehingga sangat ideal untuk pipelining, serta operan tetap dipertahankan di register tanpa terhapus otomatis."
    },
    {
      "id": "aok_risc_3",
      "topic": "Bab 15 · Studi Perilaku HLL (Tabel 15.2 & 15.3)",
      "question": "Berdasarkan penelitian empiris Patterson dkk. terhadap program HLL (Pascal dan C), pernyataan manakah yang BENAR mengenai frekuensi operasi dan jenis operand?",
      "options": [
        "Statement GOTO mendominasi lebih dari 50% eksekusi dinamis program",
        "Operasi `ASSIGN` paling menonjol secara kemunculan dinamis (~38–45%), `CALL` & `LOOP` paling berat di referensi memori/mesin, dan rata-rata 55% operand adalah **variabel skalar** (>80% bersifat lokal)",
        "Array/Structure merupakan lebih dari 80% dari seluruh referensi operand",
        "Lebih dari 50% pemanggilan prosedur melewatkan lebih dari 12 argumen"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Tabel 15.2: `ASSIGN` tertinggi pada dynamic occurrence (45% Pascal, 38% C), sedangkan `CALL` & `LOOP` dominan pada machine-instruction & memory-reference weighted.\n• Tabel 15.3: Scalar Variable = 55% (rata-rata), Array/Structure = 25%, Integer Constant = 20%.\n• Tabel 15.4: >98% prosedur memakai <6 argumen.\n\n🎯 Jawaban Akhir:\nOperasi `ASSIGN` paling menonjol secara kemunculan dinamis (~38–45%), `CALL` & `LOOP` paling berat di referensi memori/mesin, dan rata-rata 55% operand adalah **variabel skalar** (>80% bersifat lokal)."
    },
    {
      "id": "aok_risc_4",
      "topic": "Bab 15 · Overlapping Register Windows",
      "question": "Pada teknik **Overlapping Register Windows** (seperti di SPARC), setiap jendela dibagi menjadi tiga area: *Parameter*, *Local*, dan *Temporary*. Bagaimana mekanisme pelewatan parameter saat Prosedur A (`Level J`) memanggil Prosedur B (`Level J+1`)?",
      "options": [
        "Seluruh register lokal disalin ke harddisk terlebih dahulu sebelum prosedur B berjalan",
        "Register *Temporary* milik Level J secara fisik bertumpang tindih (overlap) dengan register *Parameter* milik Level J+1, sehingga parameter dilewatkan tanpa perpindahan data aktual",
        "Parameter selalu dikirim lewat stack di memori utama menggunakan DMA",
        "Prosedur B menimpa register global agar bisa membaca variabel lokal A"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nOverlapping Register Windows membuat area *Temporary* pada pemanggil (`Level J`) secara fisik identik dengan area *Parameter* pada yang dipanggil (`Level J+1`). Hasilnya, pelewatan argumen saat Call/Return terjadi seketika tanpa menyalin data ke memori.\n\n🎯 Jawaban Akhir:\nRegister *Temporary* milik Level J secara fisik bertumpang tindih (overlap) dengan register *Parameter* milik Level J+1, sehingga parameter dilewatkan tanpa perpindahan data aktual."
    },
    {
      "id": "aok_risc_5",
      "topic": "Bab 15 · Circular Buffer Register Windows (N - 1)",
      "question": "Sebuah prosesor RISC menggunakan organisasi buffer sirkuler Register Windows dengan total `N = 8` jendela (seperti SPARC). Berapakah jumlah maksimal aktivasi prosedur bersarang (*nested calls*) yang dapat ditampung secara bersamaan di dalam register sebelum terjadi interrupt overflow (`CWP == SWP`)?",
      "options": [
        "8 aktivasi prosedur",
        "7 aktivasi prosedur (`N - 1`)",
        "4 aktivasi prosedur (`N / 2`)",
        "16 aktivasi prosedur (`2 × N`)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPada buffer sirkuler `N` jendela, satu jendela bertindak sebagai pembatas antara `CWP` (Current Window Pointer) dan `SWP` (Saved Window Pointer) agar register temporary tidak menimpa register parameter jendela paling awal. Jadi kapasitasnya tepat `N - 1` aktivasi prosedur (`8 - 1 = 7`).\n\n🎯 Jawaban Akhir:\n7 aktivasi prosedur (`N - 1`)."
    },
    {
      "id": "aok_risc_6",
      "topic": "Bab 15 · Large Register File vs Cache (Tabel 15.5)",
      "question": "Manakah perbandingan yang TEPAT antara **Large Register File** (berbasis window) dan **Cache** menurut Tabel 15.5?",
      "options": [
        "Large Register File menyimpan seluruh skalar lokal dan save/restore-nya bergantung pada kedalaman bersarang prosedur, sedangkan Cache menyimpan skalar lokal yang baru dipakai dalam bentuk blok memori dan bergantung pada algoritma penggantian cache",
        "Large Register File memakai pengalamatan memori penuh, sedangkan Cache memakai pengalamatan register",
        "Cache dapat mengakses banyak operand dalam 1 siklus, sedangkan Large Register File hanya 1 operand per siklus",
        "Large Register File selalu lebih hemat ruang karena tidak pernah ada ruang jendela yang kosong"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nTabel 15.5:\n• Large Register File: semua skalar lokal, variabel individual, save/restore berdasar nesting depth, register addressing, multiple operands/cycle.\n• Cache: recently-used scalars, blocks of memory, save/restore berdasar cache replacement algorithm, memory addressing, 1 operand/cycle.\n\n🎯 Jawaban Akhir:\nLarge Register File menyimpan seluruh skalar lokal dan save/restore-nya bergantung pada kedalaman bersarang prosedur, sedangkan Cache menyimpan skalar lokal yang baru dipakai dalam bentuk blok memori dan bergantung pada algoritma penggantian cache."
    },
    {
      "id": "aok_risc_7",
      "topic": "Bab 15 · Optimasi Register Berbasis Kompiler (Graph Coloring)",
      "question": "Jika prosesor RISC hanya memiliki sedikit register fisik (misal 16–32 buah), kompiler menggunakan teknik **Graph Coloring** untuk mengalokasikan register simbolik ke register fisik. Apa arti dua simpul yang dihubungkan oleh sebuah sisi (*edge*) pada *register interference graph*, dan apa yang dilakukan jika warna tidak cukup?",
      "options": [
        "Kedua register simbolik tersebut memiliki nilai konstanta yang sama; keduanya digabung ke 1 register",
        "Kedua register simbolik tersebut aktif ('hidup') pada waktu bersamaan sehingga tidak boleh memakai register fisik yang sama; simpul yang tak terwarnai ditempatkan di memori lewat operasi `load`/`store`",
        "Kedua register tersebut berada di prosedur berbeda yang tidak saling memanggil",
        "Simpul yang tak terwarnai akan dihapus oleh linker dari program"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPada Graph Coloring:\n• Simpul = register simbolik. Sisi = kedua register hidup bersamaan (interferensi) sehingga wajib berbeda warna (register fisik).\n• Jika jumlah warna (`n` register fisik) tidak cukup, simpul yang tak kebagian warna di-spill ke memori utama menggunakan `load` dan `store`.\n\n🎯 Jawaban Akhir:\nKedua register simbolik tersebut aktif ('hidup') pada waktu bersamaan sehingga tidak boleh memakai register fisik yang sama; simpul yang tak terwarnai ditempatkan di memori lewat operasi `load`/`store`."
    },
    {
      "id": "aok_risc_8",
      "topic": "Bab 15 · Traffic Memori Register-to-Register vs Memory-to-Memory",
      "question": "Dalam eksperimen Figure 15.5 untuk mengeksekusi 3 operasi (`A <- B + C; B <- A + C; D <- D - B`), pendekatan **Memory-to-Memory** menghasilkan total lalu lintas memori `M = 456` byte (`I=168, D=288`), sedangkan pendekatan **Register-to-Register** hanya menghasilkan...",
      "options": [
        "`M = 60` byte (`I = 60, D = 0`)",
        "`M = 200` byte (`I = 104, D = 96`)",
        "`M = 152` byte (`I = 56, D = 96`)",
        "`M = 512` byte (`I = 256, D = 256`)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nSesuai Figure 15.5(b): ketika operan sudah berada di register (`RA, RB, RC, RD`), 3 instruksi Register-to-Register (`Add RA,RB,RC`, `Add RB,RA,RC`, `Sub RD,RD,RB`) hanya memakan `I = 60` byte instruksi dan `D = 0` byte akses data memori, sehingga total memory traffic `M = 60` byte (jauh lebih hemat dari `456` byte).\n\n🎯 Jawaban Akhir:\n`M = 60` byte (`I = 60, D = 0`)."
    },
    {
      "id": "aok_risc_9",
      "topic": "Bab 15 · Optimasi Pipelining RISC (Delayed Branch & Loop Unrolling)",
      "question": "Pada teknik **Delayed Branch** (Tabel 15.8), instruksi `101 ADD 1, rA` dan `102 JUMP 105` ditukar urutannya menjadi `101 JUMP 105` lalu `102 ADD 1, rA`. Mengapa pertukaran ini meningkatkan efisiensi pipeline tanpa merusak logika program?",
      "options": [
        "Karena `ADD 1, rA` mengisi *delay slot* tepat setelah `JUMP` (menggantikan `NOOP` yang sia-sia) dan dieksekusi sebelum `JUMP` sempat mengubah Program Counter ke alamat 105",
        "Karena `JUMP 105` otomatis membatalkan eksekusi `ADD 1, rA`",
        "Karena `ADD 1, rA` dieksekusi setelah instruksi pada alamat 105 selesai",
        "Karena teknik ini hanya menyisipkan `NOOP` sebanyak 4 kali"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nDelayed Branch memanfaatkan fakta bahwa instruksi tepat setelah cabang (delay slot) tetap diambil & dieksekusi sebelum PC berubah ke target lompatan. Dengan memindahkan instruksi independen `ADD 1, rA` ke delay slot, CPU tidak membuang 1 siklus untuk `NOOP`.\n\n🎯 Jawaban Akhir:\nKarena `ADD 1, rA` mengisi *delay slot* tepat setelah `JUMP` (menggantikan `NOOP` yang sia-sia) dan dieksekusi sebelum `JUMP` sempat mengubah Program Counter ke alamat 105."
    },
    {
      "id": "aok_risc_10",
      "topic": "Bab 15 · MIPS R4000, SPARC & Kontroversi RISC vs CISC",
      "question": "Pernyataan manakah yang PALING TEPAT mengenai prosesor **MIPS R4000**, **SPARC**, dan perkembangan kontroversi RISC vs CISC modern?",
      "options": [
        "MIPS R4000 memakai 3 format instruksi (I-type, J-type, R-type) 64-bit dan superpipeline; SPARC memakai 8 register window melingkar (`CWP`/`WIM`); dan prosesor komersial modern (seperti PowerPC & Pentium) kini memadukan fitur RISC dan CISC",
        "SPARC hanya memiliki 1 register dan tidak mendukung call/return",
        "MIPS R4000 adalah prosesor CISC murni dengan panjang instruksi 1–57 byte",
        "Kontroversi RISC vs CISC sudah terbukti mutlak bahwa CISC tidak pernah memakai teknik pipelining atau cache"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• MIPS R4000: 64-bit, 32 register, 3 format instruksi (I-type, J-type, R-type), superpipeline 8 tahap.\n• SPARC: arsitektur Sun Microsystems berdasar Berkeley RISC, 8 circular register windows (`CWP` & `WIM`), menyintesis mode pengalamatan lain via `R0 + S2` / `RS1 + S2`.\n• Modern: batas RISC dan CISC makin kabur karena saling mengadopsi keunggulan (misal Pentium memakai core micro-ops ala RISC, PowerPC mengambil fitur CISC).\n\n🎯 Jawaban Akhir:\nMIPS R4000 memakai 3 format instruksi (I-type, J-type, R-type) 64-bit dan superpipeline; SPARC memakai 8 register window melingkar (`CWP`/`WIM`); dan prosesor komersial modern (seperti PowerPC & Pentium) kini memadukan fitur RISC dan CISC."
    }
  ],
  "uas_aok": [
    // ==================== BAB 1-4: KONSEP DASAR, PERFORMANSI, ARITMATIKA, DIGITAL LOGIC (1 - 10) ====================
    {
      "id": "uas_aok_1",
      "topic": "Bab 1 · Arsitektur vs Organisasi Komputer",
      "question": "Dalam perancangan sistem komputer, manakah atribut yang termasuk ke dalam **Arsitektur Komputer** (programmer-visible) alih-alih Organisasi Komputer?",
      "options": [
        "Sinyal kontrol perangkat keras, antarmuka memori, dan teknologi sirkuit SRAM",
        "Set instruksi (instruction set), jumlah bit representasi tipe data, dan mode pengalamatan",
        "Jenis pendingin prosesor dan tata letak jalur bus fisik pada motherboard",
        "Tegangan operasi gerbang logika dan frekuensi clock kristal eksternal"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Arsitektur: atribut yang terlihat pemrogram dan berdampak langsung pada eksekusi logis program (ISA, tipe data, mekanisme I/O, addressing modes).\n• Organisasi: unit operasional & interkoneksi fisik yang merealisasikan arsitektur (sinyal kontrol, teknologi memori).\n\n🎯 Jawaban Akhir:\nSet instruksi (instruction set), jumlah bit representasi tipe data, dan mode pengalamatan."
    },
    {
      "id": "uas_aok_2",
      "topic": "Bab 1 · Mesin IAS (Stored-Program)",
      "question": "Pada mesin IAS (John von Neumann), sebuah word 40-bit menampung dua instruksi 20-bit (masing-masing 8-bit Opcode dan 12-bit Alamat). Register manakah yang bertugas menampung **instruksi sebelah kanan** sementara instruksi sebelah kiri sedang dieksekusi?",
      "options": [
        "MAR (Memory Address Register)",
        "IBR (Instruction Buffer Register)",
        "MQ (Multiplier Quotient)",
        "PC (Program Counter)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPada mesin IAS:\n• IR menampung 8-bit opcode instruksi yang sedang dieksekusi.\n• IBR menampung sementara instruksi sebelah kanan (20-bit) dari word 40-bit.\n• MAR menyimpan alamat memori; MBR menampung data/word dari memori.\n\n🎯 Jawaban Akhir:\nIBR (Instruction Buffer Register)."
    },
    {
      "id": "uas_aok_3",
      "topic": "Bab 2 · Hukum Amdahl (Perhitungan Speedup)",
      "question": "Sebuah program memiliki 75% bagian yang dapat diparalelkan (`f = 0,75`) dan 25% bagian sekuensial. Jika dijalankan pada prosesor dengan 3 core (`N = 3`), berapakah *Speedup* total menurut Hukum Amdahl?",
      "options": [
        "3,00 kali",
        "2,00 kali",
        "1,50 kali",
        "4,00 kali"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nRumus Hukum Amdahl:\nS = 1 / [(1 - f) + (f / N)]\nS = 1 / [(1 - 0,75) + (0,75 / 3)] = 1 / [0,25 + 0,25] = 1 / 0,5 = 2,00 kali.\n\n🎯 Jawaban Akhir:\n2,00 kali."
    },
    {
      "id": "uas_aok_4",
      "topic": "Bab 2 · Batas Teoretis Hukum Amdahl",
      "question": "Jika 20% bagian dari sebuah aplikasi bersifat mutlak sekuensial (tidak bisa diparalelkan), berapakah batas maksimum *Speedup* absolut yang mungkin dicapai meskipun jumlah core ditambah hingga tak terhingga (`N -> ∞`)?",
      "options": [
        "4,00 kali",
        "5,00 kali",
        "8,00 kali",
        "10,00 kali"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nJika bagian sekuensial `(1 - f) = 0,20`, maka `f = 0,80`. Saat `N -> ∞`, suku `f / N -> 0`, sehingga:\nLimit Speedup = 1 / (1 - f) = 1 / 0,20 = 5,00 kali.\n\n🎯 Jawaban Akhir:\n5,00 kali."
    },
    {
      "id": "uas_aok_5",
      "topic": "Bab 3 · Standar IEEE 754 Single Precision",
      "question": "Sebuah bilangan floating-point IEEE 754 32-bit memiliki pola bit `1 10000010 01000000000000000000000` (Sign=1, Exponent=`10000010`₂=130, Mantissa=`010...`₂=0,25). Berapakah nilai desimalnya?",
      "options": [
        "+10,0",
        "-10,0",
        "-5,0",
        "-12,5"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nNilai = (-1)^S × 1.M × 2^(E - 127)\n• S = 1 (negatif)\n• E - 127 = 130 - 127 = 3\n• 1.M = 1 + 0,25 = 1,25\n• Nilai = -1 × 1,25 × 2³ = -1,25 × 8 = -10,0.\n\n🎯 Jawaban Akhir:\n-10,0."
    },
    {
      "id": "uas_aok_6",
      "topic": "Bab 3 · Algoritma Booth (Perkalian Bertanda)",
      "question": "Dalam Algoritma Booth untuk perkalian bilangan bertanda two's complement, tindakan apa yang dilakukan ketika pasangan bit `(Q₀, Q₋₁)` bernilai `(1, 0)`?",
      "options": [
        "A = A + M, lalu Arithmetic Shift Right (ASR)",
        "A = A - M, lalu Arithmetic Shift Right (ASR)",
        "Hanya melakukan Arithmetic Shift Right (ASR) tanpa penjumlahan/pengurangan",
        "Melakukan Logical Shift Left (LSL) pada register Q"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nAturan Algoritma Booth pada `(Q₀, Q₋₁)`:\n• `(1, 0)` -> `A = A - M`, lalu ASR.\n• `(0, 1)` -> `A = A + M`, lalu ASR.\n• `(0, 0)` atau `(1, 1)` -> hanya ASR (bit tanda A diduplikasi).\n\n🎯 Jawaban Akhir:\nA = A - M, lalu Arithmetic Shift Right (ASR)."
    },
    {
      "id": "uas_aok_7",
      "topic": "Bab 4 · Gerbang Universal & Hukum De Morgan",
      "question": "Berdasarkan Hukum De Morgan, bentuk ekuivalen dari gerbang `~(A · B)` dan sifat gerbang **NAND/NOR** sebagai gerbang universal adalah...",
      "options": [
        "`~(A · B) = ~A · ~B`; hanya AND yang bersifat universal",
        "`~(A · B) = ~A + ~B`; NAND dan NOR dapat merealisasikan seluruh fungsi logika dasar (NOT, AND, OR)",
        "`~(A · B) = A + B`; XOR merupakan gerbang universal",
        "`~(A · B) = ~A ⊕ ~B`; NOT dan OR adalah gerbang universal"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nHukum De Morgan:\n• `~(A · B) = ~A + ~B`\n• `~(A + B) = ~A · ~B`\nNAND dan NOR disebut gerbang universal karena cukup dengan salah satunya saja kita dapat membangun NOT, AND, OR, hingga XOR.\n\n🎯 Jawaban Akhir:\n`~(A · B) = ~A + ~B`; NAND dan NOR dapat merealisasikan seluruh fungsi logika dasar (NOT, AND, OR)."
    },
    {
      "id": "uas_aok_8",
      "topic": "Bab 4 · Karnaugh Map (Gray Code)",
      "question": "Mengapa urutan indeks baris dan kolom pada Karnaugh Map (K-Map) menggunakan **Gray Code** (`00, 01, 11, 10`) dan bukan urutan biner biasa (`00, 01, 10, 11`)?",
      "options": [
        "Agar dua sel yang bertetangga hanya berbeda tepat 1 bit sehingga variabel yang berubah dapat dieliminasi saat grouping",
        "Agar jumlah sel K-Map menjadi kelipatan 10",
        "Untuk mencegah terjadinya overflow pada bilangan two's complement",
        "Supaya rangkaian sekuensial tidak memerlukan sinyal clock"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada Gray Code (`00 -> 01 -> 11 -> 10`), setiap perpindahan ke sel tetangga hanya mengubah tepat 1 bit. Sifat ini memungkinkan penyederhanaan aljabar Boolean (`A + ~A = 1`) secara visual melalui pengelompokan pangkat dua (1, 2, 4, 8, 16).\n\n🎯 Jawaban Akhir:\nAgar dua sel yang bertetangga hanya berbeda tepat 1 bit sehingga variabel yang berubah dapat dieliminasi saat grouping."
    },
    {
      "id": "uas_aok_9",
      "topic": "Bab 5 · Pipeline Hazards (Data, Structural, Control)",
      "question": "Instruksi `SUB R3, R1, R2` membutuhkan hasil `R1` dari instruksi tepat sebelumnya `ADD R1, R4, R5` yang belum selesai ditulis kembali (Write Back). Kondisi ini disebut...",
      "options": [
        "Structural Hazard (konflik sumber daya hardware)",
        "Data Hazard (ketergantungan data RAW / Read-After-Write)",
        "Control Hazard (ketergantungan percabangan)",
        "Page Fault (halaman tidak ada di RAM)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTiga jenis Pipeline Hazard:\n• Structural Hazard: dua instruksi berebut unit hardware yang sama.\n• Data Hazard: instruksi berikut butuh hasil dari instruksi sebelumnya yang belum selesai (RAW).\n• Control Hazard: instruksi cabang/jump mengubah alur PC.\n\n🎯 Jawaban Akhir:\nData Hazard (ketergantungan data RAW / Read-After-Write)."
    },
    {
      "id": "uas_aok_10",
      "topic": "Bab 5 · Keluarga Prosesor ARM Cortex",
      "question": "Keluarga prosesor ARM Cortex dibagi menjadi tiga profil. Profil manakah yang dirancang khusus untuk **sistem tertanam real-time deterministik** (seperti kontroler rem ABS otomotif dan storage controller) dengan MPU?",
      "options": [
        "ARM Cortex-A (Application)",
        "ARM Cortex-R (Real-Time)",
        "ARM Cortex-M (Microcontroller)",
        "ARM Cortex-X (Extreme)"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Cortex-A: Application (smartphone/OS penuh dengan MMU).\n• Cortex-R: Real-Time (respons deterministik, MPU, otomotif/ABS).\n• Cortex-M: Microcontroller (IoT hemat daya ekstrem).\n\n🎯 Jawaban Akhir:\nARM Cortex-R (Real-Time)."
    },

    // ==================== BAB 6-7: CACHE, MEMORI INTERNAL & EKSTERNAL (11 - 20) ====================
    {
      "id": "uas_aok_11",
      "topic": "Bab 6 · Perbandingan SRAM vs DRAM",
      "question": "Mengapa **SRAM** digunakan sebagai Cache Memory sedangkan **DRAM** digunakan sebagai Main Memory (RAM)?",
      "options": [
        "SRAM memakai 1 transistor + 1 kapasitor yang butuh refresh, sedangkan DRAM memakai 6 transistor flip-flop",
        "SRAM memakai rangkaian flip-flop (6 transistor) yang sangat cepat tanpa butuh refresh, sedangkan DRAM memakai 1 transistor + 1 kapasitor yang rapat dan murah meski perlu refresh periodik",
        "DRAM bersifat non-volatile sedangkan SRAM bersifat volatile",
        "SRAM memiliki kapasitas jauh lebih besar per chip daripada DRAM dengan harga lebih murah"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• SRAM: bistable flip-flop (6 transistor), sangat cepat, tidak perlu refresh, mahal & kurang rapat -> Cache.\n• DRAM: 1 transistor + 1 kapasitor (muatan bocor -> butuh refresh periodik), murah & sangat rapat -> Main Memory.\n\n🎯 Jawaban Akhir:\nSRAM memakai rangkaian flip-flop (6 transistor) yang sangat cepat tanpa butuh refresh, sedangkan DRAM memakai 1 transistor + 1 kapasitor yang rapat dan murah meski perlu refresh periodik."
    },
    {
      "id": "uas_aok_12",
      "topic": "Bab 6 · Pemetaan Cache Set-Associative",
      "question": "Sebuah sistem memakai alamat 32-bit dengan Cache 4-Way Set-Associative berkapasitas 64 KB dan ukuran blok 64 Byte. Berapakah pembagian bit `[Tag | Set Index | Word Offset]`?",
      "options": [
        "Tag = 16 bit, Set = 10 bit, Word Offset = 6 bit",
        "Tag = 18 bit, Set = 8 bit, Word Offset = 6 bit",
        "Tag = 20 bit, Set = 6 bit, Word Offset = 6 bit",
        "Tag = 14 bit, Set = 12 bit, Word Offset = 6 bit"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Word Offset = log₂(64 Byte) = 6 bit.\n• Jumlah Blok = 64 KB / 64 B = 1024 blok.\n• Jumlah Set (4-Way) = 1024 / 4 = 256 set -> Set Index = log₂(256) = 8 bit.\n• Tag = 32 - (8 + 6) = 18 bit.\n\n🎯 Jawaban Akhir:\nTag = 18 bit, Set = 8 bit, Word Offset = 6 bit."
    },
    {
      "id": "uas_aok_13",
      "topic": "Bab 6 · Write Policy (Write-Through vs Write-Back)",
      "question": "Kebijakan penulisan cache manakah yang hanya memperbarui data di Cache terlebih dahulu (menandai blok dengan *dirty bit*) dan baru menulis ke Main Memory saat blok tersebut digantikan (*evicted*)?",
      "options": [
        "Write-Through",
        "Write-Back",
        "Direct Mapping",
        "LRU Replacement"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Write-Through: menulis serentak ke Cache dan RAM setiap kali ada write (konsisten, tapi lalu lintas bus tinggi).\n• Write-Back: hanya tulis ke Cache + set *dirty bit*, baru tulis ke RAM saat blok diganti (mengurangi lalu lintas memori).\n\n🎯 Jawaban Akhir:\nWrite-Back."
    },
    {
      "id": "uas_aok_14",
      "topic": "Bab 6 · Kode Hamming SEC-DED",
      "question": "Berapakah jumlah bit paritas `k` minimum yang diperlukan untuk melindungi `M = 8` bit data menggunakan Kode Hamming koreksi 1-bit error (SEC)?",
      "options": [
        "3 bit paritas",
        "4 bit paritas",
        "5 bit paritas",
        "2 bit paritas"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSyarat Kode Hamming: `2^k >= M + k + 1`.\nUntuk `M = 8`:\n• Coba `k = 3`: `2³ = 8 < 8 + 3 + 1 = 12` (tidak cukup).\n• Coba `k = 4`: `2⁴ = 16 >= 8 + 4 + 1 = 13` (memenuhi!).\n\n🎯 Jawaban Akhir:\n4 bit paritas."
    },
    {
      "id": "uas_aok_15",
      "topic": "Bab 7 · RAID 0, 1, 5, dan 6",
      "question": "Sebuah server basis data membutuhkan toleransi kegagalan hingga **2 disk rusak secara bersamaan** tanpa kehilangan data. Level RAID manakah yang paling tepat digunakan dengan menggunakan *Dual Distributed Parity (P+Q)*?",
      "options": [
        "RAID 0 (Striping)",
        "RAID 1 (Mirroring)",
        "RAID 5 (Single Distributed Parity)",
        "RAID 6 (Dual Distributed Parity Reed-Solomon)"
      ],
      "correct": 3,
      "explanation": "📌 Konsep Kilat:\n• RAID 0: striping, 0 toleransi.\n• RAID 1: mirroring.\n• RAID 5: single distributed parity, tahan 1 disk gagal.\n• RAID 6: dual distributed parity (P+Q), tahan hingga 2 disk gagal bersamaan.\n\n🎯 Jawaban Akhir:\nRAID 6 (Dual Distributed Parity Reed-Solomon)."
    },
    {
      "id": "uas_aok_16",
      "topic": "Bab 7 · Disk Magnetik (Access Time)",
      "question": "Total waktu akses sektor pada disk magnetik terdiri atas tiga komponen utama secara berurutan, yaitu...",
      "options": [
        "Seek Time + Rotational Latency + Transfer Time",
        "TLB Hit + Page Fault + Context Switch",
        "Instruction Fetch + Decode + Write Back",
        "Polling Time + Interrupt Time + DMA Time"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nWaktu akses disk magnetik:\n1. Seek Time: menggerakkan head ke track yang dituju.\n2. Rotational Latency: menunggu sektor berputar tepat di bawah head (rata-rata 1/2 putaran).\n3. Transfer Time: membaca/menulis data.\n\n🎯 Jawaban Akhir:\nSeek Time + Rotational Latency + Transfer Time."
    },

    // ==================== BAB 9-10: UNIT I/O, DMA, SISTEM OPERASI & MEMORI VIRTUAL (17 - 26) ====================
    {
      "id": "uas_aok_17",
      "topic": "Bab 9 · Memory-Mapped I/O vs Isolated I/O",
      "question": "Pada teknik **Memory-Mapped I/O**, bagaimana CPU mengakses register perangkat I/O?",
      "options": [
        "Menggunakan instruksi khusus `IN` dan `OUT` pada ruang alamat terpisah",
        "Perangkat I/O dan memori utama berbagi satu ruang alamat tunggal sehingga CPU cukup memakai instruksi `LOAD`/`STORE` standar",
        "CPU harus selalu menunggu interupsi dari DMA sebelum membaca alamat",
        "Hanya dapat diakses melalui Cache L1"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Memory-Mapped I/O: ruang alamat tunggal untuk RAM dan I/O -> memakai instruksi `LOAD`/`STORE` biasa.\n• Isolated I/O: ruang alamat terpisah -> butuh instruksi khusus `IN`/`OUT`.\n\n🎯 Jawaban Akhir:\nPerangkat I/O dan memori utama berbagi satu ruang alamat tunggal sehingga CPU cukup memakai instruksi `LOAD`/`STORE` standar."
    },
    {
      "id": "uas_aok_18",
      "topic": "Bab 9 · Direct Memory Access (DMA) & Cycle-Stealing",
      "question": "Bagaimana mekanisme **Cycle-Stealing** pada Direct Memory Access (DMA) bekerja saat mentransfer blok data antara perangkat I/O dan RAM?",
      "options": [
        "CPU melakukan busy-waiting loop membaca satu per satu word dari I/O",
        "DMA meminjam 1 siklus bus dari CPU untuk memindahkan word langsung ke/dari RAM tanpa melibatkan CPU di setiap word",
        "DMA menghentikan CPU secara permanen hingga seluruh program selesai",
        "DMA menyimpan seluruh data ke dalam register CPU terlebih dahulu"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPada DMA, CPU hanya terlibat di awal (memberi perintah transfer) dan akhir (menerima interupsi selesai). Selama transfer, DMA melakukan *Cycle-Stealing*: meminjam 1 siklus bus untuk langsung mengakses RAM tanpa interupsi per-word.\n\n🎯 Jawaban Akhir:\nDMA meminjam 1 siklus bus dari CPU untuk memindahkan word langsung ke/dari RAM tanpa melibatkan CPU di setiap word."
    },
    {
      "id": "uas_aok_19",
      "topic": "Bab 10 · Antarmuka Sistem (ISA, ABI, API)",
      "question": "Urutan tiga lapisan antarmuka sistem dari tingkat paling rendah (batas hardware/software) hingga tingkat tertinggi (pustaka aplikasi) adalah...",
      "options": [
        "API -> ABI -> ISA",
        "ISA -> ABI -> API",
        "ABI -> ISA -> API",
        "ISA -> API -> ABI"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• ISA (Instruction Set Architecture): batas antara hardware dan software (bahasa mesin).\n• ABI (Application Binary Interface): standar portabilitas biner & system call OS.\n• API (Application Programming Interface): pustaka fungsi tingkat tinggi.\n\n🎯 Jawaban Akhir:\nISA -> ABI -> API."
    },
    {
      "id": "uas_aok_20",
      "topic": "Bab 10 · 3 Tingkatan Penjadwalan OS",
      "question": "Tingkatan penjadwalan sistem operasi manakah yang bertugas melakukan fungsi **Swapping** (memindahkan proses antara RAM dan disk) serta tingkatan mana yang disebut **Dispatcher** (memilih proses *Ready* ke CPU dalam milidetik)?",
      "options": [
        "Long-Term Scheduling (Swapping) dan Medium-Term Scheduling (Dispatcher)",
        "Medium-Term Scheduling (Swapping) dan Short-Term Scheduling (Dispatcher)",
        "Short-Term Scheduling (Swapping) dan Long-Term Scheduling (Dispatcher)",
        "Batch Scheduling dan Interrupt Polling"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Long-Term: menentukan job masuk ke pool proses (mengontrol derajat multiprogramming).\n• Medium-Term: fungsi Swapping antara RAM dan disk.\n• Short-Term (Dispatcher): memilih proses Ready yang dijalankan CPU dalam skala milidetik.\n\n🎯 Jawaban Akhir:\nMedium-Term Scheduling (Swapping) dan Short-Term Scheduling (Dispatcher)."
    },
    {
      "id": "uas_aok_21",
      "topic": "Bab 10 · Memori Virtual, Page Fault & Thrashing",
      "question": "Dalam sistem Memori Virtual berbasis Demand Paging, kondisi **Thrashing** terjadi ketika...",
      "options": [
        "Semua halaman program sudah termuat di dalam TLB dengan hit ratio 100%",
        "Prosesor menghabiskan hampir seluruh waktunya untuk menukar halaman (paging) antara RAM dan disk daripada mengeksekusi instruksi",
        "Ukuran page dibuat terlalu kecil sehingga alamat fisik menjadi 64-bit",
        "Sistem operasi memindahkan seluruh proses dari state Running ke Ready"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nThrashing (labrakan) terjadi ketika memori fisik terlalu penuh dan halaman terus-menerus mengalami Page Fault sehingga CPU sibuk melakukan swap ke disk dan utilitas eksekusi instruksi anjlok.\n\n🎯 Jawaban Akhir:\nProsesor menghabiskan hampir seluruh waktunya untuk menukar halaman (paging) antara RAM dan disk daripada mengeksekusi instruksi."
    },
    {
      "id": "uas_aok_22",
      "topic": "Bab 10 · Perhitungan Effective Access Time (EAT) TLB",
      "question": "Sebuah sistem memiliki waktu akses TLB `t_TLB = 10 ns`, waktu akses RAM `t_RAM = 100 ns`, dan **TLB hit ratio `h = 90%` (0,90)**. Berapakah *Effective Access Time* (EAT) untuk mengakses satu data memori virtual?",
      "options": [
        "100 ns",
        "120 ns",
        "210 ns",
        "110 ns"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nRumus EAT Virtual Memory:\nEAT = h × (t_TLB + t_RAM) + (1 - h) × (t_TLB + 2 × t_RAM)\nEAT = 0,90 × (10 + 100) + 0,10 × (10 + 200)\nEAT = 0,90 × 110 + 0,10 × 210 = 99 + 21 = 120 ns.\n\n🎯 Jawaban Akhir:\n120 ns."
    },

    // ==================== BAB 11: INSTRUCTION SET, ENDIANNESS & ARM (23 - 26) ====================
    {
      "id": "uas_aok_23",
      "topic": "Bab 11 · Format Jumlah Alamat Instruksi",
      "question": "Untuk mengevaluasi ekspresi `Y = (A - B) / (C + D × E)`, format instruksi manakah yang menghasilkan **jumlah instruksi paling sedikit** tetapi memiliki panjang tiap instruksi paling besar, dan format mana yang beroperasi implisit pada Top of Stack (`TOS`)?",
      "options": [
        "3-Alamat (paling sedikit instruksi) dan 0-Alamat (Stack)",
        "1-Alamat (paling sedikit instruksi) dan 2-Alamat (Stack)",
        "0-Alamat (paling sedikit instruksi) dan 3-Alamat (Stack)",
        "2-Alamat (paling sedikit instruksi) dan 1-Alamat (Stack)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Format 3-Alamat (`OP Y, A, B`): paling sedikit baris instruksi, namun tiap instruksi panjang.\n• Format 2-Alamat (`OP Y, B`): hasil menimpa salah satu operan.\n• Format 1-Alamat (`OP B`): memakai Akumulator implisit.\n• Format 0-Alamat (`ADD`, `SUB`): operan implisit di puncak Stack (TOS).\n\n🎯 Jawaban Akhir:\n3-Alamat (paling sedikit instruksi) dan 0-Alamat (Stack)."
    },
    {
      "id": "uas_aok_24",
      "topic": "Bab 11 · Big-Endian vs Little-Endian",
      "question": "Nilai heksadesimal 32-bit `0x12345678` disimpan mulai dari alamat memori `0x100` hingga `0x103`. Pada arsitektur **Little-Endian** (seperti Intel x86), byte berapakah yang tersimpan pada alamat terendah `0x100`?",
      "options": [
        "`0x12` (Most Significant Byte)",
        "`0x78` (Least Significant Byte)",
        "`0x34`",
        "`0x56`"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Little-Endian (x86): menyimpan Least Significant Byte (`0x78`) pada alamat terendah (`0x100`).\n• Big-Endian: menyimpan Most Significant Byte (`0x12`) pada alamat terendah (`0x100`).\n\n🎯 Jawaban Akhir:\n`0x78` (Least Significant Byte)."
    },
    {
      "id": "uas_aok_25",
      "topic": "Bab 11 · Aritmatika Saturasi & SIMD",
      "question": "Pada pemrosesan piksel 8-bit dengan ekstensi SIMD (Intel MMX), apa keunggulan **Aritmatika Saturasi** ketika hasil penjumlahan dua nilai piksel melebihi `255` (`0xFF`)?",
      "options": [
        "Nilainya otomatis berputar kembali ke `0` (wraparound) sehingga gambar menjadi gelap",
        "Nilainya dikunci pada batas maksimum `0xFF` (255) untuk mencegah artefak warna terbalik",
        "CPU langsung memicu interupsi Page Fault",
        "Piksel tersebut dihapus dari frame buffer"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nAritmatika Saturasi mengunci hasil overflow pada nilai maksimum (`0xFF` = 255) atau underflow pada `0x00` (0), sehingga piksel sangat terang tetap putih dan tidak berubah menjadi hitam (wraparound).\n\n🎯 Jawaban Akhir:\nNilainya dikunci pada batas maksimum `0xFF` (255) untuk mencegah artefak warna terbalik."
    },
    {
      "id": "uas_aok_26",
      "topic": "Bab 11 · Fitur Unik ISA ARM (Predikasi & Link Register)",
      "question": "Pada arsitektur ARM, bagaimana instruksi `BL` (*Branch with Link*) menyimpan alamat kembali (*return address*) saat memanggil subrutin, serta apa fungsi 4-bit *condition field* pada hampir setiap instruksi ARM?",
      "options": [
        "`BL` menyimpan return address di Link Register (`R14/LR`) tanpa akses stack; condition field memungkinkan eksekusi kondisional tanpa branch penalty pendek",
        "`BL` selalu mendorong alamat kembali ke harddisk; condition field mengatur endianness",
        "`BL` menghapus seluruh isi register `R0–R12`; condition field menandai ukuran cache",
        "`BL` hanya berjalan pada mode Little-Endian"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nDua keunggulan ISA ARM:\n1. Branch with Link (`BL`) menyimpan return address langsung ke `R14` (Link Register) tanpa overhead akses stack memori.\n2. Predikasi kondisional (4-bit condition field: `EQ, NE, GE, LT`, dll.) mengeksekusi/melewati instruksi secara langsung tanpa membuang siklus pipeline akibat cabang pendek.\n\n🎯 Jawaban Akhir:\n`BL` menyimpan return address di Link Register (`R14/LR`) tanpa akses stack; condition field memungkinkan eksekusi kondisional tanpa branch penalty pendek."
    },

    // ==================== BAB 12: ADDRESSING MODES & INSTRUCTION FORMATS (27 - 36) ====================
    {
      "id": "uas_aok_27",
      "topic": "Bab 12 · Perhitungan Nilai Addressing Modes",
      "question": "Diketahui isi memori:\n• Word 30 berisi 50\n• Word 50 berisi 70\n• Word 70 berisi 90\n\nBerapakah nilai yang dimuat ke akumulator secara berurutan untuk: `LOAD IMMEDIATE 30`, `LOAD DIRECT 30`, dan `LOAD INDIRECT 30`?",
      "options": [
        "50, 70, 90",
        "30, 50, 70",
        "30, 70, 50",
        "50, 30, 70"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• `LOAD IMMEDIATE 30` -> operand langsung angka `30`.\n• `LOAD DIRECT 30` -> `EA = 30`, isi Word 30 = `50`.\n• `LOAD INDIRECT 30` -> `EA = (30) = 50`, isi Word 50 = `70`.\n\n🎯 Jawaban Akhir:\n30, 50, 70."
    },
    {
      "id": "uas_aok_28",
      "topic": "Bab 12 · Immediate & Direct Addressing",
      "question": "Mode pengalamatan manakah yang memiliki kecepatan paling tinggi karena **tidak memerlukan referensi memori tambahan** setelah instruksi diambil, namun besar nilai operannya dibatasi oleh lebar *address field*?",
      "options": [
        "Indirect Addressing",
        "Immediate Addressing",
        "Register Indirect Addressing",
        "Base-Register Addressing"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nImmediate Addressing (`Operand = A`) menyimpan konstanta langsung di dalam bit address field instruksi (umumnya dalam two's complement). Tidak ada akses memori tambahan, namun nilai operand terbatas ukuran field alamat.\n\n🎯 Jawaban Akhir:\nImmediate Addressing."
    },
    {
      "id": "uas_aok_29",
      "topic": "Bab 12 · Indirect vs Register Indirect Addressing",
      "question": "Mengapa **Register Indirect Addressing** (`EA = (R)`) lebih cepat daripada **Indirect Addressing** (`EA = (A)`) dalam satu siklus pengambilan operand, padahal keduanya sama-sama memberikan ruang alamat luas `2^n`?",
      "options": [
        "Karena Register Indirect hanya memerlukan 1 referensi memori utama (alamat sudah ada di register), sedangkan Indirect memerlukan 2 referensi memori utama",
        "Karena Register Indirect memerlukan 0 referensi memori utama",
        "Karena Indirect Addressing selalu membutuhkan akses ke Cache L3 terlebih dahulu",
        "Karena Register Indirect tidak menggunakan register sama sekali"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Indirect (`EA = (A)`): akses memori 1x untuk baca pointer, lalu akses memori 1x lagi untuk baca operand = **2 referensi memori**.\n• Register Indirect (`EA = (R)`): pointer sudah ada di register CPU (cepat), sehingga cukup **1 referensi memori** untuk baca operand.\n\n🎯 Jawaban Akhir:\nKarena Register Indirect hanya memerlukan 1 referensi memori utama (alamat sudah ada di register), sedangkan Indirect memerlukan 2 referensi memori utama."
    },
    {
      "id": "uas_aok_30",
      "topic": "Bab 12 · Register Addressing",
      "question": "Keuntungan utama **Register Addressing** (`EA = R`) dari sisi format instruksi dan kinerja eksekusi adalah...",
      "options": [
        "Field alamat hanya butuh sedikit bit (3–4 bit untuk 8–16 register) sehingga ukuran instruksi kecil, dan akses register jauh lebih cepat tanpa referensi memori",
        "Menyediakan ruang alamat virtual hingga 2^64 byte per instruksi",
        "Memungkinkan satu instruksi memuat seluruh isi array di RAM",
        "Menghilangkan kebutuhan akan ALU"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nRegister Addressing (`EA = R`) memiliki field alamat sangat kecil (3–4 bit cukup untuk 8–16 register), tidak perlu mengakses RAM, dan eksekusinya sangat cepat. Kerugiannya: jumlah register sangat terbatas.\n\n🎯 Jawaban Akhir:\nField alamat hanya butuh sedikit bit (3–4 bit untuk 8–16 register) sehingga ukuran instruksi kecil, dan akses register jauh lebih cepat tanpa referensi memori."
    },
    {
      "id": "uas_aok_31",
      "topic": "Bab 12 · Displacement Addressing (Relative, Base-Register, Indexed)",
      "question": "Pada Displacement Addressing (`EA = A + (R)`), jika `R` adalah **Base Register** maka mode ini terutama digunakan untuk _____, sedangkan jika `R` adalah **Index Register** (`EA = A + R`) maka mode ini optimal untuk _____.",
      "options": [
        "Iterasi elemen array; relokasi segmen program",
        "Relokasi segmen program di memori multiprogramming tanpa ubah instruksi; eksekusi program iteratif / pengaksesan array",
        "Menunjuk puncak stack; menyimpan konstanta immediate",
        "Menghitung alamat cabang relatif terhadap PC; mengganti mode endian"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Base-Register Addressing: memudahkan relokasi program/segmen di memori multiprogramming cukup dengan mengubah isi Base Register.\n• Indexed Addressing: `A` = alamat dasar array, `R` = indeks (`R++`), optimal untuk loop iterasi array.\n• Relative Addressing: `R = PC` (`EA = A + (PC)`).\n\n🎯 Jawaban Akhir:\nRelokasi segmen program di memori multiprogramming tanpa ubah instruksi; eksekusi program iteratif / pengaksesan array."
    },
    {
      "id": "uas_aok_32",
      "topic": "Bab 12 · Indexed Addressing: Postindex vs Preindex",
      "question": "Diketahui `A = 100`, isi memori pada alamat `100` adalah `200`, isi register `R = 20`, dan isi memori pada alamat `120` adalah `300`. Berapakah Effective Address (`EA`) masing-masing untuk mode **Postindex** dan **Preindex**?",
      "options": [
        "Postindex = 220; Preindex = 300",
        "Postindex = 300; Preindex = 220",
        "Postindex = 120; Preindex = 200",
        "Postindex = 200; Preindex = 120"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Postindex: `EA = (A) + (R)` = `(100) + 20` = `200 + 20 = 220`.\n• Preindex: `EA = (A + (R))` = `(100 + 20)` = `(120) = 300`.\n\n🎯 Jawaban Akhir:\nPostindex = 220; Preindex = 300."
    },
    {
      "id": "uas_aok_33",
      "topic": "Bab 12 · Stack Addressing",
      "question": "Pada **Stack Addressing**, instruksi `ADD` tidak mencantumkan alamat operan sama sekali. Bagaimana cara kerjanya?",
      "options": [
        "Menjumlahkan isi register R0 dan R1",
        "Secara implisit melakukan pop dua elemen teratas stack (LIFO), menjumlahkannya, lalu mendorong hasilnya kembali ke puncak stack",
        "Membaca alamat `0x00` dan `0x01` dari RAM",
        "Mengambil dua konstanta immediate dari opcode berikutnya"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nStack Addressing adalah bentuk implied addressing pada struktur LIFO: instruksi `ADD` melakukan pop 2 elemen teratas stack, menjumlahkannya, dan push hasil ke puncak stack (2 elemen teratas biasanya berada di register CPU).\n\n🎯 Jawaban Akhir:\nSecara implisit melakukan pop dua elemen teratas stack (LIFO), menjumlahkannya, lalu mendorong hasilnya kembali ke puncak stack."
    },
    {
      "id": "uas_aok_34",
      "topic": "Bab 12 · Pengalamatan Pentium & PowerPC",
      "question": "Dalam arsitektur **PowerPC** (load/store), terdapat dua mode pengalamatan memori utama: *Indirect* (`EA = (BR) + D`) dan *Indirect Indexed* (`EA = (BR) + (IR)`). Sedangkan untuk instruksi percabangan (*Branch*) pada PowerPC, mode Indirect menggunakan...",
      "options": [
        "Link Register atau Count Register (`EA = (L/CR)`)",
        "Stack Pointer (`EA = top of stack`)",
        "Program Counter dikali 2",
        "Segment Selector dan Descriptor Table"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada PowerPC:\n• Branch Absolute: `EA = I`\n• Branch Relative: `EA = (PC) + I`\n• Branch Indirect: `EA = (L/CR)` (Link Register atau Count Register).\n\n🎯 Jawaban Akhir:\nLink Register atau Count Register (`EA = (L/CR)`)."
    },
    {
      "id": "uas_aok_35",
      "topic": "Bab 12 · Format Instruksi & Mode Field",
      "question": "Sebuah CPU memiliki 4 operasi aritmetika (+, -, ×, /) yang dikodekan dalam **2-bit Opcode** dan 4 mode pengalamatan (Immediate, Direct, Indirect, Register) dalam **2-bit Mode field**. Jika kode `0010` berarti Penjumlahan mode Indirect, maka kode untuk **Pengurangan dengan mode Register** adalah...",
      "options": [
        "`0100`",
        "`0111`",
        "`0110`",
        "`1011`"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMerujuk contoh Bab 11 hal 11:\n• Opcode: `00` (+), `01` (-), `10` (×), `11` (/).\n• Mode: `00` (Immediate), `01` (Direct), `10` (Indirect), `11` (Register).\nJadi Pengurangan (`01`) + Register (`11`) = `0111`.\n\n🎯 Jawaban Akhir:\n`0111`."
    },
    {
      "id": "uas_aok_36",
      "topic": "Bab 12 · Trade-off Panjang Instruksi",
      "question": "Dalam perancangan format instruksi, terdapat *trade-off* mendasar antara...",
      "options": [
        "Kelengkapan repertoar instruksi/jangkauan alamat yang kuat dengan penghematan ruang memori & kecepatan fetch/decode",
        "Kapasitas harddisk SSD dengan kecepatan kipas prosesor",
        "Jumlah warna monitor dengan jumlah port Ethernet",
        "Bahasa pemrograman C dengan bahasa pemrograman Pascal"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n*Trade-off between powerful instruction repertoire and saving space*: instruksi yang lebih panjang memberi lebih banyak opcode, mode, register, dan jangkauan alamat, tetapi memakan lebih banyak memori dan bandwidth bus.\n\n🎯 Jawaban Akhir:\nKelengkapan repertoar instruksi/jangkauan alamat yang kuat dengan penghematan ruang memori & kecepatan fetch/decode."
    },

    // ==================== BAB 13-14: RISC VS CISC & SUPERSCALAR (37 - 50) ====================
    {
      "id": "uas_aok_37",
      "topic": "Bab 13/15 · Ciri-Ciri Arsitektur RISC vs CISC",
      "question": "Berdasarkan Tabel 15.1, manakah karakteristik yang dimiliki prosesor **CISC** (seperti VAX 11/780 dan Intel 80486) tetapi **TIDAK** dimiliki oleh prosesor **RISC** murni (seperti SPARC dan MIPS R4000)?",
      "options": [
        "Ukuran instruksi tetap 4 byte dan kontrol hardwired tanpa control memory",
        "Ukuran instruksi bervariasi (misal 1–11 byte atau 2–57 byte), banyak mode pengalamatan, dan menggunakan *control memory* mikroprogram",
        "Operasi hanya berupa register-to-register dengan instruksi LOAD dan STORE terpisah",
        "Memiliki jumlah general-purpose register hingga ratusan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nTabel 15.1:\n• CISC (IBM 370, VAX, 80486): instruksi banyak (208–303), panjang variabel, banyak addressing mode (4–22), memiliki control memory (246–480 kbits).\n• RISC (SPARC, MIPS R4000): instruksi sedikit (69–94), panjang tetap 4 byte, 1 addressing mode, tanpa control memory.\n\n🎯 Jawaban Akhir:\nUkuran instruksi bervariasi (misal 1–11 byte atau 2–57 byte), banyak mode pengalamatan, dan menggunakan *control memory* mikroprogram."
    },
    {
      "id": "uas_aok_38",
      "topic": "Bab 13/15 · Semantic Gap & Studi Program HLL",
      "question": "Dalam perancangan arsitektur prosesor, istilah **Semantic Gap** merujuk pada...",
      "options": [
        "Jarak fisik antara Cache L1 dan RAM di motherboard",
        "Perbedaan antara operasi kompleks yang disediakan dalam bahasa tingkat tinggi (HLL) dan operasi dasar yang disediakan dalam arsitektur komputer",
        "Selisih waktu antara Seek Time dan Rotational Latency pada harddisk",
        "Perbedaan jumlah bit antara register integer dan register floating-point"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSemantic Gap adalah kesenjangan antara operasi tingkat tinggi pada HLL (seperti Pascal/C) dengan instruksi mesin pada arsitektur komputer. Studi HLL menunjukkan kebanyakan operasi sebenarnya sederhana (`ASSIGN` dan `IF`) dan >80% skalar bersifat lokal.\n\n🎯 Jawaban Akhir:\nPerbedaan antara operasi kompleks yang disediakan dalam bahasa tingkat tinggi (HLL) dan operasi dasar yang disediakan dalam arsitektur komputer."
    },
    {
      "id": "uas_aok_39",
      "topic": "Bab 13/15 · Hasil Riset Operand & Procedure Call (Tabel 15.3–15.4)",
      "question": "Penelitian Tanenbaum dan Patterson terhadap program HLL (C dan Pascal) menemukan fakta penting yang menjadi dasar lahirnya Register Windows pada RISC, yaitu...",
      "options": [
        "98% pemanggilan prosedur melewatkan lebih dari 20 argumen",
        "Rata-rata 55% operand adalah variabel skalar (mayoritas lokal), dan >98% pemanggilan prosedur hanya melewatkan kurang dari 6 argumen",
        "Lebih dari 75% operand adalah array berukuran besar",
        "Prosedur bersarang (nested call) selalu mencapai kedalaman lebih dari 100 tingkat"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Tabel 15.3: Scalar Variable = 55% (rata-rata), Array/Structure = 25%, Integer Constant = 20%.\n• Tabel 15.4 & Tanenbaum: 98% prosedur melewatkan < 6 argumen dan 92% memakai < 6 variabel skalar lokal; kedalaman nesting berfluktuasi sempit.\n\n🎯 Jawaban Akhir:\nRata-rata 55% operand adalah variabel skalar (mayoritas lokal), dan >98% pemanggilan prosedur hanya melewatkan kurang dari 6 argumen."
    },
    {
      "id": "uas_aok_40",
      "topic": "Bab 13/15 · Overlapping Register Windows (3 Area)",
      "question": "Setiap jendela pada **Overlapping Register Windows** dibagi menjadi 3 area: *Parameter*, *Local*, dan *Temporary*. Bagaimana cara parameter dikirim dari Prosedur A ke Prosedur B?",
      "options": [
        "Area *Temporary* milik A secara fisik bertumpang tindih dengan area *Parameter* milik B sehingga tidak ada pemindahan data aktual",
        "Area *Local* milik A disalin seluruhnya ke *Local* milik B",
        "Semua parameter dikirim melalui memori utama dan cache L2",
        "Area *Global* dihapus setiap kali `Call` dijalankan"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada Overlapping Register Windows, register *Temporary* pada Level J secara fisik merupakan register *Parameter* pada Level J+1. Jadi argumen langsung terbaca oleh prosedur yang dipanggil tanpa menyalin data ke memori.\n\n🎯 Jawaban Akhir:\nArea *Temporary* milik A secara fisik bertumpang tindih dengan area *Parameter* milik B sehingga tidak ada pemindahan data aktual."
    },
    {
      "id": "uas_aok_41",
      "topic": "Bab 13/15 · Circular Buffer Register Windows (N - 1)",
      "question": "Sebuah file register berbentuk buffer sirkuler memiliki `N = 6` jendela (`w0..w5`). Jika A memanggil B, B memanggil C, C memanggil D, D memanggil E, dan kemudian E mencoba memanggil F, apa yang terjadi pada pointer `CWP` dan `SWP`?",
      "options": [
        "Tidak terjadi apa-apa karena 6 jendela menampung tepat 6 prosedur",
        "`CWP` akan sama dengan `SWP` sehingga memicu interrupt overflow dan jendela A (`A.In` dan `A.loc`) harus disimpan ke memori",
        "Seluruh isi register global R0–R7 dihapus otomatis",
        "Prosedur F langsung menimpa prosedur E"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBuffer sirkuler dengan `N` jendela hanya dapat menampung `N - 1` aktivasi prosedur (`6 - 1 = 5`: A, B, C, D, E). Saat E memanggil F, `CWP == SWP` sehingga terjadi interrupt overflow dan hanya dua bagian pertama jendela A (`A.In` dan `A.loc`) yang disimpan ke memori.\n\n🎯 Jawaban Akhir:\n`CWP` akan sama dengan `SWP` sehingga memicu interrupt overflow dan jendela A (`A.In` dan `A.loc`) harus disimpan ke memori."
    },
    {
      "id": "uas_aok_42",
      "topic": "Bab 13/15 · Large Register File vs Cache (Tabel 15.5)",
      "question": "Mengapa akses variabel skalar lokal pada **Large Register File** berbasis window lebih cepat dibandingkan **Cache** meskipun kecepatan sirkuit memorinya sama?",
      "options": [
        "Karena Large Register File memakai nomor register virtual & jendela lewat decoder sederhana, sedangkan Cache perlu membentuk alamat memori penuh, membaca blok/tag, dan membandingkan tag (overhead pengalamatan lebih besar)",
        "Karena Cache selalu menyimpan data di harddisk",
        "Karena Large Register File tidak menggunakan decoder sama sekali",
        "Karena Cache hanya bisa diakses satu kali per detik"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nSesuai Figure 15.3 & penjelasan Tabel 15.5: Register file cukup memakai nomor register + nomor window melalui decoder sederhana dan bisa mengakses banyak operand dalam 1 siklus; sedangkan Cache harus membentuk alamat memori penuh dan mencocokkan Tag.\n\n🎯 Jawaban Akhir:\nKarena Large Register File memakai nomor register virtual & jendela lewat decoder sederhana, sedangkan Cache perlu membentuk alamat memori penuh, membaca blok/tag, dan membandingkan tag (overhead pengalamatan lebih besar)."
    },
    {
      "id": "uas_aok_43",
      "topic": "Bab 13/15 · Graph Coloring untuk Optimasi Register",
      "question": "Pada teknik **Graph Coloring** oleh kompiler RISC dengan jumlah register fisik terbatas (misal 3 register `R1, R2, R3`), dua register simbolik `B` dan `D` aktif bersamaan pada potongan program yang sama. Bagaimana representasinya pada *register interference graph*?",
      "options": [
        "Simpul `B` dan `D` dihubungkan sebuah lengan (*edge*) dan wajib diberi warna (register fisik) yang berbeda",
        "Simpul `B` dan `D` digabung menjadi satu simpul yang sama",
        "Simpul `B` dan `D` wajib diberi warna yang sama",
        "Simpul `B` langsung dihapus dari program"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada *register interference graph*:\n• Simpul = register simbolik.\n• Lengan/sisi (*edge*) = dua register hidup bersamaan -> wajib berbeda warna (register fisik).\n• Jika simpul tidak bisa diwarnai dengan `n` warna yang tersedia, ia ditempatkan di memori via `load`/`store`.\n\n🎯 Jawaban Akhir:\nSimpul `B` dan `D` dihubungkan sebuah lengan (*edge*) dan wajib diberi warna (register fisik) yang berbeda."
    },
    {
      "id": "uas_aok_44",
      "topic": "Bab 13/15 · Alasan CISC vs Realita Kompiler",
      "question": "Salah satu motivasi historis arsitektur CISC adalah menyederhanakan kompiler dan mengecilkan ukuran program. Namun penelitian RISC (Hennessy, Patterson, Radin) menemukan kenyataan bahwa...",
      "options": [
        "Kompiler CISC tetap cenderung menggunakan instruksi-instruksi yang sederhana karena instruksi kompleks sulit dicocokkan dengan pola HLL, serta unit kontrol kompleks memperlambat instruksi sederhana",
        "Program CISC selalu berukuran 10x lebih kecil daripada RISC dalam segala bahasa",
        "Kompiler CISC tidak pernah menggunakan register CPU",
        "Penyimpanan kontrol mikroprogram pada CISC jauh lebih kecil daripada RISC"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPeneliti RISC membuktikan bahwa kompiler CISC jarang memakai instruksi kompleks karena sulit mencari kasus HLL yang persis cocok. Selain itu, CISC butuh opcode lebih panjang dan control memory besar yang justru memperlambat instruksi sederhana.\n\n🎯 Jawaban Akhir:\nKompiler CISC tetap cenderung menggunakan instruksi-instruksi yang sederhana karena instruksi kompleks sulit dicocokkan dengan pola HLL, serta unit kontrol kompleks memperlambat instruksi sederhana."
    },
    {
      "id": "uas_aok_45",
      "topic": "Bab 13/15 · Pipelining RISC: Delayed Branch & Delayed Load",
      "question": "Mengapa pertukaran instruksi pada **Delayed Branch** (memindahkan instruksi sebelum `JUMP` ke *delay slot* setelah `JUMP`) aman untuk `JUMP` tak bersyarat, tetapi **tidak boleh** langsung diterapkan pada percabangan bersyarat jika syarat cabang diubah oleh instruksi tersebut?",
      "options": [
        "Karena jika instruksi yang dipindah mengubah kondisi/flag yang diuji oleh cabang bersyarat, maka keputusan lompatan menjadi keliru; kompiler harus menyisipkan `NOOP`",
        "Karena percabangan bersyarat tidak memiliki Program Counter",
        "Karena `NOOP` hanya boleh dipakai pada arsitektur CISC",
        "Karena *Delayed Load* selalu menggantikan semua cabang bersyarat"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nDelayed Branch bekerja aman untuk unconditional jump, call, dan return. Untuk conditional branch, jika syarat yang diuji bergantung pada instruksi sebelumnya, instruksi itu tidak boleh dipindah ke delay slot—kompiler harus menyisipkan `NOOP`.\n\n🎯 Jawaban Akhir:\nKarena jika instruksi yang dipindah mengubah kondisi/flag yang diuji oleh cabang bersyarat, maka keputusan lompatan menjadi keliru; kompiler harus menyisipkan `NOOP`."
    },
    {
      "id": "uas_aok_46",
      "topic": "Bab 13/15 · Loop Unrolling pada RISC",
      "question": "Tujuan utama optimasi **Loop Unrolling** (menggandakan isi badan loop beberapa kali dalam satu iterasi) pada pipeline RISC adalah...",
      "options": [
        "Mengurangi jumlah iterasi & overhead instruksi percabangan loop, serta meningkatkan paralelisme instruksi (ILP)",
        "Menghapus seluruh penggunaan register pada CPU",
        "Membuat jumlah iterasi loop menjadi dua kali lebih banyak",
        "Menambah jumlah cache miss agar TLB bekerja lebih keras"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nLoop Unrolling mereplikasi body of loop sehingga jumlah iterasi dan instruksi branch berkurang drastis, mengurangi overhead loop, dan memberi lebih banyak instruksi independen untuk dieksekusi paralel di pipeline.\n\n🎯 Jawaban Akhir:\nMengurangi jumlah iterasi & overhead instruksi percabangan loop, serta meningkatkan paralelisme instruksi (ILP)."
    },
    {
      "id": "uas_aok_47",
      "topic": "Bab 13/15 · MIPS R4000 & Superpipelining",
      "question": "Prosesor RISC **MIPS R4000** menggunakan jalur data 64-bit dengan 32 register dan tiga format instruksi (`I-type`, `J-type`, `R-type`). Apa perbedaan utama antara format `R-type` dan `I-type` pada MIPS?",
      "options": [
        "`R-type` memiliki field `rd`, `Shift`, dan `Function` untuk operasi register-to-register, sedangkan `I-type` memiliki field `Immediate` 16-bit untuk konstanta/branch/displacement",
        "`R-type` hanya berisi 26-bit alamat jump target",
        "`I-type` memiliki 3 field register sumber tanpa immediate",
        "`R-type` berukuran 16 bit sedangkan `I-type` berukuran 64 bit"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nFigure 15.9 Format Instruksi MIPS (semua 32-bit):\n• `I-type` (Immediate): `Operation(6) | rs(5) | rt(5) | Immediate(16)`\n• `J-type` (Jump): `Operation(6) | Target(26)`\n• `R-type` (Register): `Operation(6) | rs(5) | rt(5) | rd(5) | Shift(5) | Function(6)`.\n\n🎯 Jawaban Akhir:\n`R-type` memiliki field `rd`, `Shift`, dan `Function` untuk operasi register-to-register, sedangkan `I-type` memiliki field `Immediate` 16-bit untuk konstanta/branch/displacement."
    },
    {
      "id": "uas_aok_48",
      "topic": "Bab 13/15 · Sintesis Mode Pengalamatan pada SPARC (Tabel 15.10)",
      "question": "Prosesor SPARC hanya memiliki sedikit mode pengalamatan perangkat keras, namun dapat menyintesis mode pengalamatan lain. Bagaimana SPARC menyintesis mode **Direct Addressing** (`EA = A`) dan **Register Indirect** (`EA = (R)`)?",
      "options": [
        "Direct: `R₀ + S2` (memanfaatkan register `R₀` yang selalu bernilai 0); Register Indirect: `R_S1 + 0`",
        "Direct: `S2`; Register Indirect: `R_S1 + S2`",
        "Direct: `PC + 1`; Register Indirect: `top of stack`",
        "SPARC tidak dapat menyintesis Direct maupun Register Indirect"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nTabel 15.10 Sintesis Mode Pengalamatan SPARC:\n• Immediate (`operand = A`): `S2`\n• Direct (`EA = A`): `R₀ + S2` (`R₀` selalu 0)\n• Register (`EA = R`): `R_S1, R_S2`\n• Register Indirect (`EA = (R)`): `R_S1 + 0`\n• Displacement (`EA = (R) + A`): `R_S1 + S2`.\n\n🎯 Jawaban Akhir:\nDirect: `R₀ + S2` (memanfaatkan register `R₀` yang selalu bernilai 0); Register Indirect: `R_S1 + 0`."
    },
    {
      "id": "uas_aok_49",
      "topic": "Bab 14 · Superscalar vs Superpipelining",
      "question": "Perbedaan mendasar antara prosesor **Superscalar** dan **Superpipelined** dalam meningkatkan *Instruction-Level Parallelism* (ILP) adalah...",
      "options": [
        "Superscalar mengeksekusi banyak instruksi independen secara bersamaan pada unit eksekusi paralel dalam 1 siklus clock, sedangkan Superpipelined memecah tahap pipeline menjadi sub-tahap lebih halus dengan frekuensi clock lebih tinggi",
        "Superscalar hanya menjalankan 1 instruksi per 10 siklus clock",
        "Superpipelined menggunakan banyak core CPU terpisah tanpa pipeline",
        "Superscalar tidak pernah mengalami data dependency"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Superscalar: menduplikasi unit eksekusi (ALU/FPU) agar dapat mengeksekusi beberapa instruksi sekaligus per siklus clock (IPC > 1).\n• Superpipelined (misal MIPS R4000 8-stage): membagi tahap pipeline menjadi sub-tahap lebih kecil sehingga clock bisa berjalan lebih cepat.\n\n🎯 Jawaban Akhir:\nSuperscalar mengeksekusi banyak instruksi independen secara bersamaan pada unit eksekusi paralel dalam 1 siklus clock, sedangkan Superpipelined memecah tahap pipeline menjadi sub-tahap lebih halus dengan frekuensi clock lebih tinggi."
    },
    {
      "id": "uas_aok_50",
      "topic": "Bab 14 · Superscalar Execution & Register Renaming",
      "question": "Dalam prosesor Superscalar modern (Out-of-Order Execution), teknik **Register Renaming** digunakan untuk mengatasi ketergantungan semu (*false data dependency*) berupa...",
      "options": [
        "Anti-dependency (WAR / Write-After-Read) dan Output dependency (WAW / Write-After-Write)",
        "True data dependency (RAW / Read-After-Write)",
        "Structural hazard pada bus memori eksternal",
        "Page Fault pada memori virtual"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nRegister Renaming mengalokasikan register fisik sementara yang berbeda untuk menghilangkan konflik nama register pada *Anti-dependency* (WAR) dan *Output dependency* (WAW), sehingga instruksi dapat dieksekusi paralel (out-of-order). Sementara RAW adalah *true dependency* yang tidak bisa dihilangkan oleh renaming.\n\n🎯 Jawaban Akhir:\nAnti-dependency (WAR / Write-After-Read) dan Output dependency (WAW / Write-After-Write)."
    }
  ]

};

export const MODULE_NAMES = {
  "uas_aok": "🎯 Prediksi UAS AOK (50 Soal — Semua Bab)",
  "prediksi_kuis_2": "🎯 SIMULASI & PREDIKSI KUIS 2 (Semua Bab)",
  "pengantar_struktur": "1. Konsep Dasar, Struktur & Fungsi Komputer",
  "evolusi_kinerja": "2. Evolusi Komputer, Hukum Moore & Amdahl",
  "logika_digital": "3. Gerbang Logika, Aljabar Boolean & Rangkaian Digital",
  "aritmatika_komputer": "4. Aritmatika Biner, Booth & Standar IEEE 754",
  "memori_internal": "5. SRAM vs DRAM, Hirarki Memori & Kode Hamming",
  "cache_memory": "6. Pemetaan Cache, Replacement Policy & Write Policy",
  "memori_eksternal_ilp": "7. Disk Magnetik, RAID 0-6 & Superscalar ILP",
  "sistem_io": "8. Sistem Input/Output (I/O), Interupsi & DMA",
  "dukungan_os": "9. Dukungan Sistem Operasi, Scheduling & Memori Virtual",
  "set_instruksi_isa": "10. Instruction Set Architecture: Format, Operasi & Endian",
  "addressing_modes": "11. Addressing Modes & Instruction Formats",
  "risc_cisc": "12. RISC vs CISC, Register Windows & Pipelining"
};

export const DIKTAT = [
  {
    "title": "Modul Ekstra: Formula Kunci & Rumus Ujian Kuis 2 Komprehensif",
    "points": [
      "Hukum Amdahl: Speedup S = 1 / [ (1 - f) + (f / s) ], di mana f adalah fraksi paralel dan s adalah faktor percepatan. Menunjukkan batas teoretis percepatan sistem serial.",
      "IEEE 754 Presisi Tunggal 32-Bit: Terdiri dari 1 bit Sign, 8 bit Biased Exponent (Bias = 127, rentang nilai tersimpan 1 s.d. 254), dan 23 bit Mantissa (leading 1 implisit dinormalisasi). Nilai = (-1)^S × 1.M × 2^(E - 127).",
      "Algoritma Booth: Aturan transisi (Q0, Q-1): (1, 0) -> A = A - M, lalu ASR; (0, 1) -> A = A + M, lalu ASR; (0, 0) & (1, 1) -> hanya ASR. Bit tanda pada register A selalu diduplikasi saat Arithmetic Shift Right (ASR).",
      "Pemetaan Cache Set-Associative: Alamat 32-bit = [Tag | Set Index | Word Offset]. Word Offset = log2(ukuran blok dalam byte). Jumlah Set = (Kapasitas Cache / Ukuran Blok) / Way. Tag = 32 - (Set + Word).",
      "Koreksi Kode Hamming SEC-DED: 2^k >= M + k + 1, dengan M bit data dan k bit paritas pada posisi pangkat dua (1, 2, 4, 8, ...). Sindrom paritas menunjukkan posisi bit biner yang mengalami kerusakan.",
      "Effective Access Time (EAT) Virtual Memory: EAT = h × (t_TLB + t_RAM) + (1 - h) × (t_TLB + 2 × t_RAM). Menghitung dampak TLB hit ratio terhadap penurunan overhead penjelajahan Page Table.",
      "Endianness Memory Ordering: Big-Endian menyimpan Most Significant Byte (MSB) pada alamat terendah; Little-Endian menyimpan Least Significant Byte (LSB) pada alamat terendah. ARM mendukung Bi-Endian dinamis via bit E.",
      "Mekanisme I/O: Programmed I/O (polling CPU terus menerus), Interrupt-Driven I/O (Daisy Chain hardware poll / arbitrase bus), DMA (Direct Memory Access melakukan Cycle-Stealing meminjam 1 siklus bus tanpa interupsi per-word).",
      "Struktur Fisik Memori: SRAM (6 transistor bistable flip-flop, tanpa refresh, sangat cepat, untuk Cache) vs DRAM (1 transistor 1 kapasitor bocor, butuh refresh periodik, murah dan rapat, untuk Main Memory RAM).",
      "RAID Data Protection: RAID 0 (Striping tanpa toleransi), RAID 1 (Mirroring), RAID 5 (Distributed Single Parity, toleransi 1 disk gagal), RAID 6 (Dual Distributed Parity Reed-Solomon P+Q, toleransi 2 disk gagal bersamaan)."
    ]
  },

  {
    "title": "Modul 1: Konsep Dasar, Struktur & Fungsi Komputer",
    "points": [
      "Arsitektur Komputer adalah atribut sistem yang terlihat oleh pemrogram (programmer-visible) dan berdampak langsung pada eksekusi logis program (contoh: Instruction Set, representasi tipe data, format instruksi, addressing modes).",
      "Organisasi Komputer adalah unit-unit operasional perangkat keras dan interkoneksi fisiknya yang merealisasikan spesifikasi arsitektur tersebut (contoh: sinyal kontrol hardware, antarmuka periferal, teknologi sirkuit memori).",
      "Empat Fungsi Dasar Komputer: Data Processing (pengolahan data di ALU), Data Storage (penyimpanan sementara di RAM dan permanen di disk), Data Movement (perpindahan data I/O dan jaringan), serta Control (pengendalian oleh CU).",
      "Struktur Utama Komputer: CPU (Central Processing Unit), Main Memory, I/O Subsystem, dan System Bus. Struktur internal CPU terdiri atas Control Unit (CU), Arithmetic and Logic Unit (ALU), Registers, dan Internal CPU Interconnection."
    ]
  },
  {
    "title": "Modul 2: Evolusi Komputer, Hukum Moore & Hukum Amdahl",
    "points": [
      "Mesin IAS (John von Neumann, 1946) meletakkan konsep Stored-Program di mana data dan instruksi disimpan bersama dalam memori. Format Word 40-bit memuat dua instruksi 20-bit (masing-masing 8-bit Opcode dan 12-bit Alamat).",
      "Register Kunci Mesin IAS: MAR (Memory Address Register), MBR (Memory Buffer Register), IR (Instruction Register - memuat 8-bit opcode), IBR (Instruction Buffer Register - menampung right instruction), PC (Program Counter), serta AC dan MQ untuk perhitungan ALU.",
      "Hukum Moore (Gordon Moore, 1965): Jumlah transistor per chip silikon berlipat ganda kira-kira setiap 18-24 bulan, menurunkan biaya komputasi, meningkatkan kerapatan, memperpendek jalur listrik, dan mendorong evolusi dari IC ke LSI, VLSI, ULSI, hingga Multicore modern.",
      "Hukum Amdahl: Mengukur batas percepatan Speedup sistem paralel: Speedup = 1 / [(1 - f) + (f / N)]. Ketika N -> ∞, percepatan maksimal mutlak dibatasi oleh bagian sekuensial: Limit Speedup = 1 / (1 - f).",
      "Keluarga Prosesor ARM Cortex: Cortex-A (Application - smartphone, tablet, >1GHz, dilengkapi MMU untuk full OS), Cortex-R (Real-Time - kontroler deterministik otomotif/ABS/storage, MPU), dan Cortex-M (Microcontroller - IoT hemat daya ekstrim)."
    ]
  },
  {
    "title": "Modul 3: Gerbang Logika, Aljabar Boolean & Rangkaian Digital",
    "points": [
      "Gerbang Universal: NAND dan NOR dapat merealisasikan seluruh fungsi logika dasar (NOT, AND, OR, XOR) tanpa membutuhkan gerbang logika lain sama sekali.",
      "Hukum De Morgan: ~(A · B) = ~A + ~B (NOT AND = OR antar inversi) dan ~(A + B) = ~A · ~B (NOT OR = AND antar inversi).",
      "Karnaugh Map (K-Map): Penyederhanaan grafis fungsi Boolean. Sel-sel K-Map diatur menggunakan Gray Code (00, 01, 11, 10) di mana hanya tepat 1 bit yang berubah di antara dua sel bertetangga. Ukuran grouping harus pangkat dua (1, 2, 4, 8, 16).",
      "Rangkaian Kombinasional: Multiplexer (MUX 2^n-to-1 memilih 1 input dari n pemilih), Decoder (n-to-2^n mengaktifkan 1 jalur output biner), Half Adder (Sum = A ⊕ B, Carry = A · B), dan Full Adder.",
      "Rangkaian Sekuensial: Mengandung memori (feedback). Flip-flop bersifat edge-triggered (aktif pada transisi clock). JK Flip-Flop mengatasi invalid state SR latch dengan menghasilkan kondisi TOGGLE saat J = 1 dan K = 1."
    ]
  },
  {
    "title": "Modul 4: Aritmatika Biner, Algoritma Booth & Standar IEEE 754",
    "points": [
      "Representasi Two's Complement 8-bit memiliki rentang [-128 s.d. +127]. Nilai negatif diperoleh dengan cara One's Complement (inversi semua bit) lalu ditambah 1.",
      "Aturan Deteksi Overflow: Overflow HANYA TERJADI jika dua bilangan bertanda sama dijumlahkan dan menghasilkan nilai bertanda sebaliknya (Positif + Positif = Negatif, atau Negatif + Negatif = Positif). Terdeteksi hardware lewat Carry_in(MSB) ⊕ Carry_out(MSB).",
      "Algoritma Perkalian Booth: Memeriksa pasangan bit [Q0, Q-1]. Jika 10 -> A = A - M; jika 01 -> A = A + M; jika 00 atau 11 -> No-op. Diakhiri dengan Arithmetic Shift Right (ASR) yang mempertahankan bit tanda MSB.",
      "Standar IEEE 754 Single Precision 32-bit: Terdiri dari 1 bit tanda, 8 bit eksponen (Bias = 127), dan 23 bit fraksi (dengan implicit leading 1). Special values: Infinity (e = 255, f = 0), NaN (e = 255, f ≠ 0), dan Denormalized (e = 0, f ≠ 0)."
    ]
  },
  {
    "title": "Modul 5: SRAM vs DRAM, Hirarki Memori & Kode Hamming",
    "points": [
      "SRAM (Static RAM): Dibangun dari sirkuit flip-flop gerbang logika (~6 transistor/bit), sangat cepat, tidak perlu penyegaran (refresh), harga mahal -> dipakai untuk Cache L1/L2/L3.",
      "DRAM (Dynamic RAM): Dibangun dari kapasitor mikro dan 1 transistor/bit, muatan listrik bocor sehingga wajib di-refresh berkala, sangat padat dan murah -> dipakai untuk RAM utama (SDRAM, DDR2, DDR3, DDR4).",
      "Prinsip Locality of Reference: Temporal Locality (data yang sama diakses berulang kali dalam waktu dekat) dan Spatial Locality (data di alamat sekitar memori yang baru diakses kemungkinan besar akan segera dibaca, seperti perulangan elemen array).",
      "Tipe ROM: Mask ROM (pabrikasi permanen), PROM (write-once via fuse), EPROM (hapus sinar UV), EEPROM (hapus elektrik byte-level), dan Flash Memory (hapus elektrik block-level dengan 1 floating-gate transistor/bit untuk SSD).",
      "Kode Hamming SEC-DED: Bit paritas diletakkan pada posisi indeks bilangan pangkat dua (posisi 1, 2, 4, 8, 16). Nilai desimal dari sindrom kesalahan (syndrome word) langsung menunjukkan lokasi nomor bit yang rusak untuk dibalikkan."
    ]
  },
  {
    "title": "Modul 6: Pemetaan Cache, Replacement Policy & Write Policy",
    "points": [
      "Direct Mapping: Blok memori j dipetakan ke baris cache i = j mod m. Format alamat: [ Tag | Line Index | Word Offset ]. Sangat cepat dan murah, namun rentan terjadi 'Thrashing' jika dua blok sering berebut line yang sama.",
      "K-Way Set-Associative Mapping: Membagi cache menjadi v set, di mana tiap set menampung k baris cache (i = j mod v). Format alamat: [ Tag | Set Index | Word Offset ]. Solusi terbaik industri untuk menekan thrashing.",
      "Replacement Algorithm: LRU (Least Recently Used - mengganti blok yang paling lama tidak diakses), FIFO (First In First Out), LFU (Least Frequently Used), dan Random.",
      "Write Policy: Write-Through (tulis ke cache dan RAM secara bersamaan, konsisten tetapi lambat) vs Write-Back (tulis ke cache saja, tandai dengan Dirty Bit = 1, baru dituliskan ke RAM saat blok digusur)."
    ]
  },
  {
    "title": "Modul 7: Disk Magnetik, RAID 0-6 & Superscalar ILP",
    "points": [
      "Waktu Akses Hard Disk: T_akses = T_seek + T_rotational_latency + T_transfer. Seek Time (waktu mekanik aktuator menggerakkan head ke silinder/track tujuan) adalah komponen paling lambat (3-10 ms).",
      "Arsitektur RAID: RAID 0 (striping, throughput tinggi, 0 fault tolerance), RAID 1 (mirroring 100%, kapasitas 50%), RAID 5 (block striping dengan distributed parity round-robin, toleran 1 disk rusak), RAID 6 (dual distributed parity P+Q, toleran 2 disk rusak sekaligus).",
      "Instruction-Level Parallelism (ILP) & Hazards: RAW (Read-After-Write / True Data Dependency - ketergantungan sejati), WAW (Write-After-Write / Output Dependency), dan WAR (Write-After-Read / Antidependency).",
      "Superscalar Execution: Menggunakan multiple execution units (IPC > 1). Ketergantungan semu WAR dan WAW dieliminasi total menggunakan teknik Register Renaming (memetakan register arsitektural ke register fisik hardware).",
      "Reorder Buffer (ROB): Mengelola eksekusi instruksi secara Out-of-Order (di Reservation Station) namun memastikan instruksi di-commit/retire secara In-Order ke register tujuan demi menjaga konsistensi state program.",
      "Studi Kasus: Intel Pentium 4 (20-stage NetBurst hyper-pipeline, Execution Trace Cache pengganti L1 Instruction Cache untuk menyimpan decoded micro-ops) vs ARM Cortex-A8 (Dual in-order 13-stage integer pipeline, 10-stage NEON SIMD unit)."
    ]
  },
{
    "title": "Modul 8: Sistem Input/Output (I/O), Interupsi & Direct Memory Access (DMA)",
    "points": [
      "Mengapa Butuh Modul I/O: Perangkat periferal tidak dihubungkan langsung ke bus CPU karena perbedaan laju transfer (kecepatan periferal jauh lebih lambat), variasi metode operasi antar periferal, serta perbedaan format dan panjang word.",
      "5 Fungsi Esensial Modul I/O: Control & Timing (sinkronisasi transfer bus), Processor Communication (command decoding, pertukaran data, pelaporan status Busy/Ready/Error, address recognition), Device Communication, Data Buffering (menyeimbangkan disparitas kecepatan bus dan periferal), serta Deteksi Kesalahan (bit paritas, status offline/paper jam).",
      "3 Teknik Operasi I/O: (1) Programmed I/O: CPU menunggu dalam loop polling/busy-waiting; terdiri dari Memory-Mapped I/O (ruang alamat tunggal untuk memori dan I/O, instruksi LOAD/STORE standar) vs Isolated I/O (ruang alamat terpisah, instruksi khusus IN/OUT). (2) Interrupt-Driven I/O: CPU melepaskan kendali ke proses lain, modul I/O mengirim interupsi saat data siap (diidentifikasi via Software Poll, Daisy Chain hardware poll, atau Bus Arbitration). (3) Direct Memory Access (DMA): CPU hanya terlibat di awal dan akhir transfer blok data; DMA melakukan Cycle-Stealing (meminjam 1 siklus bus) untuk memindahkan word langsung ke/dari RAM.",
      "Klasifikasi Perangkat Eksternal: Human Readable (monitor, keyboard, mouse, printer), Machine Readable (sensor, transduser, aktuator), dan Communication (modem, Network Interface Card/NIC)."
    ]
  },
  {
    "title": "Modul 9: Dukungan Sistem Operasi, Penjadwalan & Memori Virtual",
    "points": [
      "Peranan OS sebagai Resource Manager: Mengelola CPU, memori, I/O, dan file. Tiga lapisan antarmuka sistem: ISA (Instruction Set Architecture - batas hardware/software bahasa mesin), ABI (Application Binary Interface - portabilitas biner dan system call), dan API (Application Programming Interface - pustaka fungsi tingkat tinggi).",
      "Evolusi Sistem Operasi: Early Systems (waktu setup lama, jadwal manual) -> Resident Monitor (batch processing dasar, butuh proteksi memori, timer, privileged instructions, interupsi) -> Multiprogramming (memuat banyak job di RAM; saat Job A menunggu I/O, CPU mengeksekusi Job B, utilitas CPU naik dari ~3% ke >40%) -> Time-Sharing (pembagian quantum time-slice interaktif multi-user via terminal).",
      "Model 5-State Proses & PCB: State terdiri atas New, Ready, Running, Waiting/Blocked, dan Halted/Exit. Setiap proses dikelola lewat Process Control Block (PCB) yang memuat Process ID, State, Priority, Program Counter (PC), Memory Pointers, Context Data register, dan I/O Status.",
      "3 Tingkatan Penjadwalan: Long-Term Scheduling (menentukan job yang dimasukkan ke pool proses/mengontrol derajat multiprogramming), Medium-Term Scheduling (fungsi Swapping antara RAM dan disk), dan Short-Term Scheduling / Dispatcher (memutuskan proses Ready yang dialokasikan ke CPU dalam frekuensi milidetik).",
      "Memori Virtual & Paging: Alamat logis dibagi menjadi [Page Number | Offset] dan diterjemahkan via Page Table ke [Frame Number | Offset] di memori fisik. Demand Paging hanya memuat halaman saat dibutuhkan; jika halaman belum ada di RAM, terjadi Page Fault (interupsi untuk membaca disk). Thrashing (Labrakan) terjadi jika prosesor menghabiskan hampir seluruh waktunya bertukar halaman ke disk daripada menjalankan instruksi.",
      "Translation Lookaside Buffer (TLB): Cache asosiatif hardware berkecepatan tinggi di MMU untuk menyimpan entri tabel halaman terbaru, mencegah overhead 2x akses memori di setiap instruksi virtual. Manajemen Memori ARM mendukung 16 Domain dengan Access Permission (AP/APX) dan translasi 2-tingkat (Section 1MB, Supersection 16MB, Large Page 64KB, Small Page 4KB)."
    ]
  },
  {
    "title": "Modul 10: Instruction Set Architecture (ISA): Format Alamat, Operasi & Endian",
    "points": [
      "Elemen Instruksi Mesin: Operation Code (Opcode - jenis operasi biner), Source Operand Reference (input), Result Operand Reference (output), dan Next Instruction Reference (alamat instruksi berikutnya, biasanya implisit via PC).",
      "Format Jumlah Alamat Instruksi: (1) 3-Alamat (OP Y, A, B): Program paling sedikit jumlah instruksinya tetapi format instruksi panjang. (2) 2-Alamat (OP Y, B): Hasil menimpa salah satu operan (Y = Y op B), standar prosesor kontemporer. (3) 1-Alamat (OP B): Menggunakan Akumulator implisit (AC = AC op B). (4) 0-Alamat (OP, misal ADD): Operan implisit di puncak Stack (TOS) via operasi PUSH dan POP.",
      "Tipe Data & Representasi Operand: Numbers (Integer Two's Complement, Floating Point IEEE 754, Packed Decimal BCD 4-bit per digit), Characters (ASCII/IRA 7-bit + paritas, EBCDIC 8-bit mainframe), Logical Data (operasi bitwise AND untuk masking, OR untuk set bit, XOR untuk toggle, shift logis vs shift aritmatika bertanda).",
      "Konsep Endianness: Big-Endian (Most Significant Byte / MSB disimpan di alamat memori paling rendah) vs Little-Endian (Least Significant Byte / LSB disimpan di alamat memori paling rendah, seperti arsitektur Intel x86). Arsitektur ARM bersifat Bi-Endian yang dapat diubah secara dinamis melalui status E-bit dengan instruksi SETEND.",
      "Ekstensi SIMD & Aritmatika Saturasi: Intel MMX memperkenalkan tipe data packed (packed byte, packed word, packed doubleword) dalam register 64/128-bit untuk memproses banyak piksel secara paralel. Aritmatika Saturasi mengunci nilai pada batas maksimum (FFh) atau minimum (00h) saat terjadi overflow/underflow untuk mencegah artefak warna terbalik (wraparound).",
      "Karakteristik Unik ISA ARM: Predikasi Eksekusi Kondisional (hampir semua instruksi memuat 4-bit condition field: EQ, NE, CS, MI, VS, HI, GE, LT, dll., menghilangkan branch penalty pendek), serta instruksi Branch with Link (BL) yang menyimpan return address langsung di Link Register (R14 / LR) tanpa overhead akses stack memori."
    ]
  },
  {
    "title": "Modul 11: Addressing Modes & Instruction Formats (Bab 11)",
    "points": [
      "7 Mode Pengalamatan Dasar: Immediate (Operand = A, cepat tanpa akses memori, ukuran dibatasi field), Direct (EA = A, 1 akses memori), Indirect (EA = (A), 2+ akses memori, ruang alamat 2^n), Register (EA = R, 0 akses memori, jumlah register terbatas), Register Indirect (EA = (R), 1 akses memori, ruang 2^n), Displacement (EA = A + (R)), dan Stack (EA = top of stack, implied addressing LIFO).",
      "3 Variasi Displacement Addressing: Relative Addressing (R = PC, EA = A + (PC)), Base-Register Addressing (untuk relokasi segmen program di memori multiprogramming), dan Indexed Addressing (EA = A + R untuk iterasi array; kombinasi Postindex EA = (A) + (R) vs Preindex EA = (A + (R))).",
      "Pengalamatan Arsitektur Nyata: Pentium x86 (12 mode pengalamatan dengan segment selector & descriptor menuju linear address) dan PowerPC (load/store: Indirect EA = (BR) + D dan Indirect Indexed EA = (BR) + (IR)).",
      "Instruction Format: Panjang instruksi kelipatan 8-bit / word. Alokasi bit mempertimbangkan trade-off: jumlah mode pengalamatan & operand, jumlah set register, register vs memori, dan jangkauan alamat (contoh PDP-8, PDP-10, PDP-11, VAX, Pentium, PowerPC)."
    ]
  },
  {
    "title": "Modul 12: RISC vs CISC, Register Windows & Pipelining (Bab 15 / 13)",
    "points": [
      "Perbandingan RISC vs CISC: RISC memiliki set instruksi sederhana, panjang tetap (umumnya 4 byte), mode pengalamatan sedikit (<5), hanya LOAD/STORE yang mengakses memori (register-to-register), dan kontrol hardwired. CISC memiliki banyak instruksi kompleks, panjang variabel, dan memakai control memory mikroprogram.",
      "Hasil Studi HLL (Tabel 15.2–15.4): Operasi ASSIGN paling dominan secara dinamis (38–45%), CALL & LOOP paling berat di referensi memori, 55% operand adalah variabel skalar (>80% lokal), dan >98% prosedur memakai <6 argumen.",
      "Overlapping Register Windows & Circular Buffer: Area Temporary pemanggil bertumpang tindih fisik dengan Parameter yang dipanggil untuk pelewatan argumen tanpa salin memori. Buffer sirkuler N jendela menampung maksimal N - 1 aktivasi prosedur sebelum overflow (CWP == SWP). Variabel global ditangani via compiler atau set register global.",
      "Optimasi Register & Pipelining RISC: Graph Coloring memetakan register simbolik ke fisik (interferensi = aktif bersamaan; spill ke memori via load/store). Delayed Branch mengisi delay slot setelah JUMP dengan instruksi independen (gantikan NOOP). Contoh prosesor: MIPS R4000 (I/J/R-type, superpipeline) dan SPARC (8 window, CWP/WIM). Modern: RISC & CISC saling mengadopsi fitur."
    ]
  }
];
