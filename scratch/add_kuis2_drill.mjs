import fs from "fs";

const kuis2BankSoal = `
  "prediksi_kuis_2": [
    {
      "id": "kuis2_1",
      "topic": "Bab 2: Kinerja & Hukum Amdahl (Amdahl's Law)",
      "question": "Sebuah program komputer memiliki 60% porsi kode yang dapat dieksekusi secara paralel menggunakan coprocessor grafis (GPU). Jika GPU tersebut mampu mempercepat porsi paralel tersebut sebesar 4 kali lipat, berapakah perkiraan percepatan keseluruhan (overall speedup) dari sistem tersebut berdasarkan Hukum Amdahl?",
      "code": "// Formula Amdahl's Law:\\n// Speedup S = 1 / [ (1 - f) + (f / s) ]\\n// Dimana:\\n// f = fraksi komputasi paralel = 0.60\\n// s = faktor percepatan pada fraksi f = 4.0",
      "dataPills": ["f = 0.60", "s = 4.0x", "(1-f) = 0.40"],
      "options": [
        "1.82 kali lipat",
        "2.40 kali lipat",
        "3.20 kali lipat",
        "4.00 kali lipat"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Hukum Amdahl):\\nPercepatan keseluruhan sistem dibatasi oleh bagian program yang tidak dapat ditingkatkan (bagian serial).\\n\\n📊 Langkah Perhitungan:\\n1. Hitung fraksi serial: (1 - f) = 1 - 0.60 = 0.40\\n2. Hitung waktu eksekusi paralel yang baru: f / s = 0.60 / 4 = 0.15\\n3. Jumlahkan waktu total baru: 0.40 + 0.15 = 0.55\\n4. Hitung Speedup total S = 1 / 0.55 = 100 / 55 ≈ 1.818x (dibulatkan menjadi 1.82x).\\n\\n🎯 Jawaban Akhir:\\n1.82 kali lipat (Opsi A)."
    },
    {
      "id": "kuis2_2",
      "topic": "Bab 9: Standar Floating Point IEEE 754 32-Bit",
      "question": "Nilai desimal pecahan bertanda -13.625 jika dikonversikan ke dalam format bilangan titik mengambang (Floating Point) presisi tunggal IEEE 754 32-bit akan menghasilkan representasi heksadesimal senilai:",
      "code": "// Format IEEE 754 Single Precision 32-Bit:\\n// [1 bit Sign] [8 bit Biased Exponent (Bias 127)] [23 bit Mantissa/Fraction]",
      "options": [
        "0xC15A0000",
        "0x415A0000",
        "0xC1DA0000",
        "0x42360000"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Konversi IEEE 754 Single Precision):\\n1. Tanda (Sign): Nilai negatif, maka Sign bit S = 1.\\n2. Biner Desimal:\\n   • 13 = 1101₂\\n   • 0.625 = 0.5 + 0.125 = 2⁻¹ + 2⁻³ = 0.101₂\\n   • Nilai biner = -1101.101₂\\n3. Normalisasi Ilmiah:\\n   -1101.101₂ = -1.101101₂ × 2³ (Eksponen aktual e = 3).\\n4. Biased Exponent (8 bit, bias 127):\\n   E = e + 127 = 3 + 127 = 130 = 10000010₂.\\n5. Mantissa (23 bit, leading 1 dibuang):\\n   10110100000000000000000₂.\\n6. Gabungkan 32-bit biner:\\n   1 10000010 10110100000000000000000\\n   Kelompokkan per 4-bit:\\n   1100 0001 0101 1010 0000 0000 0000 0000₂ = 0xC15A0000.\\n\\n🎯 Jawaban Akhir:\\n0xC15A0000 (Opsi A)."
    },
    {
      "id": "kuis2_3",
      "topic": "Bab 9: Algoritma Perkalian Booth (Two's Complement)",
      "question": "Pada Algoritma Perkalian Booth untuk bilangan bertanda, operasi apakah yang harus dilakukan oleh prosesor ketika memeriksa dua bit kontrol terakhir (Q₀, Q₋₁) dan menemukan kombinasinya bernilai (1, 0)?",
      "code": "// Booth's Transition Table:\\n// (Q0, Q-1) = (0, 0) -> No Op\\n// (Q0, Q-1) = (0, 1) -> ??\\n// (Q0, Q-1) = (1, 0) -> ??\\n// (Q0, Q-1) = (1, 1) -> No Op",
      "options": [
        "Lakukan pengurangan A ← A - M, kemudian lakukan Arithmetic Shift Right (ASR) pada register gabungan [A, Q, Q₋₁]",
        "Lakukan penambahan A ← A + M, kemudian lakukan Logical Shift Left (LSL) pada register",
        "Hanya lakukan Arithmetic Shift Right tanpa operasi aritmatika pada akumulator A",
        "Putar register Q ke kiri dan setel carry flag menjadi 1"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Aturan Transisi Algoritma Booth):\\n• (Q₀, Q₋₁) = (1, 0): Menandakan awal dari rangkaian deretan bit 1. Operasi: Kurangkan Multiplicand dari Akumulator (A ← A - M), lalu lakukan pergeseran aritmatika ke kanan (Arithmetic Shift Right / ASR) 1 bit pada [A, Q, Q₋₁].\\n• (Q₀, Q₋₁) = (0, 1): Menandakan akhir dari rangkaian deretan bit 1. Operasi: Tambahkan Multiplicand ke Akumulator (A ← A + M), lalu ASR.\\n• (Q₀, Q₋₁) = (0, 0) atau (1, 1): Tidak ada operasi penjumlahan/pengurangan, hanya lakukan pergeseran ASR.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_4",
      "topic": "Bab 4: Pemetaan Cache Set-Associative Mapping",
      "question": "Sebuah sistem komputer menggunakan arsitektur alamat memori fisik 32-bit. Kapasitas memori cache adalah 64 KB dengan ukuran blok (line size) sebesar 16 Byte. Jika cache tersebut dikonfigurasikan dengan pemetaan 4-Way Set-Associative, bagaimanakah pembagian bit alamat untuk [Tag | Set / Index | Word / Offset]?",
      "code": "// Cache Specs:\\n// Physical Address = 32 bit\\n// Cache Size = 64 KB = 2^16 Byte\\n// Block Size = 16 Byte = 2^4 Byte\\n// Associativity = 4-way",
      "dataPills": ["32-bit Addr", "64 KB Cache", "16B Block", "4-Way"],
      "options": [
        "Tag = 18 bit, Set = 10 bit, Word = 4 bit",
        "Tag = 16 bit, Set = 12 bit, Word = 4 bit",
        "Tag = 20 bit, Set = 8 bit, Word = 4 bit",
        "Tag = 14 bit, Set = 14 bit, Word = 4 bit"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perhitungan Bit Set-Associative Cache):\\n1. Bit Word / Offset:\\n   Ukuran blok = 16 Byte = 2⁴ Byte → butuh 4 bit Word Offset.\\n2. Hitung Total Lines (Slot) di Cache:\\n   Total Lines = 64 KB / 16 Byte = 65,536 / 16 = 4,096 lines.\\n3. Hitung Jumlah Set (karena 4-way set associative):\\n   Jumlah Set = Total Lines / 4 = 4,096 / 4 = 1,024 set = 2¹⁰ set → butuh 10 bit Set Index.\\n4. Hitung Bit Tag:\\n   Panjang alamat total = 32 bit.\\n   Tag = 32 - (Set + Word) = 32 - (10 + 4) = 32 - 14 = 18 bit.\\n\\n🎯 Jawaban Akhir:\\nTag = 18 bit, Set = 10 bit, Word = 4 bit (Opsi A)."
    },
    {
      "id": "kuis2_5",
      "topic": "Bab 5: Kode Hamming Error-Correcting (SEC-DED)",
      "question": "Sebuah word data memori memiliki panjang 8 bit (M = 8). Berapakah jumlah bit paritas minimum (k) yang wajib ditambahkan agar sistem mampu menerapkan koreksi kesalahan bit tunggal (Single Error Correction / SEC) berdasarkan rumus Hamming?",
      "code": "// Rumus Koreksi Hamming:\\n// 2^k >= M + k + 1\\n// M = 8 bit data",
      "options": [
        "4 bit paritas",
        "3 bit paritas",
        "5 bit paritas",
        "8 bit paritas"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Pertidaksamaan Hamming):\\nRumus: 2^k ≥ M + k + 1, dengan M = 8 bit data.\\n• Uji k = 3: 2³ = 8 ≥ 8 + 3 + 1 = 12 (Salah, 8 < 12).\\n• Uji k = 4: 2⁴ = 16 ≥ 8 + 4 + 1 = 13 (Benar, 16 ≥ 13!).\\nJadi dibutuhkan minimal 4 bit paritas (k = 4) yang diletakkan pada posisi bit pangkat dua (posisi 1, 2, 4, dan 8). Panjang total codeword menjadi 12 bit.\\n\\n🎯 Jawaban Akhir:\\n4 bit paritas (Opsi A)."
    },
    {
      "id": "kuis2_6",
      "topic": "Bab 8: Memori Virtual & Effective Access Time (EAT)",
      "question": "Sebuah prosesor mengakses memori virtual dengan bantuan Translation Lookaside Buffer (TLB). Waktu pencarian TLB adalah 10 ns dan waktu akses ke memori fisik (RAM) adalah 100 ns. Jika tingkat keberhasilan TLB (Hit Ratio) adalah 90% (0.90), berapakah Waktu Akses Efektif (Effective Access Time / EAT) sistem?",
      "code": "// Parameter:\\n// Hit Ratio (h) = 0.90\\n// TLB Search Time = 10 ns\\n// RAM Access Time = 100 ns\\n// EAT = h * (t_TLB + t_RAM) + (1 - h) * (t_TLB + 2 * t_RAM)",
      "dataPills": ["Hit = 90%", "t_TLB = 10ns", "t_RAM = 100ns"],
      "options": [
        "120 ns",
        "110 ns",
        "135 ns",
        "190 ns"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perhitungan EAT Memori Virtual):\\n1. Kondisi TLB Hit (probabilitas 0.90):\\n   Waktu = t_TLB + t_RAM = 10 ns + 100 ns = 110 ns.\\n2. Kondisi TLB Miss (probabilitas 0.10):\\n   CPU harus mencari di TLB (10 ns) → gagal → membaca Page Table di RAM (100 ns) → mengakses alamat data fisik di RAM (100 ns).\\n   Total waktu Miss = 10 + 100 + 100 = 210 ns.\\n3. Hitung Rata-rata EAT:\\n   EAT = (0.90 × 110 ns) + (0.10 × 210 ns)\\n   EAT = 99 ns + 21 ns = 120 ns.\\n\\n🎯 Jawaban Akhir:\\n120 ns (Opsi A)."
    },
    {
      "id": "kuis2_7",
      "topic": "Bab 10: Arsitektur Endianness (Little vs Big Endian)",
      "question": "Sebuah nilai integer 32-bit heksadesimal 0x5A8B2C4F disimpan pada alamat memori mulai dari 0x1000 hingga 0x1003. Pada sistem yang menggunakan arsitektur Little-Endian (seperti x86), apakah isi nilai byte pada alamat memori 0x1000?",
      "code": "// Word: 0x 5A 8B 2C 4F\\n// Byte: MSB = 5A, Mid1 = 8B, Mid2 = 2C, LSB = 4F\\n// Memory Address: 0x1000, 0x1001, 0x1002, 0x1003",
      "options": [
        "0x4F",
        "0x5A",
        "0x8B",
        "0x2C"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Little-Endian vs Big-Endian):\\n• Nilai data: MSB = 0x5A, LSB = 0x4F.\\n• Prinsip Little-Endian (Little End first): Byte paling tidak berbobot (Least Significant Byte / LSB) disimpan di alamat memori terendah.\\n  - Alamat 0x1000: 0x4F (LSB)\\n  - Alamat 0x1001: 0x2C\\n  - Alamat 0x1002: 0x8B\\n  - Alamat 0x1003: 0x5A (MSB)\\n• Pada Big-Endian (Big End first), alamat 0x1000 justru akan menyimpan MSB (0x5A).\\n\\n🎯 Jawaban Akhir:\\n0x4F (Opsi A)."
    },
    {
      "id": "kuis2_8",
      "topic": "Bab 13/14: Pipeline Hazards & Data Forwarding",
      "question": "Diberikan dua baris instruksi bahasa assembly berikut:\\nI1: ADD R1, R2, R3   // R1 <- R2 + R3\\nI2: SUB R4, R1, R5   // R4 <- R1 - R5\\nJenis ketergantungan data (Data Hazard) apakah yang terjadi antara instruksi I1 dan I2, dan bagaimanakah cara prosesor menanganinya tanpa menyisipkan stall (bubble)?",
      "code": "// Pipeline Dependency:\\n// I1 produces result in R1 at Write-Back (WB) stage\\n// I2 requires R1 at Execute (EX) stage",
      "options": [
        "Read-After-Write (RAW) / True Data Dependency; ditangani menggunakan teknik Operand Forwarding (Bypassing)",
        "Write-After-Read (WAR) / Anti-dependency; ditangani dengan mematikan clock prosesor",
        "Write-After-Write (WAW) / Output dependency; ditangani dengan branch prediction",
        "Structural Hazard; ditangani dengan mengganti RAM utama"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Pipeline Data Hazard):\\n• RAW (Read-After-Write): Terjadi saat I2 mencoba membaca register (R1) sebelum I1 selesai menuliskan hasil kalkulasinya ke register tersebut. Ini adalah ketergantungan sejati (true dependency).\\n• Solusi Tanpa Stall (Forwarding/Bypassing): Hasil kalkulasi I1 yang baru keluar dari ALU pada akhir tahap Execute (EX) langsung diumpankan (forward) melalui bus internal ke input ALU untuk I2 pada siklus berikutnya, tanpa harus menunggu I1 melewati tahap Write-Back (WB).\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_9",
      "topic": "Bab 5: Struktur Fisik SRAM vs DRAM",
      "question": "Mengapa memori Static RAM (SRAM) memiliki kecepatan akses yang jauh lebih tinggi dibanding Dynamic RAM (DRAM), namun tidak digunakan sebagai memori utama komputer?",
      "code": "// SRAM Cell: 6 Transistors (Flip-flop bistable latch, no leakage)\\n// DRAM Cell: 1 Transistor + 1 Capacitor (Charges leak, requires periodic refresh)",
      "options": [
        "Karena sel SRAM menggunakan rangkaian bistable 6-transistor tanpa kapasitor sehingga tidak butuh penyegaran (refresh), namun ukurannya besar dan biayanya sangat mahal",
        "Karena SRAM hanya bisa menyimpan angka 0 sedangkan DRAM menyimpan angka 1",
        "Karena SRAM memerlukan pendingin nitrogen cair agar tidak meleleh",
        "Karena DRAM dibuat dari serat kaca sedangkan SRAM dibuat dari tembaga"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Perbandingan Fundamental SRAM vs DRAM):\\n• SRAM (Static RAM): Dibuat dari konfigurasi gerbang logika flip-flop 6 transistor (6T). Data stabil selama ada daya listrik, tidak ada muatan yang bocor, dan tidak membutuhkan siklus penyegaran (refresh cycle). Sangat cepat (1-5 ns), tapi makan tempat di die silikon dan harganya mahal → ideal untuk Cache L1/L2/L3.\\n• DRAM (Dynamic RAM): Tiap bit hanya terdiri dari 1 transistor dan 1 kapasitor kecil (1T-1C). Muatan kapasitor bocor dalam hitungan milidetik sehingga wajib di-refresh berkala. Lebih lambat, tapi sangat rapat dan murah per gigabyte → ideal untuk Main Memory (RAM).\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_10",
      "topic": "Bab 7: Direct Memory Access (DMA) & Cycle-Stealing",
      "question": "Pada arsitektur sistem I/O, bagaimanakah kontroler Direct Memory Access (DMA) mentransfer blok data berkecepatan tinggi ke memori utama tanpa membebani CPU secara berlebihan?",
      "code": "// DMA Operation:\\n// CPU inisialisasi parameter transfer -> DMA ambil alih bus -> Cycle-Stealing -> DMA kirim interupsi penutup",
      "options": [
        "DMA meminjam satu siklus bus CPU (Cycle-Stealing) untuk memindahkan tiap word data langsung ke RAM, dan hanya mengirim satu sinyal interupsi saat seluruh blok data selesai ditransfer",
        "DMA memaksa CPU berhenti beroperasi permanen hingga komputer dimatikan",
        "DMA mengeksekusi instruksi perulangan IN dan OUT pada register akumulator CPU",
        "DMA mengubah data hard disk menjadi sinyal suara"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Prinsip Kerja DMA & Cycle Stealing):\\n1. CPU mendelegasikan tugas: CPU hanya menulis alamat asal, alamat tujuan, dan jumlah byte ke register DMA, lalu CPU bebas mengerjakan proses komputasi lain.\\n2. Cycle Stealing: Setiap kali modul DMA siap memindahkan satu word data, DMA mengambil alih bus sistem selama tepat satu siklus bus clock dari CPU.\\n3. Interupsi Tunggal: Setelah seluruh blok (misal 4 KB data disk) selesai disalin ke RAM, kontroler DMA membangkitkan tepat 1 interupsi penutup ke CPU untuk memberi tahu bahwa transfer telah tuntas.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_11",
      "topic": "Bab 6: Arsitektur RAID (RAID 5 vs RAID 6)",
      "question": "Sebuah server basis data membutuhkan kapasitas penyimpanan yang besar dengan toleransi kerusakan perangkat keras. Apakah keunggulan utama arsitektur RAID 6 dibandingkan dengan RAID 5 saat terjadi kegagalan disk?",
      "code": "// RAID Comparison:\\n// RAID 5: Distributed single parity -> Toleransi max 1 disk failure\\n// RAID 6: Distributed dual parity (P + Q) -> Toleransi max 2 disk failures",
      "options": [
        "RAID 6 menggunakan skema dual-parity terdistribusi sehingga tetap dapat beroperasi normal dan memulihkan data meskipun terjadi kerusakan hingga 2 hard disk secara bersamaan",
        "RAID 6 tidak memerlukan hard disk tambahan untuk menyimpan bit paritas",
        "RAID 6 melipatgandakan kecepatan putaran motor piringan hard disk",
        "RAID 6 menghapus seluruh file virus secara otomatis"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (RAID 5 vs RAID 6):\\n• RAID 5: Menggunakan paritas tunggal terdistribusi (XOR). Membutuhkan minimal 3 disk. Hanya mampu menoleransi kehilangan tepat 1 disk. Jika disk kedua rusak sebelum proses rebuild selesai, seluruh data hilang.\\n• RAID 6: Menggunakan dua blok paritas independen terdistribusi (misalnya skema XOR dan Reed-Solomon P+Q). Membutuhkan minimal 4 disk. Sanggup bertahan dari kegagalan 2 disk secara bersamaan, memberikan keandalan jauh lebih tinggi pada array disk berkapasitas masif.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_12",
      "topic": "Digital Logic: Karnaugh Map & Gerbang Universal",
      "question": "Mengapa dalam perancangan sirkuit digital modern gerbang NAND dan NOR disebut sebagai 'Gerbang Universal' (Universal Gates)?",
      "code": "// Universal Logic Gates:\\n// AND, OR, dan NOT dapat direalisasikan seluruhnya hanya dengan kombinasi gerbang NAND (atau NOR)",
      "options": [
        "Karena sembarang fungsi logika Boolean (termasuk AND, OR, dan NOT) dapat diimplementasikan sepenuhnya hanya menggunakan kombinasi jenis gerbang tersebut saja",
        "Karena gerbang tersebut dapat beroperasi di seluruh dunia tanpa tegangan listrik",
        "Karena gerbang tersebut hanya memiliki 1 input dan tidak memiliki output",
        "Karena gerbang tersebut dibuat oleh konsorsium PBB"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Gerbang Universal):\\n• Definisi Universal: Sekumpulan gerbang logika dikatakan fungsional komplit / universal bila dapat merepresentasikan ketiga operasi logika dasar: konjungsi (AND), disjungsi (OR), dan negasi (NOT).\\n• Pembuktian NAND:\\n  1. NOT A = A NAND A\\n  2. A AND B = (A NAND B) NAND (A NAND B)\\n  3. A OR B = (A NAND A) NAND (B NAND B)  [Hukum De Morgan]\\nHal ini sangat menyederhanakan proses fabrikasi sirkuit terpadu (IC) karena pabrik hanya perlu mencetak satu jenis sirkuit dasar secara berulang.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_13",
      "topic": "Bab 1: Komputer IAS & Register Eksekusi Instruksi",
      "question": "Pada arsitektur komputer IAS (Von Neumann klasik), sebuah word memori 40-bit dapat memuat dua instruksi 20-bit (Instruksi Kiri dan Instruksi Kanan). Register internal manakah yang berfungsi menampung sementara instruksi sebelah kanan saat instruksi sebelah kiri sedang dieksekusi?",
      "code": "// IAS Memory Word (40 bits):\\n// [ 8b Opcode | 12b Address ] (Left)  |  [ 8b Opcode | 12b Address ] (Right)\\n// Execution: Left -> IR/MAR, Right -> IBR",
      "options": [
        "Instruction Buffer Register (IBR)",
        "Memory Buffer Register (MBR)",
        "Accumulator (AC)",
        "Multiplier Quotient (MQ)"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Register Komputer IAS):\\n• IBR (Instruction Buffer Register): Menampung instruksi sebelah kanan (right-hand instruction) dari word memori 40-bit agar saat eksekusi instruksi kiri selesai, prosesor tidak perlu melakukan siklus baca memori (memory fetch) kedua.\\n• MBR: Berisi word yang baru dibaca dari atau akan ditulis ke memori.\\n• MAR: Menentukan alamat memori yang akan dibaca/ditulis.\\n• IR: Memuat 8-bit kode operasi (opcode) instruksi yang sedang dieksekusi.\\n• AC & MQ: Menampung operan dan hasil operasi ALU sementara.\\n\\n🎯 Jawaban Akhir:\\nInstruction Buffer Register (IBR) (Opsi A)."
    },
    {
      "id": "kuis2_14",
      "topic": "Bab 8: Fenomena Thrashing pada Memori Virtual",
      "question": "Pada sistem operasi yang menerapkan sistem Paging Memori Virtual, kondisi apakah yang menyebabkan timbulnya fenomena 'Thrashing' (Labrakan) dan apa dampak langsungnya terhadap performa komputer?",
      "code": "// Thrashing Cause & Effect:\\n// Total Working Sets > Physical RAM Size -> Continuous Page Faults -> CPU spends all time Swapping -> CPU Utilization drops to ~0%",
      "options": [
        "Jumlah ukuran gabungan working set seluruh proses melebihi kapasitas RAM fisik sehingga sistem terjebak dalam siklus pertukaran halaman (swapping) terus-menerus dan utilisasi CPU merosot tajam",
        "Hard disk komputer kehabisan ruang penyimpanan akibat virus trojan",
        "Kabel bus data terputus sehingga monitor tidak dapat menampilkan gambar",
        "Cache L1 terlalu cepat sehingga memori utama mengalami panas berlebih"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Fenomena Thrashing):\\n• Penyebab: Saat derajat multiprogramming terlalu tinggi atau memori fisik terlalu terbatas, alokasi frame halaman untuk tiap proses lebih kecil dari himpunan halaman yang aktif digunakan (Working Set). Akibatnya, setiap kali suatu halaman dieksekusi, halaman lain yang segera dibutuhkan terpaksa dibuang ke disk.\\n• Dampak: Page fault terjadi berulang-ulang tanpa henti. Antrean I/O disk menjadi penuh sesak, prosesor menghabiskan hampir 100% waktunya hanya untuk menunggu operasi I/O swapping halaman disk alih-alih mengeksekusi instruksi program, dan utilisasi komputasi CPU runtuh mendekati nol.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    },
    {
      "id": "kuis2_15",
      "topic": "Bab 10: Fitur ISA ARM (Eksekusi Kondisional & Link Register)",
      "question": "Arsitektur ARM memiliki keistimewaan desain di mana hampir setiap instruksinya memuat kode kondisi 4-bit, serta menyediakan instruksi Branch with Link (BL). Mengapa mekanisme panggilan prosedur via instruksi 'BL' pada ARM dinilai jauh lebih cepat daripada mekanisme 'CALL' pada arsitektur x86?",
      "code": "// Procedure Call Comparison:\\n// x86 CALL : PUSH return address to Stack in RAM (slow memory write)\\n// ARM BL   : Copies (PC + 4) directly to Link Register R14 (fast register write)",
      "options": [
        "Karena instruksi BL otomatis menyimpan alamat kembali (return address) langsung ke register internal (Link Register / R14) tanpa perlu melakukan operasi push yang lambat ke memori stack di RAM",
        "Karena instruksi BL menghapus seluruh instruksi berikutnya dari sistem operasi",
        "Karena arsitektur ARM tidak memerlukan sinyal clock untuk memanggil fungsi",
        "Karena ARM mengeksekusi fungsi di dalam chip kartu grafis eksternal"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Keunggulan Branch with Link ARM):\\n• Pada arsitektur CISC seperti x86, instruksi CALL harus melakukan operasi PUSH alamat kembali ke dalam struktur Stack di RAM utama (yang memerlukan siklus tulis memori dan manipulasi Stack Pointer ESP).\\n• Pada RISC ARM, instruksi BL otomatis menyalin alamat instruksi berikutnya (PC + 4) secara instan ke dalam register fisik prosesor yaitu Link Register (R14 / LR). Karena register internal berada di dalam inti CPU, latensi operasinya hanya 1 siklus clock tanpa overhead akses memori RAM.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    }
  ],
`;

const kuis2ModuleName = `  "prediksi_kuis_2": "🎯 SIMULASI & PREDIKSI KUIS 2 (Semua Bab)",`;

const kuis2Diktat = `  {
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
`;

let aok = fs.readFileSync("data/matkul/aok.js", "utf8");

// 1. Insert kuis2BankSoal right after "export const BANK_SOAL = {"
aok = aok.replace(
  /export const BANK_SOAL = \{/,
  `export const BANK_SOAL = {\n${kuis2BankSoal}`
);

// 2. Insert kuis2ModuleName right after "export const MODULE_NAMES = {"
aok = aok.replace(
  /export const MODULE_NAMES = \{/,
  `export const MODULE_NAMES = {\n${kuis2ModuleName}`
);

// 3. Insert kuis2Diktat right after "export const DIKTAT = ["
aok = aok.replace(
  /export const DIKTAT = \[/,
  `export const DIKTAT = [\n${kuis2Diktat}`
);

fs.writeFileSync("data/matkul/aok.js", aok, "utf8");
console.log("Successfully injected Kuis 2 drill into data/matkul/aok.js!");
