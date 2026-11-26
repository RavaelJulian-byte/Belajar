import fs from "fs";

// 25 additional questions for AOK (kuis2_16 through kuis2_40)
export const aokExtraQuestions = [
  {
    id: "kuis2_16",
    topic: "Bab 2: Perhitungan Waktu Eksekusi CPU & MIPS",
    question: "Sebuah prosesor berjalan pada frekuensi clock 2.0 GHz (2 × 10⁹ Hz). Suatu program uji memerlukan 10⁷ instruksi untuk diselesaikan dengan rata-rata Cycles Per Instruction (CPI) sebesar 2.5. Berapakah waktu eksekusi CPU (CPU Execution Time) dan nilai rating MIPS dari prosesor tersebut?",
    code: "// Rumus CPU Time: T = (Instruction Count * CPI) / Clock Rate\n// Rumus MIPS: MIPS = Clock Rate / (CPI * 10^6)",
    dataPills: ["f = 2.0 GHz", "I = 10^7 inst", "CPI = 2.5"],
    options: [
      "Waktu = 12.5 ms, MIPS = 800",
      "Waktu = 25.0 ms, MIPS = 500",
      "Waktu = 5.0 ms, MIPS = 1000",
      "Waktu = 1.25 ms, MIPS = 400"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Metrik Performa CPU):\n1. Hitung Waktu Eksekusi CPU (T):\n   Total siklus clock = I × CPI = 10⁷ × 2.5 = 25 × 10⁶ siklus.\n   T = Total Siklus / Frekuensi = (25 × 10⁶) / (2 × 10⁹) = 12.5 × 10⁻³ detik = 12.5 milidetik (ms).\n2. Hitung Nilai MIPS (Million Instructions Per Second):\n   MIPS = f / (CPI × 10⁶) = (2 × 10⁹) / (2.5 × 10⁶) = 2000 / 2.5 = 800 MIPS.\n\n🎯 Jawaban Akhir:\nWaktu = 12.5 ms, MIPS = 800 (Opsi A)."
  },
  {
    id: "kuis2_17",
    topic: "Bab 2: Periode Clock Cycle Time vs Clock Rate",
    question: "Sebuah pabrikan prosesor meningkatkan frekuensi clock prosesor dari 2.5 GHz menjadi 4.0 GHz. Berapakah penurunan durasi satu siklus clock (Clock Cycle Time / τ) yang diperoleh?",
    code: "// Periode clock: tau = 1 / f\n// tau_1 = 1 / (2.5 * 10^9) = 0.40 ns\n// tau_2 = 1 / (4.0 * 10^9) = 0.25 ns",
    options: [
      "Berkurang sebesar 0.15 ns (turun 37.5%)",
      "Berkurang sebesar 0.25 ns (turun 50.0%)",
      "Berkurang sebesar 0.05 ns (turun 12.5%)",
      "Berkurang sebesar 0.30 ns (turun 60.0%)"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Durasi Siklus Clock):\n• Pada f₁ = 2.5 GHz: τ₁ = 1 / (2.5 × 10⁹) detik = 0.40 nanodetik (ns).\n• Pada f₂ = 4.0 GHz: τ₂ = 1 / (4.0 × 10⁹) detik = 0.25 nanodetik (ns).\n• Penurunan durasi siklus = τ₁ - τ₂ = 0.40 ns - 0.25 ns = 0.15 ns.\n• Persentase penurunan = (0.15 / 0.40) × 100% = 37.5%.\n\n🎯 Jawaban Akhir:\nBerkurang sebesar 0.15 ns (turun 37.5%) (Opsi A)."
  },
  {
    id: "kuis2_18",
    topic: "Bab 9: Pengurangan Biner Komplemen Dua (Two's Complement)",
    question: "Dalam representasi bertanda Two's Complement 8-bit, bagaimanakah proses kalkulasi 45 - 60 dilakukan oleh sirkuit Adder/Subtractor pada ALU?",
    code: "// Desimal: 45 - 60 = -15\n// 45  = 00101101_2\n// 60  = 00111100_2\n// -60 = Two's Complement(60) = Invert + 1 = 11000011 + 1 = 11000100_2",
    options: [
      "Menjumlahkan 00101101₂ dengan 11000100₂, menghasilkan 11110001₂ (-15)",
      "Mengurangkan bit per bit secara langsung tanpa mengubah tanda operan kedua",
      "Membalik semua bit 45 dan menambahkannya dengan 60",
      "Menghasilkan nilai biner 00001111₂ dengan bit tanda 0"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Pengurangan Komplemen Dua):\n• Rumus hardware: A - B = A + (~B + 1).\n• Biner 45 = 00101101₂.\n• Biner 60 = 00111100₂. Invert bit-bitnya: 11000011₂. Tambah 1: 11000100₂ (ini adalah -60).\n• Lakukan penjumlahan:\n    00101101 (45)\n  + 11000100 (-60)\n  -----------\n    11110001 (-15)\n• Verifikasi: ~11110001 + 1 = 00001110 + 1 = 00001111₂ (15), sehingga nilainya benar -15.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_19",
    topic: "Bab 9: Aturan Deteksi Integer Overflow Hardware",
    question: "Kapan kondisi Integer Overflow dipastikan terjadi pada operasi penjumlahan dua bilangan bertanda komplemen dua, dan bagaimanakah kondisi sirkuit logika gerbang XOR pada ALU mendeteksinya?",
    code: "// Overflow Detection Logic:\n// V = C_in XOR C_out pada bit tanda (MSB)\n// Terjadi HANYA JIKA dua bilangan dengan tanda SAMA menghasilkan tanda yang BERBEDA",
    options: [
      "Overflow terjadi jika dua bilangan positif menghasilkan hasil negatif, atau dua bilangan negatif menghasilkan hasil positif; dideteksi dari C_in XOR C_out pada bit MSB",
      "Overflow terjadi setiap kali ada bit carry keluar dari bit paling kanan (LSB)",
      "Overflow terjadi jika hasil penjumlahan bernilai nol",
      "Overflow terjadi hanya saat mengalikan dua bilangan ganjil"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Deteksi Overflow Hardware):\n1. Aturan Tanda: Menjumlahkan positif + negatif tidak akan pernah memicu overflow. Overflow hanya terjadi jika Positif + Positif = Negatif, atau Negatif + Negatif = Positif (karena kapasitas bit tidak cukup menampung magnitudo).\n2. Implementasi Gerbang Logika: Flag Overflow (V) dibangkitkan dari gerbang XOR antara carry-in yang masuk ke bit tanda (MSB) dan carry-out yang keluar dari bit tanda (V = C_in ⊕ C_out). Jika C_in ≠ C_out, maka V = 1.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_20",
    topic: "Bab 9: Algoritma Pembagian Pemulihan (Restoring Division)",
    question: "Pada Algoritma Pembagian Pemulihan (Restoring Division) perangkat keras untuk integer biner, apakah yang dilakukan prosesor jika setelah operasi pengurangan A ← A - M diperoleh nilai akumulator A bernilai negatif (bit tanda A = 1)?",
    code: "// Restoring Division Step:\n// 1. Shift Left [A, Q]\n// 2. A = A - M\n// 3. If A < 0 -> Set Q0 = 0, RESTORE: A = A + M\n//    If A >= 0 -> Set Q0 = 1",
    options: [
      "Setel bit hasil bagi Q₀ = 0 dan pulihkan nilai akumulator dengan menambahkan kembali M (A ← A + M)",
      "Setel bit hasil bagi Q₀ = 1 dan abaikan nilai akumulator A",
      "Hentikan prosesor dan bangkitkan ArithmeticException",
      "Geser akumulator ke kanan sebanyak 2 bit tanpa memulihkan nilai"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Restoring Division):\n• Dinamakan 'Restoring' karena nilai A dipulihkan kembali jika tebakan pembagian salah (hasil negatif).\n• Jika A - M menghasilkan nilai negatif (bit tanda A bernilai 1), ini berarti M tidak muat pada A. Maka bit kuosien paling rendah disetel Q₀ = 0, lalu nilai A segera dikembalikan ke nilai sebelumnya dengan menambahkan Multiplicand kembali: A ← A + M.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_21",
    topic: "Bab 9: Nilai Khusus Format IEEE 754 (Infinity, NaN, Denormalized)",
    question: "Pada format floating-point standar IEEE 754 32-bit, kombinasi nilai apakah yang merepresentasikan nilai 'Not a Number' (NaN)?",
    code: "// IEEE 754 Special Bit Patterns:\n// E = 00000000, M = 0 -> Angka Nol (+0 / -0)\n// E = 00000000, M != 0 -> Bilangan Denormalized\n// E = 11111111, M = 0 -> Tak Hingga (+/- Infinity)\n// E = 11111111, M != 0 -> NaN (Not a Number)",
    options: [
      "Seluruh bit Eksponen bernilai 1 (E = 255) dan Mantissa/Fraction tidak sama dengan nol (M ≠ 0)",
      "Seluruh bit Eksponen bernilai 0 dan Mantissa bernilai 0",
      "Seluruh bit Eksponen bernilai 1 dan Mantissa bernilai tepat 0",
      "Bit tanda bernilai 1 dan seluruh bit lainnya bernilai 0"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Pola Khusus IEEE 754):\n• Zero: E = 0, M = 0.\n• Denormalized (Subnormal): E = 0, M ≠ 0 (bilangan sangat kecil mendekati nol dengan leading 0 implisit).\n• Infinity (±∞): E = 255 (semua bit 1), M = 0.\n• NaN (Not a Number, hasil dari 0/0 atau √-1): E = 255 (semua bit 1), M ≠ 0.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_22",
    topic: "Bab 5: Sindrom Koreksi Kode Hamming (Hamming SEC)",
    question: "Sebuah codeword Hamming 7-bit (4 bit data + 3 bit paritas di posisi 1, 2, 4) diterima oleh memori komputer. Setelah dihitung kembali, sindrom paritas menghasilkan nilai biner C = C₄C₂C₁ = 110₂ (desimal 6). Apakah arti dari nilai sindrom ini?",
    code: "// Hamming Syndrome Evaluation:\n// C = 000 -> Tidak ada error\n// C != 000 -> Terjadi error bit tunggal tepat pada posisi indeks C!",
    options: [
      "Terjadi kerusakan (bit-flip) tepat pada bit posisi ke-6 dari codeword, sehingga bit ke-6 harus dibalik (invert)",
      "Terdapat 6 buah bit yang rusak secara bersamaan",
      "Seluruh data rusak permanen dan sistem harus reboot",
      "Paritas genap tidak berlaku untuk kelipatan 3"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Evaluasi Sindrom Hamming):\n• Nilai sindrom C = C₄C₂C₁ bertindak sebagai penunjuk alamat bit yang mengalami galat (error locator).\n• Jika C = 0, tidak ada error.\n• Jika C ≠ 0, nilai biner desimalnya langsung menunjukkan posisi nomor bit yang terbalik. Karena C = 110₂ = 6, maka hardware secara otomatis membalik bit pada posisi ke-6 (0 menjadi 1 atau 1 menjadi 0) untuk mengoreksi data.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_23",
    topic: "Bab 4: Algoritma Penggantian Cache (LRU vs FIFO)",
    question: "Sebuah cache memiliki 3 slot baris kosong. Diberikan urutan referensi blok memori: 1, 2, 3, 2, 4, 1. Menggunakan algoritma Least Recently Used (LRU), blok manakah yang akan digusur (evicted) saat blok 4 dipanggil?",
    code: "// Slot Capacity = 3\n// Ref sequence: 1 -> [1], 2 -> [1, 2], 3 -> [1, 2, 3]\n// Ref 2 (HIT!) -> [1, 3, 2] (2 menjadi most recently used, 1 adalah least recently used)\n// Ref 4 (MISS! Cache Full) -> Siapa yang digusur?",
    options: [
      "Blok 1",
      "Blok 2",
      "Blok 3",
      "Blok 4"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Tracing LRU Cache):\n1. Akses 1: [1]\n2. Akses 2: [1, 2]\n3. Akses 3: [1, 2, 3] (Slot penuh)\n4. Akses 2: HIT! Karena 2 baru saja disentuh, urutan waktu pemakaian dari terlama ke terbaru adalah: 1 (paling lama tidak dipakai), 3, 2 (baru saja dipakai).\n5. Akses 4: MISS! Algoritma LRU menggusur blok yang paling lama tidak disentuh, yaitu Blok 1. Isi slot menjadi [4, 3, 2].\n\n🎯 Jawaban Akhir:\nBlok 1 (Opsi A)."
  },
  {
    id: "kuis2_24",
    topic: "Bab 4: Kebijakan Penulisan Cache (Write-Through vs Write-Back)",
    question: "Apakah perbedaan mekanisme kerja dan efisiensi bandwidth bus antara kebijakan Write-Through dengan Write-Back pada memori cache?",
    code: "// Write-Through: CPU -> Cache AND Main Memory synchronously\n// Write-Back   : CPU -> Cache only; writes to Main Memory ONLY when block is evicted (uses Dirty Bit)",
    options: [
      "Write-Through selalu menulis ke cache dan RAM utama secara bersamaan (konsisten tapi boros bus); Write-Back hanya menulis ke cache dan menandai 'Dirty Bit', penulisan ke RAM ditunda hingga blok digusur",
      "Write-Back tidak pernah menyimpan data di RAM",
      "Write-Through menghapus data dari cache setiap kali instruksi store dijalankan",
      "Keduanya memiliki kecepatan dan penggunaan bus yang persis sama"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Write-Through vs Write-Back):\n• Write-Through: Setiap operasi penulisan langsung disalurkan ke cache dan RAM secara simultan. Keuntungan: memori utama selalu up-to-date (konsistensi terjamin). Kerugian: menciptakan kemacetan (bottleneck) pada bus memori karena operasi tulis RAM sangat lambat.\n• Write-Back: Operasi penulisan hanya memodifikasi blok di cache dan mengaktifkan bit penanda kotor (Dirty/Modified Bit = 1). Penulisan ke RAM utama hanya dilakukan saat blok tersebut digusur (evicted) oleh blok baru. Keuntungan: menghemat bandwidth bus secara dramatis.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_25",
    topic: "Bab 4: Average Memory Access Time (AMAT)",
    question: "Sebuah sistem komputer memiliki L1 Cache dengan waktu akses 2 ns dan tingkat keberhasilan (Hit Ratio) sebesar 95% (0.95). Jika waktu penalti saat terjadi cache miss untuk mengambil data dari RAM adalah 50 ns, berapakah Average Memory Access Time (AMAT) sistem tersebut?",
    code: "// Rumus AMAT: T_avg = Hit Time + (Miss Rate * Miss Penalty)\n// Hit Time = 2 ns\n// Miss Rate = 1 - 0.95 = 0.05\n// Miss Penalty = 50 ns",
    options: [
      "4.5 ns",
      "2.5 ns",
      "5.2 ns",
      "12.0 ns"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Perhitungan AMAT):\n• Rumus standar AMAT = T_hit + (Miss Rate × Miss Penalty)\n• Miss Rate = 1 - Hit Ratio = 1 - 0.95 = 0.05 (5%).\n• AMAT = 2 ns + (0.05 × 50 ns)\n• AMAT = 2 ns + 2.5 ns = 4.5 ns.\nTerlihat bahwa dengan Hit Ratio 95%, rata-rata akses memori terpangkas drastis dari 50 ns menjadi hanya 4.5 ns!\n\n🎯 Jawaban Akhir:\n4.5 ns (Opsi A)."
  },
  {
    id: "kuis2_26",
    topic: "Bab 4: Hirarki Multi-Level Cache (L1, L2, L3)",
    question: "Mengapa pada arsitektur prosesor multicore kontemporer, L1 Cache umumnya dipisahkan menjadi Instruction Cache (I-Cache) dan Data Cache (D-Cache), sedangkan L3 Cache dirancang menyatu (Unified)?",
    code: "// Split L1 Cache: I-Cache (Fetch Unit) | D-Cache (Load/Store Unit)\n// Unified L3 Cache: Shared across all Cores for data sharing & coherence",
    options: [
      "L1 dipisah agar unit Fetch instruksi dan unit Load/Store data dapat mengakses memori pada siklus yang sama tanpa benturan (mencegah Structural Hazard di pipeline); sedangkan L3 disatukan agar fleksibel berbagi data antar core",
      "Karena instruksi prosesor berukuran 8 byte sedangkan data berukuran 1 bit",
      "Karena I-Cache hanya dibuat dari tembaga sedangkan D-Cache dibuat dari emas",
      "Agar prosesor tidak dapat mengeksekusi instruksi perulangan"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Split L1 vs Unified L3):\n• Pemisahan L1 (Split Harvard Architecture): Tahap Instruction Fetch (IF) dan Memory Access (MEM) terjadi bersamaan di pipeline prosesor. Jika cache L1 menyatu, akan terjadi perebutan port akses memori (Structural Hazard). Dengan memisahkannya menjadi I-Cache dan D-Cache mandiri, kedua operasi dapat berjalan paralel tanpa stall.\n• L3 Cache Bersama (Unified): Terletak di luar inti dan dibagi bersama seluruh core untuk memfasilitasi pertukaran data antar thread, mengoptimalkan utilisasi kapasitas, dan mempermudah protokol koherensi cache (MESI).\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_27",
    topic: "Bab 6: Komponen Waktu Akses Disk Magnetik (Hard Disk)",
    question: "Waktu total yang dibutuhkan hard disk magnetik untuk membaca sebuah sektor data terdiri dari beberapa komponen mekanis. Komponen manakah yang didefinisikan sebagai waktu yang dibutuhkan lengan mekanis (actuator arm) untuk menggerakkan read/write head ke silinder/track target?",
    code: "// Total Disk Access Time = Seek Time + Rotational Latency + Transfer Time\n// Seek Time: Waktu head bergerak ke track\n// Rotational Latency: Waktu sektor berputar ke bawah head",
    options: [
      "Seek Time",
      "Rotational Latency",
      "Transfer Time",
      "Queuing Delay"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Komponen Latensi Hard Disk):\n1. Seek Time: Waktu mekanis menggerakkan lengan head ke track/silinder target (komponen paling lambat, skala milidetik).\n2. Rotational Latency: Waktu tunggu piringan (platter) berputar hingga sektor yang diinginkan berada tepat di bawah head (rata-rata setengah putaran: 1 / (2 × RPM)).\n3. Transfer Time: Waktu mentransfer bit data dari media magnetik ke buffer disk.\n\n🎯 Jawaban Akhir:\nSeek Time (Opsi A)."
  },
  {
    id: "kuis2_28",
    topic: "Bab 6: Efisiensi Kapasitas Penyimpanan RAID (RAID 0, 1, 5)",
    question: "Sebuah server dipasangi 4 buah hard disk dengan kapasitas masing-masing 2 TB (total kapasitas fisik 8 TB). Berapakah kapasitas penyimpanan bersih yang dapat digunakan (usable storage capacity) jika array disk tersebut dikonfigurasikan sebagai RAID 5?",
    code: "// RAID 5 Usable Capacity Formula:\n// Usable = (N - 1) * Disk Size\n// N = 4 hard disk, Size = 2 TB",
    options: [
      "6 TB (efisiensi 75%)",
      "8 TB (efisiensi 100%)",
      "4 TB (efisiensi 50%)",
      "2 TB (efisiensi 25%)"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Kapasitas Array RAID):\n• RAID 0 (Striping): Usable = N × Size = 4 × 2 TB = 8 TB (100% efisiensi, tanpa toleransi kesalahan).\n• RAID 1 (Mirroring murni): Usable = 2 TB (25% efisiensi).\n• RAID 5 (Distributed Parity): Paritas setara dengan 1 kapasitas disk disebar di seluruh drive. Rumus: (N - 1) × Size = (4 - 1) × 2 TB = 3 × 2 TB = 6 TB (efisiensi 75%). Mampu bertahan jika salah satu dari ke-4 disk rusak.\n\n🎯 Jawaban Akhir:\n6 TB (efisiensi 75%) (Opsi A)."
  },
  {
    id: "kuis2_29",
    topic: "Bab 13/14: Pipeline Structural Hazards & Harvard Architecture",
    question: "Apakah yang dimaksud dengan 'Structural Hazard' pada pipeline prosesor dan bagaimanakah arsitektur memori Harvard menghilangkannya?",
    code: "// Structural Hazard: Hardware resource conflict at the same clock cycle\n// Cycle 4: Instruction 4 in Fetch (needs Memory) AND Instruction 1 in Memory Access (needs Memory)",
    options: [
      "Konflik perangkat keras di mana dua instruksi pada stage berbeda memerlukan komponen hardware fisik yang sama pada siklus clock yang sama; diatasi dengan memisahkan bus memori instruksi dan data (arsitektur Harvard)",
      "Kondisi ketika kabel motherboard patah akibat getaran kipas",
      "Kondisi ketika instruksi melompat ke alamat yang belum dikompilasi",
      "Kondisi ketika tegangan listrik prosesor drop"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Structural Hazard & Arsitektur Harvard):\n• Terjadi saat hardware tidak dapat mendukung seluruh kombinasi eksekusi instruksi secara bersamaan dalam satu siklus clock. Contoh paling klasik: Stage IF (Instruction Fetch) dan Stage MEM (Data Memory Access) sama-sama memerlukan akses ke memori.\n• Pada arsitektur Von Neumann (bus tunggal), salah satu instruksi harus di-stall (menganggur 1 siklus).\n• Solusi Arsitektur Harvard / Split L1 Cache: Memisahkan memori instruksi dan data secara fisik sehingga pembacaan instruksi dan pembacaan/penulisan data dapat berlangsung bersamaan tanpa stall.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_30",
    topic: "Bab 13/14: Branch Penalty & Prediksi Percabangan (Branch Prediction)",
    question: "Pada pipeline standar 5-tahap (IF, ID, EX, MEM, WB), hasil evaluasi instruksi percabangan bersyarat (conditional branch) baru diketahui pada akhir tahap EX (tahap ke-3). Jika prosesor salah memprediksi arah cabang (Branch Misprediction), berapa siklus clock yang terbuang sia-sia (Branch Penalty)?",
    code: "// Pipeline Stages: [1. IF] -> [2. ID] -> [3. EX] -> [4. MEM] -> [5. WB]\n// Branch outcome resolved at Stage 3 (EX).\n// Instructions fetched during Cycle 2 and 3 must be FLUSHED!",
    options: [
      "2 siklus clock",
      "5 siklus clock",
      "1 siklus clock",
      "0 siklus clock"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Branch Penalty Calculation):\n• Siklus 1: Instruksi Branch di-Fetch (IF).\n• Siklus 2: Branch di-Decode (ID); Instruksi spekulatif berikutnya I+1 di-Fetch (IF).\n• Siklus 3: Branch di-Execute (EX) dan target alamat dihitung; Instruksi spekulatif I+2 di-Fetch (IF).\n• Pada akhir Siklus 3, prosesor menyadari bahwa cabang harus berbelok (prediksi salah!). Maka kedua instruksi (I+1 dan I+2) yang terlanjur masuk harus dibatalkan (Pipeline Flush) dan diganti gelembung (bubble). Akibatnya, tepat 2 siklus clock terbuang.\n\n🎯 Jawaban Akhir:\n2 siklus clock (Opsi A)."
  },
  {
    id: "kuis2_31",
    topic: "Bab 13/14: Register Renaming & Eliminasi False Dependency",
    question: "Bagaimanakah teknik 'Register Renaming' pada prosesor Superscalar Out-of-Order mampu melipatgandakan Instruction-Level Parallelism (ILP)?",
    code: "// False Dependencies:\n// WAR (Anti-dependency): I2 writes to R1 after I1 reads R1\n// WAW (Output dependency): I2 writes to R1 after I1 writes to R1\n// Renaming: Map architectural R1 to physical P1 and P2 -> Now I1 and I2 can execute in PARALLEL!",
    options: [
      "Dengan memetakan register arsitektural perangkat lunak ke sekumpulan register fisik hardware yang lebih banyak, sehingga ketergantungan semu (WAR dan WAW) dapat dieliminasi sepenuhnya",
      "Dengan mengubah nama variabel Java secara otomatis saat runtime",
      "Dengan menghapus kebutuhan program counter (PC)",
      "Dengan mengganti ALU dengan coprocessor grafis"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Register Renaming):\n• Ketergantungan data sejati adalah RAW (Read-After-Write) yang merefleksikan alur data program murni dan tidak bisa dihilangkan.\n• Namun WAR (Write-After-Read) dan WAW (Write-After-Write) adalah ketergantungan semu (false dependencies) yang hanya timbul karena keterbatasan jumlah nama register arsitektural (misal hanya ada 16 atau 32 register).\n• Hardware Register Renaming memetakan nama register yang sama ke register fisik berbeda di dalam prosesor (misal 128 physical registers), memungkinkan instruksi dieksekusi secara independen dan paralel di luar urutan aslinya (Out-of-Order Execution).\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_32",
    topic: "Bab 13/14: Reorder Buffer (ROB) & In-Order Commit",
    question: "Meskipun prosesor modern mengeksekusi instruksi secara tidak berurutan (Out-of-Order Execution) demi performa maksimal, mengapa hasil akhir instruksi tetap wajib di-commit secara berurutan (In-Order Commit) menggunakan Reorder Buffer (ROB)?",
    code: "// Out-of-Order Engine:\n// Fetch (In-Order) -> Dispatch/Execute (Out-of-Order) -> Commit via ROB (In-Order)\n// Purpose: Precise Exceptions & Program Consistency",
    options: [
      "Untuk menjamin konsistensi status program dan mendukung penanganan interupsi/eksepsi yang presisi (Precise Interrupts) jika terjadi kegagalan instruksi di tengah jalan",
      "Karena memori utama menolak menerima data berkecepatan tinggi",
      "Agar prosesor dapat dimatikan dengan aman setiap 100 siklus",
      "Karena instruksi percabangan tidak memiliki alamat tujuan"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Peran Vital In-Order Commit & ROB):\n• Jika instruksi diizinkan menulis langsung ke status permanen prosesor (arsitektur register/RAM) di luar urutan, maka saat terjadi pembagian nol atau Page Fault pada instruksi sebelumnya, sistem tidak dapat menentukan batas instruksi mana yang sah dieksekusi dan mana yang belum (Imprecise Interrupts).\n• Reorder Buffer (ROB) menampung hasil eksekusi sementara dalam antrean sirkular FIFO. Hasil hanya dituliskan secara resmi ke register arsitektural (Commit/Retire) sesuai urutan asli kode program, sehingga saat terjadi interupsi, status CPU dapat dipulihkan dengan presisi sempurna.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_33",
    topic: "Bab 7: Overhead CPU pada Programmed I/O vs Interrupt-Driven",
    question: "Mengapa teknik Programmed I/O dinilai sangat tidak efisien dan merupakan pemborosan sumber daya komputasi yang masif untuk perangkat periferal lambat seperti keyboard?",
    code: "// Programmed I/O Busy-Waiting Loop:\n// read_status: READ STATUS_REG -> IF NOT READY GOTO read_status (CPU burns billions of cycles waiting for human fingers!)",
    options: [
      "Karena CPU terjebak dalam perulangan pengujian status (busy-waiting loop) yang menyita hampir 100% kapasitas pemrosesan hanya untuk menunggu pengguna menekan tombol",
      "Karena Programmed I/O hanya dapat bekerja pada komputer mainframe",
      "Karena keyboard tidak memiliki kabel data",
      "Karena Programmed I/O merusak register akumulator"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Kelemahan Programmed I/O):\n• Kecepatan manusia mengetik keyboard berkisar beberapa byte per detik, sedangkan CPU beroperasi pada miliaran siklus per detik (GHz).\n• Pada Programmed I/O, prosesor mengeksekusi instruksi pengujian status terus menerus (busy-waiting / polling). CPU menghabiskan miliaran siklus clock hanya untuk menanyakan: 'Apakah tombol sudah ditekan?'.\n• Interrupt-Driven I/O mengatasi ini: CPU membiarkan keyboard dan mengerjakan program lain. Saat tombol ditekan, modul I/O mengirim interupsi perangkat keras untuk meminta perhatian CPU sesaat.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_34",
    topic: "Bab 7: Mekanisme Penanganan Interupsi Perangkat Keras",
    question: "Bagaimanakah urutan tahapan yang dilakukan perangkat keras prosesor saat menerima sinyal interupsi (Interrupt Request) dari saluran bus?",
    code: "// Interrupt Cycle Flow:\n// 1. Finish Current Instruction -> 2. Push PC & PSW to Stack -> 3. Load ISR Address -> 4. Run Handler -> 5. IRET (Restore)",
    options: [
      "Menyelesaikan eksekusi instruksi saat ini → Menyimpan status prosesor (PC dan PSW) ke memori stack → Memuat alamat Interrupt Service Routine (ISR) ke PC → Mengeksekusi penangan",
      "Menghentikan eksekusi secara mendadak di tengah siklus decode dan mematikan daya bus",
      "Menghapus seluruh isi register akumulator dan mereboot sistem operasi",
      "Mengirim data hard disk ke monitor secara acak"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Siklus Interupsi Hardware):\n1. Tahap Eksekusi: CPU tidak pernah memotong instruksi di tengah jalan; CPU selalu menyelesaikan instruksi saat ini terlebih dahulu.\n2. Simpan Status: Nilai Program Counter (alamat kembali) dan Program Status Word (flag PSW) disimpan otomatis ke dalam Call Stack di memori.\n3. Lompat ke ISR: Alamat vektor interupsi dimuat ke PC untuk memulai rutin pelayanan interupsi (Interrupt Service Routine).\n4. Pemulihan: Di akhir rutin, instruksi khusus (seperti IRET) memulihkan PC dan PSW dari stack agar program semula berlanjut transparan seolah tidak terjadi apa-apa.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_35",
    topic: "Bab 8: Struktur Tabel Halaman Bertingkat (Two-Level Page Table)",
    question: "Pada sistem memori virtual 32-bit dengan ukuran halaman 4 KB, mengapa sistem operasi mengimplementasikan Tabel Halaman Dua Tingkat (Two-Level Page Table) alih-alih tabel halaman linier tunggal?",
    code: "// Single Page Table Size: 2^32 / 4 KB = 1 Million Entries * 4 Byte = 4 MB PER PROSES di RAM!\n// Two-Level Table: Only active page tables need to be allocated in RAM.",
    options: [
      "Karena tabel halaman linier tunggal membutuhkan 4 MB ruang memori berurutan untuk setiap proses bahkan jika proses hanya memakai sedikit memori; tabel dua tingkat menghemat RAM karena hanya mengalokasikan tabel level-2 yang aktif",
      "Karena prosesor 32-bit tidak mampu melakukan pembagian matematika",
      "Agar alamat memori fisik dapat diakses tanpa Memory Management Unit (MMU)",
      "Karena sistem operasi tidak mendukung array berindeks besar"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Motivasi Multi-Level Page Table):\n• Ruang alamat 32-bit memiliki 4 GB memori virtual. Dengan ukuran page 4 KB (2¹² byte), terdapat 2²⁰ (1.048.576) halaman.\n• Jika tiap entri berukuran 4 byte, tabel linier membutuhkan 4 MB memori fisik kontigu per proses. Jika ada 100 proses, terbuang 400 MB hanya untuk tabel halaman!\n• Pada Two-Level Paging, terdapat Page Directory (10 bit) dan Page Table (10 bit). Tabel halaman tingkat kedua hanya dibuat jika halaman virtual tersebut benar-benar digunakan oleh program, menghemat ruang memori fisik secara drastis.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_36",
    topic: "Bab 8: Anomali Belady pada Algoritma Penggantian Halaman FIFO",
    question: "Apakah yang dimaksud dengan 'Anomali Belady' dalam konteks algoritma penggantian halaman (Page Replacement) pada sistem operasi?",
    code: "// Belady's Anomaly:\n// Intuisi normal: Tambah RAM Frame -> Page Fault turun\n// Anomali Belady pada FIFO: Tambah RAM Frame -> Page Fault JUSTRU MENINGKAT!",
    options: [
      "Fenomena di mana penambahan alokasi frame memori fisik pada algoritma FIFO justru mengakibatkan peningkatan jumlah Page Fault pada pola akses tertentu",
      "Kondisi saat hard disk komputer berputar berlawanan arah jarum jam",
      "Kesalahan kompilasi akibat penulisan fungsi rekursif tanpa basis",
      "Fenomena hilangnya data memori cache saat suhu prosesor naik"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Anomali Belady):\n• Logika umum: Semakin banyak frame RAM yang dialokasikan ke proses, semakin sedikit page fault yang terjadi.\n• Anomali Belady: Pada algoritma FIFO (First-In First-Out), terdapat pola referensi halaman tertentu (seperti 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5) di mana menambah frame dari 3 menjadi 4 frame justru meningkatkan page fault dari 9 menjadi 10 kali!\n• Algoritma seperti LRU dan Optimal termasuk golongan *Stack Algorithms* dan terbukti secara matematis kebal dari Anomali Belady.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_37",
    topic: "Bab 8: Segmentasi vs Paging pada Memori",
    question: "Apakah perbedaan mendasar antara teknik Segmentasi dan Paging dalam manajemen memori virtual?",
    code: "// Paging     : Fixed-size blocks (Hardware-driven, transparent to programmer, no external fragmentation)\n// Segmentation: Variable-size blocks (Logical program units: Code, Data, Stack; programmer-visible, external fragmentation)",
    options: [
      "Paging membagi memori menjadi blok fisik berukuran tetap tanpa fragmentasi eksternal; sedangkan Segmentasi membagi memori secara logis berdasarkan modul program dengan ukuran bervariasi",
      "Paging hanya digunakan pada kartu memori SD card sedangkan Segmentasi pada SSD",
      "Paging tidak memerlukan alamat biner sedangkan Segmentasi memerlukan",
      "Segmentasi selalu menggunakan ukuran blok 4 KB tetap"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Paging vs Segmentasi):\n• Paging: Membagi ruang alamat menjadi potongan berukuran tetap (Page dan Frame, misal 4 KB). Diatur sepenuhnya oleh hardware MMU, transparan bagi programmer. Keuntungan: bebas dari fragmentasi eksternal, penggantian blok sangat mudah.\n• Segmentasi: Membagi ruang alamat menjadi segmen-segmen logis yang merefleksikan struktur program (Segmen Fungsi Utama, Segmen Data Global, Segmen Stack, Segmen Heap). Ukuran tiap segmen fleksibel sesuai panjang kode/data. Kerugian: memicu fragmentasi eksternal di RAM.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_38",
    topic: "Bab 10: Karakteristik Filosofi Desain RISC vs CISC",
    question: "Manakah di antara karakteristik berikut yang merupakan ciri khas arsitektur prosesor Reduced Instruction Set Computer (RISC) murni?",
    code: "// RISC Philosophy (ARM, RISC-V, MIPS):\n// - Simple & fixed-length instructions (e.g. 32-bit)\n// - Load/Store Architecture (Only LOAD & STORE touch RAM)\n// - Large General-Purpose Register File\n// - Hardwired Control Unit for single-cycle execution",
    options: [
      "Instruksi berukuran seragam (fixed-length), model Load/Store murni di mana instruksi aritmatika hanya beroperasi pada register, serta unit kontrol berbasis hardwired",
      "Ratusan instruksi berukuran bervariasi yang dapat langsung mengakses RAM pada operasi aritmatika (seperti ADD [EBX], EAX)",
      "Unit kontrol berbasis Microcode kompleks di memori ROM",
      "Hanya memiliki 1 register akumulator tunggal tanpa register umum"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Karakteristik RISC vs CISC):\n• RISC (Reduced Instruction Set Computer):\n  1. Format instruksi seragam (biasanya 32-bit tetap), menyederhanakan decoding dan pipeline.\n  2. Arsitektur Load/Store: Operasi aritmatika/logika HANYA dapat memproses data di dalam register. Hanya instruksi LOAD dan STORE yang diizinkan mengakses memori utama.\n  3. Memiliki banyak register umum (biasanya 32 register).\n  4. Dieksekusi via Hardwired Control Unit dalam 1 siklus clock per instruksi.\n• CISC (Complex Instruction Set Computer, seperti x86): Instruksi panjang variabel, mode pengalamatan sangat banyak, operasi aritmatika langsung ke memori diizinkan, unit kontrol mikrokode.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_39",
    topic: "Bab 10: Mode Pengalamatan Displacement: PC-Relative & Base-Register",
    question: "Dalam mode pengalamatan PC-Relative, alamat efektif (Effective Address / EA) dihitung dengan menjumlahkan isi register Program Counter dengan field displacement alamat instruksi (EA = PC + A). Apakah keuntungan utama dari penggunaan mode pengalamatan ini?",
    code: "// PC-Relative Addressing: EA = (PC) + Offset\n// Advantage: Code can be loaded ANYWHERE in memory without rewriting addresses (Position-Independent Code / PIC)",
    options: [
      "Menghasilkan kode program yang bebas relokasi (Position-Independent Code / PIC) sehingga kode dapat ditempatkan di alamat memori mana pun tanpa perlu mengubah alamat lompatan",
      "Menghilangkan kebutuhan RAM utama pada saat eksekusi instruksi percabangan",
      "Membuat prosesor dapat mengeksekusi instruksi tanpa sinyal clock",
      "Menyimpan nilai data langsung di dalam opcode instruksi"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Keunggulan Mode PC-Relative):\n• Alamat Efektif dihitung relatif terhadap lokasi instruksi saat ini: EA = (PC) + A.\n• Keuntungan Utama: Mendukung pembuatan Position-Independent Code (PIC) dan Shared Libraries (.so / .dll). Karena jarak percabangan diukur relatif terhadap PC (misal: 'lompat 12 byte ke depan'), maka blok kode tersebut dapat diletakkan di alamat memori fisik mana pun oleh OS tanpa perlu menata ulang (re-link) alamat lompatan branch di dalam biner.\n\n🎯 Jawaban Akhir:\nOpsi A."
  },
  {
    id: "kuis2_40",
    topic: "Bab 1: Konsep Fundamental Von Neumann Bottleneck",
    question: "Apakah yang dimaksud dengan fenomena 'Von Neumann Bottleneck' dan faktor arsitektural apakah yang menyebabkannya timbul pada sistem komputer modern?",
    code: "// Von Neumann Bottleneck:\n// CPU Speed (exponential growth) >> Memory Bus Throughput (linear growth)\n// System throughput is constrained by the data transfer rate between CPU and Memory across the shared bus",
    options: [
      "Keterbatasan throughput sistem yang disebabkan oleh laju transfer data bus antara CPU dan Memori yang jauh lebih lambat dibanding kecepatan kalkulasi pemrosesan CPU",
      "Kelemahan sistem karena prosesor hanya dapat memproses bilangan bulat positif",
      "Kerusakan sirkuit komputer yang terjadi saat mematikan tombol daya secara mendadak",
      "Kondisi ketika kartu grafis bekerja lebih cepat daripada monitor"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Von Neumann Bottleneck):\n• Pada arsitektur Von Neumann, program dan data disimpan bersama di memori utama, dan CPU berkomunikasi dengan memori melalui satu saluran bus sistem.\n• Selama beberapa dekade, performa kecepatan CPU meningkat pesat (~50% per tahun), sedangkan kecepatan akses memori dan throughput bus hanya meningkat lambat (~7% per tahun) — fenomena ini dikenal sebagai Memory Wall.\n• Akibatnya, CPU yang sangat cepat sering kali harus menganggur menunggu data dan instruksi dialirkan dari memori melintasi bus. Fenomena inilah yang dinamakan Von Neumann Bottleneck, dan merupakan alasan utama diciptakannya hierarki memori cache multi-level.\n\n🎯 Jawaban Akhir:\nOpsi A."
  }
];

// 25 additional questions for Pemdas (k2_16 through k2_40)
export const pemdasExtraQuestions = [
  {
    id: "k2_16",
    topic: "Immutability Wrapper Class (Integer, Double)",
    question: "Perhatikan pemanggilan method Java dengan parameter objek pembungkus (Wrapper Class) berikut. Apakah output yang dicetak saat kode dijalankan?",
    code: "public static void ubahNilai(Integer a, String b) {\\n    a = 100;\\n    b = \\\"Baru\\\";\\n}\\npublic static void main(String[] args) {\\n    Integer x = 10;\\n    String y = \\\"Lama\\\";\\n    ubahNilai(x, y);\\n    System.out.println(x + \\\" \\\" + y);\\n}",
    options: [
      "10 Lama",
      "100 Baru",
      "100 Lama",
      "10 Baru",
      "Compile Error: Integer is final"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Immutability Objek Wrapper & String):\\n1. Class Integer, Double, dan String di Java bersifat Immutable (tidak dapat diubah setelah dibuat).\\n2. Saat di dalam method ubahNilai dieksekusi a = 100;, Java melakukan Auto-boxing yang menciptakan objek Integer baru bernilai 100 di Heap dan menugaskan referensinya ke variabel lokal a.\\n3. Variabel x di method main tetap menunjuk ke objek Integer(10) yang lama. Hal serupa berlaku untuk String y.\\n\\n🎯 Jawaban Akhir:\\n10 Lama (Opsi A)."
  },
  {
    id: "k2_17",
    topic: "Rekursi: Algoritma Euclidean GCD (FPB)",
    question: "Diberikan algoritma rekursif Euclidean untuk mencari Faktor Persekutuan Terbesar (FPB / GCD) berikut. Berapakah nilai kembalian dari pemanggilan gcd(48, 18)?",
    code: "public static int gcd(int a, int b) {\\n    if (b == 0) return a;\\n    return gcd(b, a % b);\\n}",
    options: [
      "6",
      "12",
      "18",
      "2",
      "4"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Tracing Algoritma Euclidean):\\n• Panggilan 1: gcd(48, 18)\\n  b = 18 ≠ 0 → panggil gcd(18, 48 % 18) = gcd(18, 12)\\n• Panggilan 2: gcd(18, 12)\\n  b = 12 ≠ 0 → panggil gcd(12, 18 % 12) = gcd(12, 6)\\n• Panggilan 3: gcd(12, 6)\\n  b = 6 ≠ 0 → panggil gcd(6, 12 % 6) = gcd(6, 0)\\n• Panggilan 4: gcd(6, 0)\\n  b = 0 (base case tercapai!) → return a = 6.\\n\\n🎯 Jawaban Akhir:\\n6 (Opsi A)."
  },
  {
    id: "k2_18",
    topic: "Rekursi: Menara Hanoi (Tower of Hanoi)",
    question: "Pada persoalan Menara Hanoi dengan 4 piringan cakram yang dipindahkan dari tiang asal ke tiang tujuan, berapakah jumlah langkah pemindahan minimum yang dibutuhkan sesuai rumus rekursif?",
    code: "// Rumus Menara Hanoi:\\n// T(n) = 2 * T(n - 1) + 1\\n// Bentuk tertutup: T(n) = 2^n - 1\\n// n = 4 piringan",
    options: [
      "15 langkah",
      "16 langkah",
      "8 langkah",
      "31 langkah",
      "7 langkah"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Rumus Langkah Menara Hanoi):\\n• Hubungan rekursif: T(n) = 2 · T(n - 1) + 1, dengan T(1) = 1.\\n• Bentuk matematis: T(n) = 2ⁿ - 1.\\n• Untuk n = 4 cakram:\\n  T(4) = 2⁴ - 1 = 16 - 1 = 15 langkah.\\n\\n🎯 Jawaban Akhir:\\n15 langkah (Opsi A)."
  },
  {
    id: "k2_19",
    topic: "Perkalian Matriks 2D (Matrix Multiplication)",
    question: "Diberikan matriks A berukuran 2x3 dan matriks B berukuran 3x2 berikut. Berapakah nilai elemen baris ke-0 kolom ke-0 (C[0][0]) dari matriks hasil perkalian C = A * B?",
    code: "int[][] A = {\\n    {1, 2, 3},\\n    {4, 5, 6}\\n};\\nint[][] B = {\\n    {7, 8},\\n    {9, 1},\\n    {2, 3}\\n};\\n// C[0][0] = A[0][0]*B[0][0] + A[0][1]*B[1][0] + A[0][2]*B[2][0]",
    options: [
      "31",
      "25",
      "58",
      "19",
      "42"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Perkalian Baris × Kolom):\\n• Untuk menghitung C[0][0], kalikan baris ke-0 matriks A dengan kolom ke-0 matriks B:\\n  C[0][0] = (A[0][0] × B[0][0]) + (A[0][1] × B[1][0]) + (A[0][2] × B[2][0])\\n  C[0][0] = (1 × 7) + (2 × 9) + (3 × 2)\\n  C[0][0] = 7 + 18 + 6 = 31.\\n\\n🎯 Jawaban Akhir:\\n31 (Opsi A)."
  },
  {
    id: "k2_20",
    topic: "Kompleksitas Waktu: Linear Search vs Binary Search",
    question: "Manakah perbandingan kompleksitas waktu (Big-O) dan prasyarat yang BENAR antara algoritma Linear Search dan Binary Search pada array dengan n elemen?",
    code: "// Linear Search : O(n) worst-case, Array TIDAK perlu terurut\\n// Binary Search : O(log n) worst-case, Array WAJIB terurut!",
    options: [
      "Linear Search beroperasi dalam O(n) tanpa syarat keterurutan; sedangkan Binary Search beroperasi dalam O(log n) namun array mutlak wajib terurut",
      "Binary Search beroperasi dalam O(n²) dan hanya bisa untuk data string",
      "Linear Search beroperasi dalam O(log n) pada array acak",
      "Keduanya memiliki kompleksitas yang sama yaitu O(1) di setiap kasus",
      "Binary Search dapat digunakan pada linked list acak tanpa penalti performa"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Pencarian Data):\n• Linear Search: Memeriksa elemen satu per satu dari awal sampai akhir. Kompleksitas terburuk O(n). Keuntungan: data tidak perlu diurutkan terlebih dahulu.\n• Binary Search: Membagi ruang pencarian menjadi separuh di setiap langkah (Divide and Conquer). Kompleksitas terburuk O(log n). Syarat mutlak: elemen array harus sudah terurut (sorted).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_21",
    topic: "Algoritma Selection Sort (Pass 1 & Pass 2)",
    question: "Diberikan array belum terurut: int[] arr = {29, 10, 14, 37, 13};. Bagaimanakah susunan elemen array tersebut setelah selesai putaran kedua (Pass 2) pada algoritma Selection Sort urutan menaik?",
    code: "// Selection Sort: Cari nilai minimum di sisa array, lalu tukar ke indeks awal putaran\\n// Awal:   [29, 10, 14, 37, 13]\\n// Pass 1: Min = 10 (indeks 1) -> Tukar dengan arr[0] -> [10, 29, 14, 37, 13]\\n// Pass 2: Cari min dari indeks 1..4 -> Min = 13 (indeks 4) -> Tukar dengan arr[1] -> ??",
    options: [
      "{10, 13, 14, 37, 29}",
      "{10, 14, 29, 37, 13}",
      "{10, 13, 29, 37, 14}",
      "{10, 29, 14, 13, 37}",
      "{13, 10, 14, 29, 37}"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Tracing Selection Sort Pass 1 & 2):\n• Awal: [29, 10, 14, 37, 13]\n• Pass 1 (i = 0): Nilai minimum dari indeks 0 s.d. 4 adalah 10 (indeks 1). Tukar 29 dengan 10 → [10, 29, 14, 37, 13].\n• Pass 2 (i = 1): Cari nilai minimum di sisa indeks 1 s.d. 4: {29, 14, 37, 13}. Nilai minimum adalah 13 (indeks 4). Tukar 29 dengan 13 → [10, 13, 14, 37, 29].\n\n🎯 Jawaban Akhir:\\n{10, 13, 14, 37, 29} (Opsi A)."
  },
  {
    id: "k2_22",
    topic: "Algoritma Insertion Sort Logic",
    question: "Pada algoritma Insertion Sort urutan menaik, bagaimanakah cara kerja penyisipan elemen baru ke dalam bagian array yang sudah terurut?",
    code: "// Insertion Sort Step (i = 1 to n-1):\\n// key = arr[i]\\n// Geser semua elemen di kiri yang lebih besar dari key ke arah kanan\\n// Sisipkan key pada celah yang terbentuk",
    options: [
      "Mengambil elemen saat ini sebagai 'key', membandingkannya ke arah kiri dan menggeser elemen-elemen yang lebih besar satu posisi ke kanan, lalu menyisipkan 'key' pada posisi yang tepat",
      "Menukar elemen terbesar langsung ke posisi indeks terakhir array",
      "Membagi array menjadi dua bagian lalu menggabungkannya kembali secara rekursif",
      "Membalik urutan array secara acak hingga diperoleh susunan terurut",
      "Menghapus elemen terkecil dari memori RAM"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Prinsip Insertion Sort):\n• Insertion Sort bekerja seperti menyusun kartu di tangan. Bagian kiri array dianggap selalu terurut.\n• Elemen berikutnya (key) diambil, lalu dibandingkan mundur ke kiri: setiap elemen yang nilainya lebih besar dari key digeser 1 slot ke kanan untuk memberi ruang.\n• Saat ditemukan elemen yang lebih kecil atau mencapai ujung kiri, key langsung disisipkan di posisi tersebut.\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_23",
    topic: "Enkapsulasi & Defensive Copying pada Getter",
    question: "Sebuah class memiliki atribut private int[] nilai;. Mengapa method getter berikut dinilai melanggar prinsip enkapsulasi, dan bagaimana perbaikannya secara best-practice?",
    code: "public class DataMahasiswa {\\n    private int[] nilai = {80, 90, 85};\\n    public int[] getNilai() {\\n        return this.nilai; // POTENSI KEBOCORAN!\\n    }\\n}",
    options: [
      "Karena mengembalikan referensi asli array di Heap sehingga kode luar dapat mengubah isi array privat secara bebas; perbaikannya adalah mengembalikan salinan baru (defensive copy via clone() atau Arrays.copyOf)",
      "Karena tipe kembalian getter tidak boleh berupa array primitif",
      "Karena method getter wajib dideklarasikan dengan modifier private",
      "Karena array Java tidak boleh disimpan di dalam class",
      "Karena kata kunci this dilarang digunakan di dalam getter"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Defensive Copying):\n• Jika method getter mengembalikan referensi objek mutable (seperti array int[] atau Date), pemanggil di luar class dapat menjalankan: obj.getNilai()[0] = 0; yang secara diam-diam memodifikasi data privat internal class!\n• Perbaikan (Defensive Copy):\\n  public int[] getNilai() {\\n      return this.nilai.clone(); // mengembalikan salinan baru\\n  }\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_24",
    topic: "Tingkat Akses (Access Modifiers) Java",
    question: "Manakah pernyataan yang BENAR mengenai cakupan hak akses (Access Modifier) pada Java?",
    code: "// Access Level Matrix:\\n// private   : Hanya di class yang sama\\n// default   : Package yang sama saja\\n// protected : Package yang sama + Subclass di package lain\\n// public    : Dimana saja",
    options: [
      "protected mengizinkan akses dari package yang sama serta subclass (kelas turunan) meskipun berada di package yang berbeda",
      "private mengizinkan akses dari semua class yang berada di dalam satu package yang sama",
      "default (tanpa modifier) mengizinkan akses dari seluruh package di dalam proyek",
      "protected hanya dapat diakses oleh class yang memiliki method main",
      "public melarang akses dari class lain jika berbeda file biner .class"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Hierarki 4 Access Modifier Java):\n1. private: Paling ketat, hanya terlihat di dalam class yang mendeklarasikannya.\n2. default (package-private): Terlihat oleh semua class di dalam package yang sama saja.\n3. protected: Terlihat oleh semua class di package yang sama PLUS seluruh subclass turunannya meskipun subclass tersebut berada di package yang berlainan.\n4. public: Terbuka untuk seluruh class di mana pun.\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_25",
    topic: "Aturan Method Overriding pada Pewarisan",
    question: "Ketika sebuah subclass meng-override method dari superclass, aturan manakah yang WAJIB dipatuhi berdasarkan Java Language Specification?",
    code: "// Overriding Rules:\\n// 1. Signature method (nama & parameter) WAJIB persis sama\\n// 2. Access modifier TIDAK BOLEH lebih sempit (misal public -> protected adalah ILLEGAL)\\n// 3. Return type harus sama atau kovarian (subtipe)",
    options: [
      "Access modifier pada method subclass tidak boleh lebih sempit daripada access modifier method di superclass",
      "Method di subclass wajib memiliki jumlah parameter yang lebih banyak daripada superclass",
      "Method yang dideklarasikan dengan keyword final di superclass wajib di-override di subclass",
      "Method di subclass harus mengembalikan tipe data yang bertolak belakang",
      "Method static dapat di-override secara polimorfik"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Aturan Emas Overriding):\n1. Visibilitas Hak Akses: Tidak boleh dipersempit! Jika di superclass adalah protected, subclass boleh protected atau public, tetapi DILARANG private.\n2. Parameter: Jumlah, tipe data, dan urutan parameter wajib sama persis (jika beda, menjadi Overloading, bukan Overriding).\n3. Keyword final: Method bertanda final di superclass mutlak tidak dapat di-override.\n4. Method static tidak bisa di-override (hanya di-hide/disembunyikan).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_26",
    topic: "Semantik Keyword 'final' pada Variabel, Method, dan Class",
    question: "Apakah konsekuensi dari penggunaan kata kunci 'final' pada deklarasi class, method, dan variabel referensi di Java?",
    code: "// final class A {}       -> Tidak bisa diwariskan (cannot be extended)\\n// final void tes() {}    -> Tidak bisa di-override oleh subclass\\n// final int[] data = ... -> Referensi tidak bisa menunjuk objek lain",
    options: [
      "final class tidak dapat diwarisi (di-extends); final method tidak dapat di-override; dan final variabel referensi tidak dapat ditugaskan ulang ke objek lain",
      "final class otomatis menghapus semua objek saat memori penuh",
      "final variabel nilainya dapat diubah bebas di method manapun",
      "final method wajib diimplementasikan ulang di seluruh subclass",
      "final class hanya dapat memiliki 1 method saja"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Tiga Makna 'final'):\n• Pada Class: Mencegah pewarisan (contoh: class String dan Math adalah final, tidak bisa di-extends).\n• Pada Method: Mencegah modifikasi perilaku (tidak bisa di-override oleh class turunan).\n• Pada Variabel: Menjadi konstanta (tidak dapat di-reassign). Jika berupa variabel referensi objek/array, alamat penunjuknya permanen, namun nilai atribut/elemen di dalam objek tersebut tetap bisa dimutasi.\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_27",
    topic: "Abstract Class vs Interface",
    question: "Manakah perbedaan mendasar antara Abstract Class dan Interface di Java?",
    code: "// Abstract Class: Dapat memiliki constructor, instance state (atribut), single inheritance\\n// Interface     : Kontrak murni, semua field otomatis public static final, multiple implementation",
    options: [
      "Abstract Class dapat memiliki constructor dan atribut instans non-static; sedangkan Interface tidak memiliki constructor dan sebuah class dapat mengimplementasikan banyak interface sekaligus",
      "Interface dapat diinstansiasi langsung menggunakan operator new sedangkan Abstract Class tidak",
      "Sebuah class dapat mewarisi (extends) lebih dari satu abstract class sekaligus",
      "Abstract Class tidak boleh memiliki method konkret yang memiliki badan (body)",
      "Interface hanya boleh ditulis dalam file biner .jar"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Abstract Class vs Interface):\n• Abstract Class: Mewakili relasi 'is-a' yang erat. Dapat memiliki constructor (dipanggil via super() oleh anak), dapat menyimpan state data (atribut instance non-final). Java hanya mendukung pewarisan tunggal (Single Class Inheritance).\n• Interface: Mewakili kontrak kapabilitas 'can-do'. Tidak punya constructor, seluruh variabel otomatis bertipe public static final (konstanta). Sebuah class dapat mengimplementasikan banyak interface (Multiple Interface Implementation).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_28",
    topic: "Operator 'instanceof' & Downcasting yang Aman",
    question: "Perhatikan kode Java berikut yang melakukan downcasting objek. Apa output yang dihasilkan saat program dijalankan?",
    code: "class Bentuk {}\\nclass Lingkaran extends Bentuk {\\n    void gambar() { System.out.print(\\\"Bulat\\\"); }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Bentuk b = new Bentuk();\\n        if (b instanceof Lingkaran) {\\n            ((Lingkaran) b).gambar();\\n        } else {\\n            System.out.print(\\\"Bukan Lingkaran\\\");\\n        }\\n    }\\n}",
    options: [
      "Bukan Lingkaran",
      "Bulat",
      "Runtime Exception: java.lang.ClassCastException",
      "Compile Error: Incompatible condition",
      "null"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Operator instanceof & Safe Downcasting):\\n1. Objek b di-instansiasi sebagai new Bentuk() (tipe objek konkret di Heap adalah Bentuk murni, bukan Lingkaran).\\n2. Evaluasi b instanceof Lingkaran bernilai false karena objek b bukan merupakan instansi dari Lingkaran.\\n3. Blok else dieksekusi, mencetak \\\"Bukan Lingkaran\\\".\\n4. Penggunaan operator instanceof sangat penting untuk mencegah terjadinya ClassCastException saat runtime.\\n\n🎯 Jawaban Akhir:\\nBukan Lingkaran (Opsi A)."
  },
  {
    id: "k2_29",
    topic: "Hierarki Eksepsi: Checked vs Unchecked Exception",
    question: "Di dalam hierarki kelas Throwable di Java, manakah yang tergolong sebagai Unchecked Exception?",
    code: "// Throwable\\n//  ├── Error (Unchecked)\\n//  └── Exception\\n//       ├── RuntimeException (Unchecked: NullPointer, ArrayIndexOutOfBounds, Arithmetic)\\n//       └── Checked Exceptions (IOException, SQLException, ClassNotFoundException)",
    options: [
      "Semua class turunan dari RuntimeException (seperti NullPointerException dan ArrayIndexOutOfBoundsException)",
      "IOException dan SQLException",
      "FileNotFoundException dan InterruptedException",
      "Semua eksepsi yang wajib dideklarasikan dengan keyword throws pada signature method",
      "ClassNotFoundException"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Checked vs Unchecked Exceptions):\n• Unchecked Exceptions: Terdiri dari RuntimeException dan Error beserta seluruh subclass-nya (misal: NullPointerException, ArithmeticException, IndexOutOfBoundsException). Compiler tidak mewajibkan penanganan eksplisit (try-catch atau throws) karena umumnya mencerminkan cacat logika pemrograman.\n• Checked Exceptions: Semua turunan Exception di luar RuntimeException (seperti IOException, SQLException). Compiler memaksa programmer untuk menangani eksepsi tersebut saat kompilasi (handle-or-declare rule).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_30",
    topic: "Pembuatan Custom Exception & Keyword 'throw' vs 'throws'",
    question: "Bagaimanakah sintaks yang benar untuk mendefinisikan sebuah checked exception buatan sendiri dan memicunya secara manual di dalam method?",
    code: "// Custom Exception Definition & Throwing:\\nclass SaldoException extends Exception {\\n    public SaldoException(String msg) { super(msg); }\\n}\\n// Usage:\\nvoid tarik(int jml) throws SaldoException {\\n    if (jml > saldo) throw new SaldoException(\\\"Saldo kurang\\\");\\n}",
    options: [
      "Mewarisi class Exception, mendeklarasikan 'throws' pada signature method, dan memicu instansi objeknya dengan keyword 'throw new'",
      "Mewarisi class String dan memanggil method System.exit()",
      "Menuliskan keyword throws di dalam badan perulangan for",
      "Mendeklarasikan class dengan interface Runnable tanpa kata kunci throw",
      "Menggunakan operator instanceof di signature class"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Perbedaan 'throw' vs 'throws'):\n• throw (tanpa 's'): Kata kerja aktif untuk melempar/memicu sebuah objek eksepsi secara nyata di dalam badan kode: throw new MyException(\\\"pesan\\\");.\n• throws (dengan 's'): Klausul pada header method untuk mendeklarasikan kepada pemanggil bahwa method tersebut berpotensi melemparkan checked exception: void proses() throws MyException.\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_31",
    topic: "String vs StringBuilder vs StringBuffer",
    question: "Mengapa untuk operasi penggabungan teks (concatenation) di dalam perulangan ribuan kali sangat disarankan menggunakan StringBuilder dibandingkan dengan String biasa?",
    code: "// String Loop (Inefficient):\\n// String s = \"\"; for(...) s += i; // Membuat ribuan objek sementara di Heap! O(n^2)\\n// StringBuilder Loop (Efficient):\\n// StringBuilder sb = new StringBuilder(); for(...) sb.append(i); // Mengubah buffer internal di Heap O(n)",
    options: [
      "Karena String bersifat immutable sehingga setiap operasi penggabungan (+ atau concat) menciptakan objek String baru di Heap; sedangkan StringBuilder bersifat mutable dan memodifikasi array karakter internal secara langsung",
      "Karena StringBuilder otomatis mengubah huruf menjadi kapital",
      "Karena String biasa hanya dapat menampung maksimal 10 karakter",
      "Karena StringBuilder tidak menggunakan memori RAM",
      "Karena operator + dilarang oleh compiler di dalam loop"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Efisiensi StringBuilder):\n• String Immutability: Menggunakan s += \\\"x\\\" di dalam loop 10.000 kali akan membuat 10.000 objek String sementara di Heap yang membebani Garbage Collector dan memakan waktu O(n²).\n• StringBuilder Mutable: Menggunakan buffer array karakter dinamis di Heap yang dapat diperbesar ukurannya secara in-place melalui method .append(). Hanya ada 1 objek yang dialokasikan, berjalan dalam waktu linier O(n).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_32",
    topic: "Shallow Copy vs Deep Copy pada Array Objek",
    question: "Diberikan array objek Mahasiswa[] asal = { new Mahasiswa(\\\"A\\\") };. Jika dibuat array baru via Mahasiswa[] salinan = asal.clone();, jenis penyalinan apakah yang terjadi di memori Heap?",
    code: "// Array clone() Semantics on Objects:\\n// asal and salinan are two distinct array containers,\\n// BUT asal[0] and salinan[0] point to the EXACT SAME Mahasiswa object in Heap!",
    options: [
      "Shallow Copy; wadah array disalin baru, namun elemen referensi di dalamnya tetap menunjuk ke objek Mahasiswa yang persis sama di Heap",
      "Deep Copy; seluruh objek Mahasiswa ikut diduplikasi secara mendalam",
      "Compile Error; method clone() tidak dapat dipanggil pada array",
      "Data di memori asal otomatis terhapus menjadi null",
      "Array langsung dikonversi menjadi tipe String"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Shallow vs Deep Copy Array):\\n• Method clone() bawaan pada array Java selalu menghasilkan Shallow Copy.\\n• Wadah array salinan memang objek terpisah dari asal (asal != salinan bernilai true).\\n• Namun isi slot di dalamnya adalah nilai referensi pointer: salinan[0] dan asal[0] merujuk ke alamat objek Mahasiswa yang persis sama di Heap. Jika Anda mengubah salinan[0].nama = \\\"B\\\", maka nama pada asal[0] juga otomatis ikut berubah!\\n\n🎯 Jawaban Akhir:\\nShallow Copy (Opsi A)."
  },
  {
    id: "k2_33",
    topic: "Kelayakan Objek untuk Garbage Collection (GC Eligibility)",
    question: "Perhatikan cuplikan kode Java berikut. Pada baris berapakah objek Mahasiswa yang pertama kali dibuat (dengan nama 'Ali') menjadi memenuhi syarat untuk dibersihkan oleh Garbage Collector (eligible for GC)?",
    code: "1: Mahasiswa m1 = new Mahasiswa(\\\"Ali\\\");\\n2: Mahasiswa m2 = new Mahasiswa(\\\"Budi\\\");\\n3: m1 = m2;\\n4: m2 = null;\\n5: System.out.println(\\\"Selesai\\\");",
    options: [
      "Baris 3 (saat referensi m1 dialihkan untuk menunjuk ke objek 'Budi')",
      "Baris 4 (saat referensi m2 bernilai null)",
      "Baris 1 (saat instansiasi)",
      "Baris 5 (saat program selesai)",
      "Objek tidak pernah dibersihkan sebelum komputer dimatikan"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Kriteria Garbage Collection):\\n• Suatu objek di Heap menjadi eligible for GC jika objek tersebut sudah tidak memiliki referensi penunjuk aktif lagi dari Stack (unreachable object).\\n• Pada baris 1, m1 menunjuk ke objek 'Ali'.\\n• Pada baris 3, penugasan m1 = m2 menyebabkan variabel m1 berpindah menunjuk ke objek 'Budi'.\\n• Akibatnya, pada baris 3 tepat, objek 'Ali' tidak lagi memiliki referensi penunjuk sama sekali di memori → langsung memenuhi syarat untuk dibersihkan oleh GC.\\n\n🎯 Jawaban Akhir:\\nBaris 3 (Opsi A)."
  },
  {
    id: "k2_34",
    topic: "Variable Shadowing & Penggunaan Kata Kunci 'this'",
    question: "Perhatikan konstruktor berikut tanpa penulisan kata kunci 'this'. Apakah output yang dicetak saat objek ditampilkan?",
    code: "class Siswa {\\n    int umur = 17;\\n    Siswa(int umur) {\\n        umur = umur; // Variable Shadowing!\\n    }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Siswa s = new Siswa(20);\\n        System.out.println(s.umur);\\n    }\\n}",
    options: [
      "17",
      "20",
      "0",
      "Compile Error: Ambiguous variable",
      "Runtime Exception"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Variable Shadowing):\\n• Parameter umur pada konstruktor Siswa(int umur) membayangi (shadowing) variabel instans umur milik class.\\n• Baris umur = umur; hanya menugaskan nilai parameter lokal ke dirinya sendiri, dan sama sekali TIDAK memperbarui atribut umur milik objek di Heap.\\n• Karena atribut umur tidak pernah diubah, nilainya tetap nilai inisialisasi awalnya yaitu 17.\\n• Perbaikan yang benar: this.umur = umur;.\\n\n🎯 Jawaban Akhir:\\n17 (Opsi A)."
  },
  {
    id: "k2_35",
    topic: "Varargs (Variable Arguments) Semantics",
    question: "Perhatikan method dengan parameter Varargs berikut. Manakah aturan deklarasi Varargs yang WAJIB dipenuhi di Java?",
    code: "public static int jumlah(String label, int... angka) {\\n    int total = 0;\\n    for (int x : angka) total += x;\\n    return total;\\n}",
    options: [
      "Parameter Varargs (tanda tiga titik ...) hanya boleh ada satu dan wajib diletakkan pada posisi parameter paling terakhir dari daftar parameter method",
      "Varargs harus diletakkan pada posisi parameter pertama",
      "Sebuah method boleh memiliki tiga parameter Varargs sekaligus",
      "Tipe data Varargs hanya boleh berupa tipe data String",
      "Varargs tidak dapat diproses menggunakan perulangan for-each"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Aturan Varargs Java):\n1. Posisi Terakhir: Parameter Varargs wajib berada di urutan paling akhir (misal: void tes(int a, String... b)), agar compiler tahu kapan argumen reguler berakhir dan kapan argumen dinamis dimulai.\n2. Maksimal Satu: Sebuah method hanya diizinkan memiliki paling banyak satu parameter Varargs.\n3. Perilaku Internal: Di dalam badan method, Varargs diperlakukan persis seperti array biasa (int... identik dengan int[]).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_36",
    topic: "Urutan Eksekusi Static Initializer Block vs Konstruktor",
    question: "Perhatikan urutan blok kode pada class Java berikut. Apakah output yang dihasilkan saat method main dieksekusi?",
    code: "class Contoh {\\n    static {\\n        System.out.print(\\\"Static \\\");\\n    }\\n    Contoh() {\\n        System.out.print(\\\"Konstruktor \\\");\\n    }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        System.out.print(\\\"Mulai \\\");\\n        new Contoh();\\n        new Contoh();\\n    }\\n}",
    options: [
      "Mulai Static Konstruktor Konstruktor ",
      "Static Mulai Konstruktor Konstruktor ",
      "Mulai Konstruktor Static Konstruktor ",
      "Konstruktor Konstruktor Static Mulai ",
      "Mulai Static Konstruktor "
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Urutan Eksekusi Blok Statis vs Konstruktor):\n1. Program memulai eksekusi dari method main → mencetak \\\"Mulai \\\".\n2. Saat baris new Contoh() pertama kali ditemui, JVM memuat (class loading) class Contoh ke memori. Blok static { ... } dieksekusi TEPAT SATU KALI saat class dimuat → mencetak \\\"Static \\\".\n3. Konstruktor Contoh() dieksekusi untuk objek pertama → mencetak \\\"Konstruktor \\\".\n4. Objek kedua new Contoh() dibuat. Karena class sudah dimuat, blok static TIDAK dijalankan lagi; hanya konstruktor yang dipanggil → mencetak \\\"Konstruktor \\\".\nUrutan lengkap: Mulai Static Konstruktor Konstruktor .\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_37",
    topic: "Matriks 2D: Transpose Matriks Persegi",
    question: "Diberikan matriks persegi 2x2: int[][] matriks = {{1, 2}, {3, 4}};. Bagaimanakah susunan nilai array tersebut setelah ditranspose (baris menjadi kolom)?",
    code: "// Matriks Awal:\\n// [1, 2]\\n// [3, 4]\\n// Transpose: T[j][i] = A[i][j]",
    options: [
      "{{1, 3}, {2, 4}}",
      "{{4, 3}, {2, 1}}",
      "{{2, 1}, {4, 3}}",
      "{{3, 4}, {1, 2}}",
      "{{4, 2}, {3, 1}}"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Transpose Matriks):\n• Transpose menukar elemen baris i kolom j menjadi baris j kolom i (T[j][i] = A[i][j]).\n• Baris 0 awal: [1, 2] → menjadi Kolom 0: baris 0 kolom 0 = 1, baris 1 kolom 0 = 2.\n• Baris 1 awal: [3, 4] → menjadi Kolom 1: baris 0 kolom 1 = 3, baris 1 kolom 1 = 4.\n• Hasil transpose: baris 0 adalah {1, 3} dan baris 1 adalah {2, 4}.\n\n🎯 Jawaban Akhir:\\n{{1, 3}, {2, 4}} (Opsi A)."
  },
  {
    id: "k2_38",
    topic: "Rekursi Binary Search (Recursive Implementation)",
    question: "Perhatikan implementasi Binary Search rekursif berikut. Baris kode apakah yang tepat untuk mengisi titik-titik (???) saat target lebih kecil dari nilai tengah (target < arr[mid])?",
    code: "public static int bSearch(int[] arr, int target, int low, int high) {\\n    if (low > high) return -1;\\n    int mid = (low + high) / 2;\\n    if (arr[mid] == target) return mid;\\n    if (target < arr[mid]) {\\n        return ???;\\n    } else {\\n        return bSearch(arr, target, mid + 1, high);\\n    }\\n}",
    options: [
      "bSearch(arr, target, low, mid - 1)",
      "bSearch(arr, target, low, mid + 1)",
      "bSearch(arr, target, mid, high)",
      "bSearch(arr, target, 0, mid)",
      "return -1"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Binary Search Rekursif):\n• Karena array terurut menaik, jika nilai target < arr[mid], maka target dipastikan berada di paruh sebelah kiri dari indeks mid.\n• Batas bawah tetap low, sedangkan batas atas digeser menjadi satu indeks sebelum nilai tengah, yaitu high = mid - 1.\n• Pemanggilan rekursif yang benar adalah bSearch(arr, target, low, mid - 1).\n\n🎯 Jawaban Akhir:\\nOpsi A."
  },
  {
    id: "k2_39",
    topic: "String split() dengan Regular Expression",
    question: "Perhatikan pemecahan String menggunakan method split() berikut. Berapakah panjang array hasil pemecahan (tokens.length)?",
    code: "String data = \\\"Apel,Jeruk;Mangga-Pisang\\\";\\nString[] tokens = data.split(\\\"[,;-]\\\");\\nSystem.out.println(tokens.length);",
    options: [
      "4",
      "3",
      "1",
      "5",
      "Compile Error: Invalid regex pattern"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Regex Karakter Set pada String.split):\n• Pola regex [,;-] adalah karakter set (character class) yang mencocokkan karakter koma (,), titik koma (;), atau tanda minus (-).\n• Teks \\\"Apel,Jeruk;Mangga-Pisang\\\" dipotong di setiap kemunculan tanda pemisah tersebut, menghasilkan array 4 elemen: [\\\"Apel\\\", \\\"Jeruk\\\", \\\"Mangga\\\", \\\"Pisang\\\"].\n• Panjang array tokens.length adalah 4.\n\n🎯 Jawaban Akhir:\\n4 (Opsi A)."
  },
  {
    id: "k2_40",
    topic: "Pemrosesan Array Polimorfik (Polymorphic Collections)",
    question: "Perhatikan hirarki kelas bentuk geometri berikut. Apakah output yang dihasilkan saat perulangan polimorfik dijalankan?",
    code: "abstract class Bentuk {\\n    abstract void info();\\n}\\nclass Persegi extends Bentuk {\\n    void info() { System.out.print(\\\"P \\\"); }\\n}\\nclass Segitiga extends Bentuk {\\n    void info() { System.out.print(\\\"S \\\"); }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Bentuk[] daftar = { new Persegi(), new Segitiga(), new Persegi() };\\n        for (Bentuk b : daftar) {\\n            b.info();\\n        }\\n    }\\n}",
    options: [
      "P S P ",
      "Bentuk Bentuk Bentuk ",
      "P P S ",
      "Compile Error: Cannot create array of abstract class",
      "Runtime Exception"
    ],
    correct: 0,
    explanation: "📌 Konsep Kilat (Polymorphic Array Processing):\n1. Meskipun class Bentuk adalah abstract (tidak bisa di-instansiasi langsung via new Bentuk()), Java sepenuhnya mengizinkan pembuatan array penampung bertipe referensi Bentuk[] untuk memegang objek-objek konkret dari subclass turunannya.\n2. Saat loop berjalan, b.info() memicu Dynamic Method Dispatch: objek Persegi mengeksekusi Persegi.info() mencetak \\\"P \\\", dan objek Segitiga mengeksekusi Segitiga.info() mencetak \\\"S \\\".\n3. Output yang dihasilkan adalah P S P .\n\n🎯 Jawaban Akhir:\\nP S P (Opsi A)."
  }
];

// Append to aok.js
let aok = fs.readFileSync("data/matkul/aok.js", "utf8");
// In aok.js, find the closing of prediksi_kuis_2 array:
// The last question of prediksi_kuis_2 is kuis2_15
const extraAokString = JSON.stringify(aokExtraQuestions, null, 4).slice(1, -1);
aok = aok.replace(
  /("id": "kuis2_15",[\s\S]*?)(    \}\s*\n  \],)/,
  `$1    },\n${extraAokString}\n  ],`
);
fs.writeFileSync("data/matkul/aok.js", aok, "utf8");
console.log("Successfully appended 25 questions to data/matkul/aok.js!");

// Append to pemdas.js
let pemdas = fs.readFileSync("data/matkul/pemdas.js", "utf8");
// In pemdas.js, find the closing of kuis2 array:
// The last question of kuis2 is k2_15
const extraPemdasString = JSON.stringify(pemdasExtraQuestions, null, 4).slice(1, -1);
pemdas = pemdas.replace(
  /("id": "k2_15",[\s\S]*?)(    \}\s*\n  \],)/,
  `$1    },\n${extraPemdasString}\n  ],`
);
fs.writeFileSync("data/matkul/pemdas.js", pemdas, "utf8");
console.log("Successfully appended 25 questions to data/matkul/pemdas.js!");
