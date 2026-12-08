// Prediksi UAS AOK — level UTS+ (studi kasus, perhitungan bertahap, opsi panjang & setara)
export const UAS_AOK = [
  // ==================== BAB 1–2: KONSEP DASAR & PERFORMANSI (1 - 5) ====================
  {
    "id": "uas_aok_1",
    "topic": "Bab 1 · Siklus Fetch Mesin IAS",
    "question": "Pada mesin IAS, satu word 40-bit berisi dua instruksi 20-bit (kiri dan kanan). Misalkan IBR sedang kosong sehingga CPU harus mengambil word baru dari memori, lalu mengeksekusi instruksi KIRI terlebih dahulu.\n\nUrutan transfer register (register transfer) yang BENAR untuk siklus fetch tersebut adalah...",
    "options": [
      "MAR ← PC; MBR ← M(MAR); IBR ← MBR(20:39); IR ← MBR(0:7); MAR ← MBR(8:19); lalu PC ← PC + 1 karena kedua instruksi dalam word tersebut sudah diambil",
      "MAR ← PC; MBR ← M(MAR); IR ← MBR(20:27); MAR ← MBR(28:39); IBR ← MBR(0:19); lalu PC ← PC + 1 karena instruksi kanan selalu dieksekusi lebih dahulu",
      "PC ← PC + 1; MAR ← PC; IBR ← M(MAR); IR ← IBR(0:7); MAR ← IBR(8:19); lalu MBR ← M(MAR) karena IBR berfungsi sebagai buffer data operan",
      "MAR ← PC; IR ← M(MAR); MBR ← IR(8:19); IBR ← MBR(0:19); MAR ← MBR(20:39); lalu PC ← PC + 2 karena satu word memuat dua instruksi"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat:\nFormat word IAS: bit 0–19 = instruksi kiri (opcode 0–7, alamat 8–19), bit 20–39 = instruksi kanan.\n\n📊 Langkah:\n1. MAR ← PC (alamat word berikutnya).\n2. MBR ← M(MAR) (ambil word 40-bit).\n3. IBR ← MBR(20:39) (simpan instruksi kanan untuk nanti).\n4. IR ← MBR(0:7) dan MAR ← MBR(8:19) (siapkan instruksi kiri).\n5. PC ← PC + 1 (PC menunjuk per word, bukan per instruksi).\n\n🎯 Jawaban Akhir:\nMAR ← PC; MBR ← M(MAR); IBR ← MBR(20:39); IR ← MBR(0:7); MAR ← MBR(8:19); lalu PC ← PC + 1."
  },
  {
    "id": "uas_aok_2",
    "topic": "Bab 2 · Hukum Amdahl dengan Dua Peningkatan",
    "question": "Sebuah aplikasi simulasi menghabiskan 40% waktu eksekusinya untuk operasi floating-point dan 20% untuk akses memori; sisanya (40%) adalah operasi lain yang tidak berubah. Tim perancang memasang FPU baru yang mempercepat operasi floating-point 8 kali, sekaligus cache baru yang mempercepat akses memori 2 kali. Kedua porsi tidak saling tumpang tindih.\n\nBerapakah speedup keseluruhan, dan mengapa hasilnya tidak sama dengan perkalian speedup masing-masing peningkatan?",
    "code": "// Amdahl (beberapa peningkatan):\n// S = 1 / [ (1 - f1 - f2) + f1/s1 + f2/s2 ]\n// f1 = 0.40, s1 = 8   (floating-point)\n// f2 = 0.20, s2 = 2   (akses memori)",
    "options": [
      "≈ 1,82 kali; waktu baru = 0,40 + 0,40/8 + 0,20/2 = 0,55, dan speedup tidak dapat dikalikan karena tiap peningkatan hanya memotong porsi waktunya sendiri dari total waktu",
      "≈ 1,71 kali; diperoleh dari speedup FPU saja (1,54×) dikali speedup cache saja (1,11×), karena dua peningkatan yang independen selalu dapat digabung secara multiplikatif",
      "≈ 2,35 kali; waktu baru = 0,40/8 + 0,20/2 + 0,40/2 = 0,425, karena sisa 40% operasi lain ikut terbantu oleh cache baru yang dipasang pada sistem",
      "≈ 1,54 kali; hanya peningkatan terbesar (FPU 8×) yang berpengaruh, sedangkan peningkatan cache 2× diabaikan karena porsinya lebih kecil dari porsi floating-point"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat:\nAmdahl untuk beberapa peningkatan: setiap porsi diperkecil sesuai faktornya, porsi lain tetap.\n\n📊 Langkah:\n1. Porsi tetap = 1 − 0,40 − 0,20 = 0,40.\n2. Porsi FP baru = 0,40 / 8 = 0,05.\n3. Porsi memori baru = 0,20 / 2 = 0,10.\n4. Waktu baru = 0,40 + 0,05 + 0,10 = 0,55 → S = 1 / 0,55 ≈ 1,82.\n\nCek jebakan: FPU saja = 1/0,65 ≈ 1,54; cache saja = 1/0,90 ≈ 1,11; hasil kali ≈ 1,71 (salah, karena porsi tetap dihitung dua kali).\n\n🎯 Jawaban Akhir:\n≈ 1,82 kali."
  },
  {
    "id": "uas_aok_3",
    "topic": "Bab 2 · CPI Rata-Rata, MIPS & Waktu CPU",
    "question": "Sebuah prosesor ber-clock 2 GHz menjalankan program berisi 10⁹ instruksi dengan komposisi berikut:\n• ALU: 50% instruksi, CPI = 1\n• Load/Store: 30% instruksi, CPI = 3\n• Branch: 20% instruksi, CPI = 2\n\nBerapakah CPI rata-rata, laju MIPS, dan waktu eksekusi CPU program tersebut?",
    "options": [
      "CPI = 2,0; MIPS = 1.000; waktu eksekusi = 1,0 detik, karena CPI rata-rata diambil dari rerata sederhana (1 + 3 + 2) / 3 tanpa pembobotan persentase",
      "CPI = 1,8; MIPS ≈ 1.111; waktu eksekusi = 0,9 detik, karena CPI rata-rata harus dibobot dengan persentase tiap kelas instruksi sebelum dipakai",
      "CPI = 1,8; MIPS = 3.600; waktu eksekusi = 0,9 detik, karena laju MIPS dihitung dengan mengalikan frekuensi clock dengan CPI rata-rata",
      "CPI = 1,8; MIPS ≈ 1.111; waktu eksekusi = 1,8 detik, karena waktu CPU cukup dihitung dari jumlah instruksi dikali CPI tanpa membagi frekuensi"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nCPI rata-rata = Σ(fraksi × CPIᵢ); MIPS = f / (CPI × 10⁶); T = IC × CPI / f.\n\n📊 Langkah:\n1. CPI = 0,5×1 + 0,3×3 + 0,2×2 = 0,5 + 0,9 + 0,4 = 1,8.\n2. MIPS = 2.000 MHz / 1,8 ≈ 1.111.\n3. T = 10⁹ × 1,8 / (2 × 10⁹) = 0,9 detik.\n\n🎯 Jawaban Akhir:\nCPI = 1,8; MIPS ≈ 1.111; waktu eksekusi = 0,9 detik."
  },
  {
    "id": "uas_aok_4",
    "topic": "Bab 2 · Membandingkan Kinerja Dua Prosesor",
    "question": "Dua prosesor menjalankan program yang sama dengan jumlah instruksi identik:\n• Prosesor A: clock 3 GHz, CPI rata-rata 2,0\n• Prosesor B: clock 2 GHz, CPI rata-rata 1,2\n\nPernyataan manakah yang PALING TEPAT?",
    "options": [
      "Prosesor A lebih cepat 1,5 kali, karena frekuensi clock 3 GHz selalu menentukan kinerja dan CPI tidak berpengaruh bila jumlah instruksinya sama",
      "Prosesor B lebih cepat sekitar 1,67 kali, karena CPI B (1,2) lebih kecil daripada CPI A (2,0) dan frekuensi clock tidak memengaruhi waktu eksekusi",
      "Prosesor B lebih cepat sekitar 1,11 kali, karena waktu per instruksi B = 1,2 / 2 GHz = 0,6 ns lebih kecil daripada A = 2,0 / 3 GHz ≈ 0,667 ns",
      "Prosesor A lebih cepat sekitar 1,11 kali, karena waktu per instruksi A = 3 / 2,0 = 1,5 ns lebih besar sehingga lebih banyak pekerjaan yang diselesaikan"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nWaktu CPU = IC × CPI / f. Karena IC sama, bandingkan CPI / f.\n\n📊 Langkah:\n1. A: 2,0 / 3 GHz ≈ 0,667 ns per instruksi.\n2. B: 1,2 / 2 GHz = 0,600 ns per instruksi.\n3. Rasio = 0,667 / 0,600 ≈ 1,11 → B lebih cepat.\n\n🎯 Jawaban Akhir:\nProsesor B lebih cepat sekitar 1,11 kali."
  },
  {
    "id": "uas_aok_5",
    "topic": "Bab 2 · Power Wall & Peralihan ke Multicore",
    "question": "Perhatikan pernyataan berikut tentang alasan industri prosesor beralih dari peningkatan clock rate ke arsitektur multicore:\n\nI. Daya dinamis sebanding dengan C × V² × f, sehingga menaikkan frekuensi clock memperbesar disipasi panas secara drastis (power wall).\nII. Saat ukuran transistor mengecil, keterlambatan RC pada kabel interkoneksi makin dominan dibanding keterlambatan gerbang.\nIII. Hukum Moore berhenti total sejak awal 1990-an sehingga jumlah transistor per chip tidak lagi bertambah.\nIV. Multicore memanfaatkan tambahan transistor untuk paralelisme tingkat thread tanpa harus menaikkan clock secara agresif.\n\nPernyataan yang BENAR adalah...",
    "options": [
      "Hanya pernyataan I dan III yang benar",
      "Hanya pernyataan II, III, dan IV yang benar",
      "Hanya pernyataan I, II, dan IV yang benar",
      "Semua pernyataan (I, II, III, dan IV) benar"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nHambatan peningkatan clock: power density (C·V²·f), RC delay interkoneksi, dan memory latency.\n\n📊 Analisis:\n• I benar (power wall).\n• II benar (RC delay makin dominan).\n• III salah: jumlah transistor terus bertambah; yang melambat adalah peningkatan clock.\n• IV benar: transistor tambahan dipakai untuk banyak core.\n\n🎯 Jawaban Akhir:\nHanya pernyataan I, II, dan IV yang benar."
  },

  // ==================== BAB 3: SISTEM BILANGAN & ARITMATIKA (6 - 11) ====================
  {
    "id": "uas_aok_6",
    "topic": "Bab 3 · Encoding IEEE 754 Presisi Tunggal",
    "question": "Nilai desimal −0,15625 akan disimpan dalam format IEEE 754 presisi tunggal (32-bit).\n\nRepresentasi heksadesimal yang BENAR beserta alasannya adalah...",
    "code": "// IEEE 754 Single Precision:\n// [S: 1 bit] [E: 8 bit, bias 127] [M: 23 bit, leading 1 implisit]\n// Nilai = (-1)^S × 1.M × 2^(E - 127)",
    "options": [
      "3E200000h; −0,15625 = −1,01₂ × 2⁻³, sehingga E = 124 dan mantissa 0100…0, sedangkan tanda negatif disimpan pada bit mantissa yang terakhir",
      "BE500000h; −0,15625 = −1,01₂ × 2⁻³, sehingga S = 1, E = 124, dan mantissa 1010…0 karena leading 1 tetap disimpan secara eksplisit",
      "BEA00000h; −0,15625 = −1,01₂ × 2⁻³, sehingga S = 1, E = −3 + 128 = 125 = 01111101₂, dan mantissa 0100…0",
      "BE200000h; −0,15625 = −1,01₂ × 2⁻³, sehingga S = 1, E = −3 + 127 = 124 = 01111100₂, dan mantissa 0100…0 (leading 1 implisit dibuang)"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nUbah ke biner → normalisasi → bias eksponen → buang leading 1.\n\n📊 Langkah:\n1. 0,15625 = 1/8 + 1/32 = 0,00101₂ → 1,01₂ × 2⁻³.\n2. S = 1 (negatif).\n3. E = −3 + 127 = 124 = 01111100₂.\n4. M = 0100 0000 … (23 bit).\n5. Gabung: 1 01111100 0100… = 1011 1110 0010 0000 … = BE200000h.\n\n🎯 Jawaban Akhir:\nBE200000h."
  },
  {
    "id": "uas_aok_7",
    "topic": "Bab 3 · Decoding IEEE 754 dari Heksadesimal",
    "question": "Sebuah register floating-point 32-bit (IEEE 754 presisi tunggal) berisi pola heksadesimal 41C80000h.\n\nBerapakah nilai desimal yang direpresentasikan, beserta penjelasannya?",
    "options": [
      "+12,5; S = 0, E = 10000010₂ = 130 sehingga e = 3, dan 1.M = 1,5625, maka nilainya 1,5625 × 2³",
      "+25,0; S = 0, E = 10000011₂ = 131 sehingga e = 4, dan 1.M = 1,1001₂ = 1,5625, maka nilainya 1,5625 × 2⁴",
      "+50,0; S = 0, E = 10000011₂ = 131 sehingga e = 5 karena bias presisi tunggal adalah 126, dan 1.M = 1,5625",
      "−25,0; digit heksadesimal pertama 4h = 0100₂ menandakan bilangan negatif, E = 131 sehingga e = 4, dan 1.M = 1,5625"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nPecah 32 bit menjadi S | E | M, lalu Nilai = (−1)^S × 1.M × 2^(E−127).\n\n📊 Langkah:\n1. 41C80000h = 0100 0001 1100 1000 0000 …₂.\n2. S = 0 (positif).\n3. E = 1000 0011₂ = 131 → e = 131 − 127 = 4.\n4. M = 1001 000…₂ → 1.M = 1 + 0,5 + 0,0625 = 1,5625.\n5. Nilai = 1,5625 × 16 = 25,0.\n\n🎯 Jawaban Akhir:\n+25,0."
  },
  {
    "id": "uas_aok_8",
    "topic": "Bab 3 · Penelusuran Algoritma Booth",
    "question": "Kalikan M = 0111₂ (+7) dengan Q = 1101₂ (−3) menggunakan Algoritma Booth 4-bit. Kondisi awal: A = 0000 dan Q₋₁ = 0.\n\nBerapakah hasil akhir 8-bit [A Q], dan berapa kali operasi pengurangan serta penambahan dilakukan selama 4 siklus?",
    "code": "// Aturan Booth (Q0, Q-1):\n// 1 0 -> A = A - M, lalu ASR [A, Q, Q-1]\n// 0 1 -> A = A + M, lalu ASR\n// 0 0 / 1 1 -> hanya ASR\n// M = 0111, -M = 1001",
    "options": [
      "[A Q] = 0001 0101₂ = +21; selama 4 siklus terjadi 2 kali penambahan dan 1 kali pengurangan karena tanda hasil perkalian diabaikan oleh algoritma",
      "[A Q] = 1110 1011₂ = −21; selama 4 siklus terjadi 1 kali pengurangan (A ← A − M) dan 2 kali penambahan (A ← A + M)",
      "[A Q] = 1111 0101₂ = −11; selama 4 siklus terjadi 2 kali pengurangan dan 2 kali penambahan karena setiap siklus wajib melakukan operasi aritmatika",
      "[A Q] = 1110 1011₂ = −21; selama 4 siklus terjadi 2 kali pengurangan (A ← A − M) dan 1 kali penambahan (A ← A + M)"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nPeriksa (Q₀, Q₋₁) tiap siklus, lakukan operasi, lalu Arithmetic Shift Right.\n\n📊 Penelusuran (A | Q | Q₋₁):\nAwal: 0000 | 1101 | 0\n1. (1,0): A = 0000 + 1001 = 1001 → ASR → 1100 | 1110 | 1\n2. (0,1): A = 1100 + 0111 = 0011 → ASR → 0001 | 1111 | 0\n3. (1,0): A = 0001 + 1001 = 1010 → ASR → 1101 | 0111 | 1\n4. (1,1): hanya ASR → 1110 | 1011 | 1\n\nHasil 1110 1011₂ = −21 (7 × −3 = −21 ✓). Pengurangan 2×, penambahan 1×.\n\n🎯 Jawaban Akhir:\n[A Q] = 1110 1011₂ = −21; 2 kali pengurangan dan 1 kali penambahan."
  },
  {
    "id": "uas_aok_9",
    "topic": "Bab 3 · Overflow vs Carry pada Two's Complement",
    "question": "Sebuah ALU 8-bit menjumlahkan dua bilangan bertanda two's complement: 01110010₂ (+114) dan 00101101₂ (+45).\n\nBagaimana hasil penjumlahan serta status flag Overflow (V) dan Carry (C)?",
    "options": [
      "Hasil 10011111₂ dibaca −97; Overflow (V) = 1 karena dua bilangan positif menghasilkan bit tanda negatif, sedangkan Carry (C) = 0 karena tidak ada bawaan keluar dari MSB",
      "Hasil 10011111₂ dibaca +159; Overflow (V) = 0 karena tidak ada carry keluar dari MSB, sehingga hasil 8-bit bertanda tersebut masih dianggap valid",
      "Hasil 10011111₂ dibaca −97; Overflow (V) = 1 dan Carry (C) = 1, karena overflow pada bilangan bertanda selalu disertai bawaan keluar dari MSB",
      "Hasil 10011111₂ dibaca −31; Overflow (V) = 0 karena bit tanda dihitung terpisah dan cukup mengambil 7 bit magnitudo 0011111₂"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat:\nOverflow (bertanda) terjadi jika dua operan bertanda sama menghasilkan tanda berbeda. Carry adalah bawaan keluar dari MSB (untuk bilangan tak bertanda).\n\n📊 Langkah:\n1. 01110010 + 00101101 = 10011111 (114 + 45 = 159 > 127).\n2. Bit tanda berubah menjadi 1 → V = 1; dibaca bertanda = −(01100001₂) = −97.\n3. 159 < 256 → tidak ada bawaan keluar → C = 0.\n\n🎯 Jawaban Akhir:\nHasil −97, V = 1, C = 0."
  },
  {
    "id": "uas_aok_10",
    "topic": "Bab 3 · Empat Representasi Bilangan Negatif",
    "question": "Representasikan bilangan desimal −37 dalam 8 bit menggunakan empat format: sign-magnitude, one's complement, two's complement, dan excess-128 (biased).\n\nKombinasi yang BENAR adalah...",
    "options": [
      "Sign-magnitude 10100101₂; one's complement 11011011₂; two's complement 11011010₂; excess-128 11011011₂",
      "Sign-magnitude 11011010₂; one's complement 10100101₂; two's complement 11011011₂; excess-128 01011010₂",
      "Sign-magnitude 10100101₂; one's complement 11011010₂; two's complement 11011011₂; excess-128 01011011₂",
      "Sign-magnitude 10100101₂; one's complement 11011010₂; two's complement 11011011₂; excess-128 10100101₂"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\n+37 = 00100101₂.\n\n📊 Langkah:\n• Sign-magnitude: set MSB → 10100101₂.\n• One's complement: balik semua bit → 11011010₂.\n• Two's complement: one's complement + 1 → 11011011₂.\n• Excess-128: −37 + 128 = 91 = 01011011₂.\n\n🎯 Jawaban Akhir:\nSign-magnitude 10100101₂; one's complement 11011010₂; two's complement 11011011₂; excess-128 01011011₂."
  },
  {
    "id": "uas_aok_11",
    "topic": "Bab 3 · Packed BCD vs Biner Murni",
    "question": "Angka tahun 2026 akan disimpan dalam 16 bit, pertama sebagai packed BCD lalu sebagai bilangan biner murni (ditulis dalam heksadesimal).\n\nPasangan representasi yang BENAR adalah...",
    "options": [
      "Packed BCD 0000 0111 1110 1010₂ (dua byte: 07h EAh) dan heksadesimal 2026h, karena BCD dan heksadesimal sama-sama memakai kelompok 4 bit",
      "Packed BCD 0010 0000 0010 0110₂ (dua byte: 20h 26h) dan heksadesimal 07EAh, karena BCD mengodekan setiap digit desimal secara terpisah dalam 4 bit",
      "Packed BCD 0010 0000 0010 0110₂ (dua byte: 20h 26h) dan heksadesimal 07E2h, karena 2026 dianggap sama dengan 7 × 256 + 14 × 16 + 2",
      "Unpacked BCD 0010 0000 0010 0110₂ (satu byte per dua digit) dan heksadesimal 0FEAh, karena 2026 dianggap sama dengan 15 × 256 + 234"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nPacked BCD: 1 digit desimal = 4 bit. Biner murni: konversi nilai seutuhnya.\n\n📊 Langkah:\n1. BCD: 2 → 0010, 0 → 0000, 2 → 0010, 6 → 0110 → 0010 0000 0010 0110₂.\n2. Biner: 2026 = 7 × 256 (1792) + 234; 234 = EAh → 07EAh.\n   Cek: 7×256 + 14×16 + 10 = 1792 + 224 + 10 = 2026 ✓.\n\n🎯 Jawaban Akhir:\nPacked BCD 0010 0000 0010 0110₂ dan heksadesimal 07EAh."
  },

  // ==================== BAB 4: DIGITAL LOGIC (12 - 15) ====================
  {
    "id": "uas_aok_12",
    "topic": "Bab 4 · Penyederhanaan Karnaugh Map 4 Variabel",
    "question": "Sederhanakan fungsi Boolean berikut menggunakan Karnaugh Map 4 variabel:\n\nF(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)\n\nBentuk Sum-of-Products minimal yang BENAR beserta alasannya adalah...",
    "options": [
      "F = B ⊕ D; minterm 0, 2, 8, 10 dan 5, 7, 13, 15 masing-masing menunjukkan nilai B dan D yang selalu berbeda satu sama lain",
      "F = A'B'D' + ABD; grup sudut hanya mencakup baris A = 0, sedangkan grup tengah hanya mencakup baris A = 1 pada K-Map",
      "F = B'D' + BD + A'C; diperlukan suku tambahan A'C untuk menutup minterm 2 dan 7 yang belum tercakup oleh dua grup lainnya",
      "F = B'D' + BD (setara B XNOR D); minterm 0, 2, 8, 10 membentuk grup 4 sudut K-Map, sedangkan 5, 7, 13, 15 membentuk grup 4 di tengah"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nGrup sebesar mungkin (pangkat dua); sudut-sudut K-Map saling bertetangga.\n\n📊 Langkah:\n1. Minterm 0, 2, 8, 10 → B = 0, D = 0 di semua sel (A dan C berubah) → B'D'.\n2. Minterm 5, 7, 13, 15 → B = 1, D = 1 (A dan C berubah) → BD.\n3. F = B'D' + BD = B ⊙ D (XNOR).\n\n🎯 Jawaban Akhir:\nF = B'D' + BD."
  },
  {
    "id": "uas_aok_13",
    "topic": "Bab 4 · Penelusuran JK Flip-Flop",
    "question": "Sebuah JK flip-flop (aktif pada tepi naik clock) memiliki keadaan awal Q = 1. Pada lima tepi clock berikutnya, input (J, K) berturut-turut adalah:\n\n(0,1) → (1,1) → (1,0) → (1,1) → (0,0)\n\nBerapakah urutan nilai Q setelah setiap tepi clock?",
    "options": [
      "0 → 0 → 1 → 1 → 1, karena (1,1) dianggap kondisi terlarang sehingga Q tetap, sama seperti perilaku SR flip-flop",
      "0 → 1 → 1 → 0 → 0, karena (0,1) reset, (1,1) toggle, (1,0) set, (1,1) toggle, dan (0,0) mempertahankan keadaan",
      "1 → 0 → 1 → 0 → 1, karena setiap tepi clock selalu membalik Q tanpa memperhatikan nilai input J dan K",
      "0 → 1 → 0 → 1 → 1, karena (1,0) bertindak sebagai toggle dan (0,0) bertindak sebagai set pada JK flip-flop"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nTabel JK: 00 = hold, 01 = reset (0), 10 = set (1), 11 = toggle.\n\n📊 Penelusuran (awal Q = 1):\n1. (0,1) → 0\n2. (1,1) → toggle → 1\n3. (1,0) → 1\n4. (1,1) → toggle → 0\n5. (0,0) → tetap 0\n\n🎯 Jawaban Akhir:\n0 → 1 → 1 → 0 → 0."
  },
  {
    "id": "uas_aok_14",
    "topic": "Bab 4 · Implementasi Fungsi dengan Multiplexer",
    "question": "Fungsi F(A, B, C) = Σm(1, 2, 6, 7) akan diimplementasikan dengan sebuah multiplexer 4-ke-1. Variabel A dan B dipakai sebagai selector (A = MSB), sedangkan C, C', atau konstanta 0/1 dihubungkan ke input data I0–I3.\n\nKonfigurasi input data yang BENAR adalah...",
    "options": [
      "I0 = C' (hanya m0), I1 = C (hanya m3), I2 = 1 (m4 dan m5 ada), I3 = 0 (m6 dan m7 tidak ada)",
      "I0 = 1 (m0 dan m1 ada), I1 = C' (hanya m2), I2 = 0 (tidak ada minterm), I3 = C (hanya m7)",
      "I0 = C (hanya m1), I1 = C' (hanya m2), I2 = 0 (m4 dan m5 tidak ada), I3 = 1 (m6 dan m7 ada)",
      "I0 = C (hanya m1), I1 = C (hanya m3), I2 = 0 (tidak ada minterm), I3 = C' (hanya m6)"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nKelompokkan minterm per kombinasi selector AB, lalu lihat ketergantungan pada C.\n\n📊 Langkah:\n• AB = 00 (m0, m1): hanya m1 (C = 1) → I0 = C.\n• AB = 01 (m2, m3): hanya m2 (C = 0) → I1 = C'.\n• AB = 10 (m4, m5): tidak ada → I2 = 0.\n• AB = 11 (m6, m7): keduanya → I3 = 1.\n\n🎯 Jawaban Akhir:\nI0 = C, I1 = C', I2 = 0, I3 = 1."
  },
  {
    "id": "uas_aok_15",
    "topic": "Bab 4 · Merancang Pencacah MOD-10",
    "question": "Sebuah pencacah biner asinkron (ripple counter) 4-bit dengan output Q3Q2Q1Q0 (Q3 = MSB) akan diubah menjadi pencacah MOD-10 (decade counter) menggunakan input CLEAR aktif-rendah dan sebuah gerbang NAND.\n\nOutput manakah yang harus dihubungkan ke gerbang NAND, dan mengapa?",
    "options": [
      "Q3 dan Q0, karena keadaan 1001₂ (desimal 9) harus segera direset agar pencacah berhenti tepat di angka 9 sebelum clock berikutnya",
      "Q2 dan Q1, karena keadaan 0110₂ (desimal 6) adalah setengah dari modulus 10 sehingga cukup untuk memicu reset pencacah",
      "Q3, Q2, dan Q1, karena keadaan 1110₂ (desimal 14) adalah satu-satunya keadaan yang tidak pernah dipakai oleh pencacah MOD-10",
      "Q3 dan Q1, karena keadaan 1010₂ (desimal 10) adalah keadaan pertama di mana Q3 dan Q1 bernilai 1 bersamaan, sehingga NAND langsung mereset ke 0000"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nPencacah MOD-N direset saat mencapai keadaan N (keadaan tak terpakai pertama).\n\n📊 Langkah:\n1. MOD-10 berarti hitungan 0000–1001; keadaan 1010 (10) harus langsung direset.\n2. 1010 → Q3 = 1 dan Q1 = 1.\n3. Pada hitungan 0–9, Q3 dan Q1 tidak pernah sama-sama 1 (8 = 1000, 9 = 1001), jadi NAND(Q3, Q1) aman dipakai.\n\n🎯 Jawaban Akhir:\nQ3 dan Q1."
  },

  // ==================== BAB 5: STRUKTUR & FUNGSI PROSESOR (16 - 20) ====================
  {
    "id": "uas_aok_16",
    "topic": "Bab 5 · Waktu Eksekusi & Speedup Pipeline",
    "question": "Sebuah prosesor memakai pipeline 5 tahap dengan waktu tiap tahap τ = 2 ns. Prosesor tersebut mengeksekusi 100 instruksi tanpa hazard.\n\nBerapakah waktu total dengan pipeline, waktu tanpa pipeline, dan speedup-nya?",
    "code": "// Rumus Stallings:\n// T_pipeline = [k + (n - 1)] × τ\n// T_non-pipeline = n × k × τ\n// k = 5 tahap, n = 100 instruksi, τ = 2 ns",
    "options": [
      "Waktu pipeline = 100 × 2 ns = 200 ns; tanpa pipeline = 1.000 ns; speedup tepat 5,00 kali karena setiap siklus selalu menyelesaikan satu instruksi sejak awal",
      "Waktu pipeline = (5 × 100 − 1) × 2 ns = 998 ns; tanpa pipeline = 1.000 ns; speedup ≈ 1,00 kali karena setiap instruksi tetap melewati 5 tahap",
      "Waktu pipeline = (5 + 100) × 2 ns = 210 ns; tanpa pipeline = 1.000 ns; speedup ≈ 4,76 kali karena pipeline butuh satu siklus ekstra untuk pengosongan",
      "Waktu pipeline = (5 + 100 − 1) × 2 ns = 208 ns; tanpa pipeline = 100 × 5 × 2 ns = 1.000 ns; speedup ≈ 4,81 kali (mendekati k = 5 saat n sangat besar)"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nInstruksi pertama butuh k siklus; setiap instruksi berikutnya selesai 1 siklus kemudian.\n\n📊 Langkah:\n1. T_pipeline = (5 + 99) × 2 = 208 ns.\n2. T_non = 100 × 5 × 2 = 1.000 ns.\n3. Speedup = 1.000 / 208 ≈ 4,81 (batas teoretis = k = 5).\n\n🎯 Jawaban Akhir:\n208 ns; 1.000 ns; speedup ≈ 4,81 kali."
  },
  {
    "id": "uas_aok_17",
    "topic": "Bab 5 · CPI Efektif Akibat Branch Penalty",
    "question": "Sebuah pipeline 6 tahap memiliki CPI ideal 1. Dari seluruh instruksi, 20% adalah branch, dan 60% dari branch tersebut benar-benar diambil (taken). Setiap branch taken menimbulkan penalti 3 siklus (pipeline di-flush), sedangkan branch not-taken tidak menimbulkan penalti.\n\nBerapakah CPI efektif dan seberapa besar penurunan kinerjanya dibanding pipeline ideal?",
    "options": [
      "CPI efektif = 1 + (0,20 × 3) = 1,60; kinerja turun menjadi 62,5% dari ideal karena semua branch dianggap menimbulkan penalti flush",
      "CPI efektif = 1 + (0,20 × 0,60 × 3) = 1,36; kinerja turun menjadi ≈ 73,5% dari ideal (program berjalan 36% lebih lama)",
      "CPI efektif = 1 + (0,60 × 3) = 2,80; kinerja turun menjadi ≈ 35,7% dari ideal karena persentase taken dikali langsung dengan penalti",
      "CPI efektif = 1 + (0,20 × 0,40 × 3) = 1,24; kinerja turun menjadi ≈ 80,6% dari ideal karena hanya branch not-taken yang di-flush"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nCPI efektif = CPI ideal + (frekuensi branch × peluang taken × penalti).\n\n📊 Langkah:\n1. Frekuensi branch taken = 0,20 × 0,60 = 0,12.\n2. Siklus ekstra rata-rata = 0,12 × 3 = 0,36.\n3. CPI = 1,36 → throughput = 1 / 1,36 ≈ 73,5% dari ideal.\n\n🎯 Jawaban Akhir:\nCPI efektif = 1,36; kinerja ≈ 73,5% dari ideal."
  },
  {
    "id": "uas_aok_18",
    "topic": "Bab 5 · Siklus Instruksi dengan Indirect & Interrupt",
    "question": "Sebuah CPU mengeksekusi instruksi ADD yang memakai indirect addressing. Ketika instruksi tersebut sedang dieksekusi, sebuah perangkat I/O mengirim sinyal interupsi dan interupsi dalam keadaan enabled.\n\nUrutan sub-siklus dan aliran data yang BENAR adalah...",
    "options": [
      "Fetch → Execute → Indirect → Interrupt; pada siklus interrupt, isi IR disimpan ke stack lalu CPU langsung melompat ke ISR tanpa perlu menyimpan isi PC",
      "Fetch → Interrupt → Indirect → Execute; CPU segera menghentikan instruksi ADD di tengah eksekusi untuk melayani interupsi, lalu mengulang instruksi dari awal",
      "Fetch → Indirect → Interrupt → Execute; pada siklus interrupt, isi MAR disalin ke PC agar instruksi ADD dapat dilanjutkan setelah ISR selesai dijalankan",
      "Fetch → Indirect (ambil alamat efektif operan) → Execute → Interrupt; pada siklus interrupt, isi PC disimpan ke memori melalui MBR lalu PC dimuat dengan alamat awal ISR"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nInterupsi hanya diperiksa di AKHIR siklus instruksi, setelah execute selesai.\n\n📊 Langkah:\n1. Fetch: ambil instruksi.\n2. Indirect: ambil alamat efektif operan dari memori.\n3. Execute: jalankan ADD.\n4. Interrupt: MBR ← PC, MAR ← alamat penyimpanan, simpan ke memori; PC ← alamat ISR.\n\n🎯 Jawaban Akhir:\nFetch → Indirect → Execute → Interrupt (PC disimpan, lalu PC ← alamat ISR)."
  },
  {
    "id": "uas_aok_19",
    "topic": "Bab 5 · Prediksi Branch 1-bit vs 2-bit",
    "question": "Sebuah loop menghasilkan pola keluaran branch berikut (T = taken, N = not taken):\n\nT T T N T T T N\n\nBandingkan prediktor 1-bit (awal: prediksi taken) dengan prediktor 2-bit saturating counter (awal: strongly taken). Berapa jumlah salah prediksi (misprediction) masing-masing?",
    "options": [
      "Prediktor 1-bit salah 2 kali (akurasi 75%), sedangkan prediktor 2-bit salah 4 kali (akurasi 50%), karena prediktor 2-bit lebih lambat beradaptasi terhadap perubahan pola",
      "Prediktor 1-bit salah 4 kali (akurasi 50%), sedangkan prediktor 2-bit hanya salah 2 kali (akurasi 75%), karena prediktor 2-bit butuh dua kesalahan berturut-turut untuk membalik prediksi",
      "Kedua prediktor sama-sama salah 2 kali (akurasi 75%), karena kesalahan hanya terjadi pada setiap keluaran N di akhir iterasi loop tanpa efek susulan",
      "Prediktor 1-bit salah 3 kali (akurasi 62,5%), sedangkan prediktor 2-bit salah 1 kali (akurasi 87,5%), karena prediktor 2-bit mengingat seluruh riwayat loop"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\n1-bit: prediksi = hasil terakhir. 2-bit: butuh 2 kesalahan beruntun untuk berubah arah.\n\n📊 1-bit (awal T):\nT✓ T✓ T✓ N✗(→N) T✗(→T) T✓ T✓ N✗ → 4 salah (50%).\n\n📊 2-bit (awal 11 strongly taken):\nT✓ T✓ T✓ N✗(→10) T✓(→11) T✓ T✓ N✗ → 2 salah (75%).\n\n🎯 Jawaban Akhir:\n1-bit salah 4 kali; 2-bit salah 2 kali."
  },
  {
    "id": "uas_aok_20",
    "topic": "Bab 5 · Klasifikasi Register CPU",
    "question": "Stallings membagi register CPU menjadi dua kelompok besar: user-visible registers dan control & status registers.\n\nKlasifikasi manakah yang PALING TEPAT?",
    "options": [
      "User-visible: PC, IR, MAR, dan MBR karena dapat dibaca langsung oleh programmer bahasa mesin; control & status: general-purpose register, stack pointer, dan PSW",
      "User-visible: general-purpose register, data register, address register (segment, index, stack pointer), dan condition codes; control & status: PC, IR, MAR, MBR, dan PSW",
      "User-visible: hanya general-purpose register; control & status: data register, address register, condition codes, PC, IR, MAR, MBR, dan PSW",
      "User-visible: general-purpose register, MAR, dan MBR; control & status: PC, IR, index register, stack pointer, dan condition codes"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\n• User-visible: dapat direferensikan programmer lewat instruksi mesin (general-purpose, data, address, condition codes).\n• Control & status: mengendalikan operasi CPU, umumnya tidak terlihat (PC, IR, MAR, MBR, PSW).\n\n🎯 Jawaban Akhir:\nUser-visible: GPR, data, address register, condition codes; control & status: PC, IR, MAR, MBR, PSW."
  },

  // ==================== BAB 6: CACHE & MEMORY (21 - 26) ====================
  {
    "id": "uas_aok_21",
    "topic": "Bab 6 · Pemetaan Direct Mapping",
    "question": "Sebuah sistem memiliki memori utama 16 MB (alamat 24-bit), cache 64 KB, dan ukuran blok 4 byte dengan pemetaan direct mapping.\n\nBagaimana pembagian field untuk alamat memori 16339Ch?",
    "options": [
      "Tag = 16h (8 bit), Line = 339Ch (14 bit), Word = 0 (2 bit); nomor line diambil langsung dari 4 digit heksadesimal terakhir alamat memori",
      "Tag = 163h (12 bit), Line = 39Ch (10 bit), Word = 0 (2 bit); tag diperbesar karena cache 64 KB dianggap hanya memiliki 1.024 line",
      "Tag = 16h (8 bit), Line = 0CE7h (14 bit), Word = 0 (2 bit); blok tersebut hanya dapat ditempatkan di line 0CE7h pada cache",
      "Tag = 16h (8 bit), Line = 0CE7h (14 bit), Word = 3 (2 bit); word offset diambil dari digit heksadesimal C yang bernilai 1100₂"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nWord = log₂(ukuran blok); Line = log₂(jumlah line); Tag = sisa bit.\n\n📊 Langkah:\n1. Word = log₂4 = 2 bit.\n2. Jumlah line = 64 KB / 4 B = 16K = 2¹⁴ → 14 bit.\n3. Tag = 24 − 14 − 2 = 8 bit.\n4. 16339Ch = 0001 0110 | 0011 0011 1001 11 | 00\n   Tag = 16h, Line = 00 1100 1110 0111₂ = 0CE7h, Word = 0.\n\n🎯 Jawaban Akhir:\nTag = 16h, Line = 0CE7h, Word = 0."
  },
  {
    "id": "uas_aok_22",
    "topic": "Bab 6 · Penelusuran Hit/Miss Tiga Jenis Pemetaan",
    "question": "Sebuah cache kecil berkapasitas 4 blok menerima urutan akses alamat blok memori berikut (cache awalnya kosong):\n\n0, 8, 0, 6, 8\n\nBandingkan jumlah miss untuk tiga organisasi: (1) direct mapped 4 line, (2) 2-way set associative (2 set) dengan LRU, dan (3) fully associative dengan LRU.",
    "options": [
      "Direct mapped = 3 miss; 2-way set associative = 4 miss; fully associative = 5 miss, karena makin tinggi asosiativitas makin lama waktu pencarian tag",
      "Direct mapped = 5 miss; 2-way set associative = 5 miss; fully associative = 3 miss, karena semua blok pada contoh ini jatuh ke set yang sama",
      "Direct mapped = 4 miss; 2-way set associative = 3 miss; fully associative = 3 miss, karena blok 6 menempati line yang berbeda dari blok 0 dan 8",
      "Direct mapped = 5 miss (blok 0 dan 8 saling mengusir di line 0); 2-way set associative = 4 miss; fully associative = 3 miss"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nDirect: line = blok mod 4. 2-way: set = blok mod 2. Fully: bebas di mana saja.\n\n📊 Direct mapped (0→L0, 8→L0, 6→L2):\n0 M, 8 M (usir 0), 0 M (usir 8), 6 M, 8 M (usir 0) → 5 miss.\n\n📊 2-way (semua jatuh ke set 0):\n0 M [0], 8 M [0,8], 0 H, 6 M (usir LRU 8) [0,6], 8 M (usir LRU 0) → 4 miss.\n\n📊 Fully associative:\n0 M, 8 M, 0 H, 6 M, 8 H → 3 miss.\n\n🎯 Jawaban Akhir:\n5, 4, dan 3 miss."
  },
  {
    "id": "uas_aok_23",
    "topic": "Bab 6 · AMAT Cache Dua Tingkat",
    "question": "Sebuah sistem memiliki dua tingkat cache:\n• L1: hit time 1 ns, miss rate 5%\n• L2: hit time 10 ns, local miss rate 20%\n• Memori utama: waktu akses 100 ns\n\nBerapakah Average Memory Access Time (AMAT) dan miss rate global L2?",
    "options": [
      "AMAT = 1 + 0,05 × 10 + 0,20 × 100 = 21,5 ns; miss rate global L2 = 20% dari seluruh akses memori yang dilakukan CPU",
      "AMAT = 1 + 0,05 × (10 + 0,20 × 100) = 2,5 ns; miss rate global L2 = 0,05 × 0,20 = 1% dari seluruh akses memori",
      "AMAT = 1 + 0,05 × (10 + 100) = 6,5 ns; miss rate global L2 = 5% dari seluruh akses memori karena sama dengan miss rate L1",
      "AMAT = 0,95 × 1 + 0,05 × 10 = 1,45 ns; miss rate global L2 = 0,25% dari seluruh akses karena memori utama tidak dihitung"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nAMAT = Hit_L1 + Miss_L1 × (Hit_L2 + Miss_L2(local) × T_mem).\n\n📊 Langkah:\n1. Penalti L1 = 10 + 0,20 × 100 = 30 ns.\n2. AMAT = 1 + 0,05 × 30 = 2,5 ns.\n3. Miss rate global L2 = 0,05 × 0,20 = 0,01 = 1%.\n\n🎯 Jawaban Akhir:\nAMAT = 2,5 ns; miss rate global L2 = 1%."
  },
  {
    "id": "uas_aok_24",
    "topic": "Bab 6 · Syndrome Word Kode Hamming",
    "question": "Data 8-bit 00111001 disimpan bersama 4 bit cek Hamming (C8C4C2C1 = 0111). Saat dibaca kembali, data menjadi 00111101, sedangkan bit cek tidak berubah.\n\nBerapakah syndrome word dan bit mana yang rusak?",
    "code": "// 12-bit Hamming: bit cek di posisi 1, 2, 4, 8\n// Posisi : 12 11 10  9 |  8 |  7  6  5 |  4 |  3 |  2  1\n// Isi    : D8 D7 D6 D5 | C8 | D4 D3 D2 | C4 | D1 | C2 C1\n// Data ditulis : 0011 1001  -> C8C4C2C1 = 0111\n// Data dibaca  : 0011 1101",
    "options": [
      "Syndrome = 0001₂ (desimal 1), menunjukkan bit cek C1 yang rusak sehingga data sebenarnya tetap benar dan cukup diabaikan",
      "Syndrome = 0110₂ (desimal 6), menunjukkan bit data D6 karena nomor syndrome langsung sama dengan indeks bit data",
      "Syndrome = 1001₂ (desimal 9), menunjukkan posisi bit 9 yaitu bit data D5 yang berubah dari 1 menjadi 0 saat dibaca",
      "Syndrome = 0110₂ (desimal 6), menunjukkan posisi bit 6 yaitu bit data D3 yang terbalik dari 0 menjadi 1"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nSyndrome = cek tersimpan ⊕ cek hasil hitung ulang; nilainya = posisi bit yang rusak.\n\n📊 Langkah (data dibaca: D1=1, D2=0, D3=1, D4=1, D5=1, D6=1, D7=0, D8=0):\n• C1 = D1⊕D2⊕D4⊕D5⊕D7 = 1⊕0⊕1⊕1⊕0 = 1\n• C2 = D1⊕D3⊕D4⊕D6⊕D7 = 1⊕1⊕1⊕1⊕0 = 0\n• C4 = D2⊕D3⊕D4⊕D8 = 0⊕1⊕1⊕0 = 0\n• C8 = D5⊕D6⊕D7⊕D8 = 1⊕1⊕0⊕0 = 0\nCek baru = 0001. Syndrome = 0111 ⊕ 0001 = 0110 = 6 → posisi 6 = D3.\n\n🎯 Jawaban Akhir:\nSyndrome 0110₂, bit D3 rusak."
  },
  {
    "id": "uas_aok_25",
    "topic": "Bab 6 · Desain Modul Memori dari Chip DRAM",
    "question": "Sebuah sistem membutuhkan memori utama 1 MB dengan lebar word 8 bit. Tersedia chip DRAM berukuran 256K × 1 bit yang alamat baris dan kolomnya di-multipleks (RAS/CAS).\n\nBerapa jumlah chip yang dibutuhkan, berapa pin alamat pada setiap chip, dan bagaimana bit alamat sisanya dipakai?",
    "options": [
      "8 chip (1 bank × 8 chip); 18 pin alamat per chip karena tiap chip menampung 256K lokasi; 2 bit alamat teratas tidak dipakai karena kapasitas sudah mencukupi",
      "32 chip (4 bank × 8 chip); 18 pin alamat per chip karena RAS dan CAS dikirim bersamaan; 2 bit alamat teratas dipakai sebagai sinyal refresh",
      "4 chip (4 bank × 1 chip); 9 pin alamat per chip; 2 bit alamat teratas memilih bank, karena satu chip 256K × 1 sudah menyediakan word 8 bit",
      "32 chip (4 bank × 8 chip); 9 pin alamat per chip karena 18 bit alamat dikirim bergantian sebagai baris dan kolom; 2 bit alamat teratas didekode untuk memilih 1 dari 4 bank"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nJumlah chip = kapasitas total / kapasitas chip. Multipleks RAS/CAS membagi dua jumlah pin alamat.\n\n📊 Langkah:\n1. 1M × 8 / (256K × 1) = 4 × 8 = 32 chip (8 chip per bank untuk 8 bit, 4 bank).\n2. 256K = 2¹⁸ → 18 bit alamat → 9 pin (baris + kolom bergantian).\n3. 1 MB = 2²⁰ → 20 bit; 2 bit teratas → decoder 2-ke-4 pemilih bank.\n\n🎯 Jawaban Akhir:\n32 chip, 9 pin alamat, 2 bit teratas memilih bank."
  },
  {
    "id": "uas_aok_26",
    "topic": "Bab 6 · Lalu Lintas Memori Write-Through vs Write-Back",
    "question": "Sebuah program menulis ke word yang sama (4 byte) di dalam satu blok cache sebanyak 50 kali sebelum blok tersebut dikeluarkan (evicted). Ukuran blok cache adalah 64 byte dan semua penulisan mengalami cache hit.\n\nBerapa total lalu lintas penulisan ke memori utama untuk kebijakan write-through dan write-back?",
    "options": [
      "Write-through: 64 byte (blok ditulis sekali saat eviction); write-back: 50 × 4 = 200 byte (setiap penulisan menandai dirty bit dan menulis ke memori)",
      "Write-through: 50 × 64 = 3.200 byte (setiap penulisan menyalin satu blok penuh); write-back: 4 byte (hanya word terakhir yang ditulis ke memori)",
      "Write-through: 50 × 4 = 200 byte (setiap penulisan diteruskan ke memori); write-back: 64 byte (satu kali penulisan blok dirty saat eviction)",
      "Write-through: 200 byte; write-back: 0 byte, karena blok dengan dirty bit tidak perlu disalin ke memori utama saat dikeluarkan dari cache"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\n• Write-through: setiap write diteruskan ke memori.\n• Write-back: hanya blok dirty yang ditulis utuh saat diganti.\n\n📊 Langkah:\n1. WT = 50 × 4 byte = 200 byte.\n2. WB = 1 × 64 byte = 64 byte (blok dirty ditulis sekali).\n\n🎯 Jawaban Akhir:\nWrite-through 200 byte; write-back 64 byte."
  },

  // ==================== BAB 7: MEMORI EKSTERNAL (27 - 30) ====================
  {
    "id": "uas_aok_27",
    "topic": "Bab 7 · Waktu Baca Disk Sekuensial vs Acak",
    "question": "Sebuah hard disk berputar pada 7.200 rpm dengan rata-rata seek time 4 ms. Setiap track berisi 500 sektor @ 512 byte. Sebuah file berukuran 2.500 sektor akan dibaca.\n\nBandingkan waktu baca jika file tersimpan sekuensial pada 5 track bersebelahan (seek antar-track diabaikan) dengan jika 2.500 sektor tersebut tersebar acak.",
    "code": "// 1 putaran = 60 / 7200 s = 8,33 ms\n// Rata-rata rotational latency = 1/2 putaran = 4,17 ms\n// Transfer 1 sektor = 8,33 ms / 500 = 0,0167 ms",
    "options": [
      "Sekuensial ≈ 41,7 ms (5 putaran penuh × 8,33 ms), sedangkan acak ≈ 10,4 detik (2.500 × 4,17 ms), karena seek time hanya dihitung sekali untuk seluruh file",
      "Sekuensial ≈ 66,5 ms (16,5 ms untuk track pertama + 4 × 12,5 ms), sedangkan acak ≈ 20,46 detik (2.500 × 8,18 ms), karena setiap sektor acak menanggung seek dan rotational latency",
      "Sekuensial ≈ 66,5 ms, sedangkan acak juga ≈ 66,5 ms, karena total data yang dibaca sama sehingga pola penyimpanan file tidak berpengaruh pada waktu baca",
      "Sekuensial ≈ 20,5 ms (4 ms seek + 4,17 ms latency + 12,5 ms transfer), sedangkan acak ≈ 20,46 detik, karena seluruh 5 track dibaca dalam satu putaran"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nT_akses = seek + rotational latency + transfer.\n\n📊 Sekuensial:\n• Track pertama: 4 + 4,17 + 8,33 = 16,5 ms.\n• 4 track berikutnya (tanpa seek): 4 × (4,17 + 8,33) = 4 × 12,5 = 50 ms.\n• Total ≈ 66,5 ms.\n\n📊 Acak:\n• Per sektor: 4 + 4,17 + 0,0167 ≈ 8,18 ms.\n• 2.500 × 8,18 ms ≈ 20,46 detik.\n\n🎯 Jawaban Akhir:\nSekuensial ≈ 66,5 ms; acak ≈ 20,46 detik."
  },
  {
    "id": "uas_aok_28",
    "topic": "Bab 7 · Kapasitas Efektif & Toleransi RAID",
    "question": "Sebuah server memiliki 6 disk identik masing-masing berkapasitas 2 TB.\n\nBerapa kapasitas efektif (usable) dan toleransi kegagalan disk untuk konfigurasi RAID 0, RAID 5, RAID 6, dan RAID 1/10 (mirroring berpasangan)?",
    "options": [
      "RAID 0 = 12 TB (tahan 1 disk gagal), RAID 5 = 8 TB (tahan 2 disk gagal), RAID 6 = 6 TB (tahan 3 disk gagal), RAID 1/10 = 10 TB (tanpa toleransi)",
      "RAID 0 = 6 TB (tanpa toleransi), RAID 5 = 10 TB (tahan 1 disk gagal), RAID 6 = 10 TB (tahan 2 disk gagal), RAID 1/10 = 12 TB (tahan 1 disk gagal)",
      "RAID 0 = 12 TB (tanpa toleransi), RAID 5 = 10 TB (tahan 2 disk gagal), RAID 6 = 8 TB (tahan 1 disk gagal), RAID 1/10 = 6 TB (tanpa toleransi)",
      "RAID 0 = 12 TB (tanpa toleransi), RAID 5 = 10 TB (tahan 1 disk gagal), RAID 6 = 8 TB (tahan 2 disk gagal), RAID 1/10 = 6 TB (tahan minimal 1 disk gagal)"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\n• RAID 0: N × kapasitas, tanpa redundansi.\n• RAID 5: (N − 1) × kapasitas, tahan 1 disk.\n• RAID 6: (N − 2) × kapasitas, tahan 2 disk.\n• RAID 1/10: N/2 × kapasitas, tahan minimal 1 disk (1 per pasangan mirror).\n\n📊 Dengan N = 6, 2 TB:\nRAID 0 = 12 TB; RAID 5 = 10 TB; RAID 6 = 8 TB; RAID 1/10 = 6 TB.\n\n🎯 Jawaban Akhir:\n12 TB, 10 TB, 8 TB, dan 6 TB dengan toleransi 0, 1, 2, dan minimal 1 disk."
  },
  {
    "id": "uas_aok_29",
    "topic": "Bab 7 · Small Write Penalty RAID 4 vs RAID 5",
    "question": "Perhatikan pernyataan berikut tentang operasi penulisan kecil (small write) pada RAID 4 dan RAID 5:\n\nI. Satu small write membutuhkan 2 pembacaan (data lama dan paritas lama) serta 2 penulisan (data baru dan paritas baru).\nII. Paritas baru dapat dihitung dengan rumus P_baru = P_lama ⊕ D_lama ⊕ D_baru.\nIII. Pada RAID 4, disk paritas khusus menjadi bottleneck karena setiap penulisan harus mengakses disk paritas yang sama.\nIV. RAID 5 menghilangkan kebutuhan membaca paritas lama karena paritas sudah disebar ke semua disk.\n\nPernyataan yang BENAR adalah...",
    "options": [
      "Hanya pernyataan I, II, dan III yang benar",
      "Hanya pernyataan II dan IV yang benar",
      "Hanya pernyataan I, III, dan IV yang benar",
      "Semua pernyataan (I, II, III, dan IV) benar"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat:\nSmall write pada RAID berbasis paritas = read-modify-write (4 operasi I/O).\n\n📊 Analisis:\n• I benar: baca D_lama & P_lama, tulis D_baru & P_baru.\n• II benar: perubahan paritas = XOR data lama dan baru.\n• III benar: semua penulisan menyentuh satu disk paritas.\n• IV salah: RAID 5 hanya menyebar beban paritas; paritas lama tetap harus dibaca.\n\n🎯 Jawaban Akhir:\nHanya pernyataan I, II, dan III yang benar."
  },
  {
    "id": "uas_aok_30",
    "topic": "Bab 7 · Karakteristik SSD Berbasis NAND Flash",
    "question": "Perhatikan pernyataan berikut tentang Solid State Drive (SSD) berbasis NAND flash:\n\nI. Data dibaca dan ditulis per page, tetapi penghapusan (erase) dilakukan per block yang berisi banyak page.\nII. SSD dapat menimpa page yang sudah berisi data secara langsung tanpa perlu menghapus block terlebih dahulu.\nIII. Wear leveling menyebarkan siklus tulis ke seluruh block agar umur sel flash merata.\nIV. Write amplification terjadi ketika satu penulisan logis memicu beberapa penulisan fisik akibat garbage collection.\n\nPernyataan yang BENAR adalah...",
    "options": [
      "Hanya pernyataan I dan II yang benar",
      "Hanya pernyataan I, III, dan IV yang benar",
      "Hanya pernyataan II, III, dan IV yang benar",
      "Semua pernyataan (I, II, III, dan IV) benar"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nFlash tidak bisa overwrite: page harus berada di block yang sudah dihapus.\n\n📊 Analisis:\n• I benar.\n• II salah: page lama ditandai invalid, data baru ditulis ke page kosong; block dihapus kemudian.\n• III benar.\n• IV benar.\n\n🎯 Jawaban Akhir:\nHanya pernyataan I, III, dan IV yang benar."
  },

  // ==================== BAB 9: UNIT INPUT/OUTPUT (31 - 34) ====================
  {
    "id": "uas_aok_31",
    "topic": "Bab 9 · Beban CPU Interrupt-Driven I/O vs DMA",
    "question": "Sebuah perangkat I/O mengirim data dengan laju 2 MB/s ke prosesor ber-clock 1 GHz (gunakan 1 MB = 10⁶ byte).\n• Interrupt-driven I/O: setiap interupsi memindahkan 4 byte dan memakan 500 siklus CPU.\n• DMA: setiap transfer blok berukuran 8 KB (8.000 byte) dan memakan 1.000 siklus CPU untuk inisialisasi serta interupsi selesai.\n\nBerapa persen waktu CPU yang terpakai untuk melayani perangkat pada masing-masing teknik?",
    "options": [
      "Interrupt-driven = 50% (1.000.000 interupsi/detik × 500 siklus), sedangkan DMA ≈ 0,05% (500 blok/detik × 1.000 siklus)",
      "Interrupt-driven = 25% (500.000 interupsi/detik × 500 siklus), sedangkan DMA = 2,5% karena DMA tetap menginterupsi CPU untuk setiap word",
      "Interrupt-driven = 25% (500.000 interupsi/detik × 500 siklus), sedangkan DMA ≈ 0,025% (250 blok/detik × 1.000 siklus)",
      "Interrupt-driven = 12,5% (250.000 interupsi/detik × 500 siklus), sedangkan DMA ≈ 0,0125% (125 blok/detik × 1.000 siklus)"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nBeban CPU = (kejadian per detik × siklus per kejadian) / frekuensi clock.\n\n📊 Interrupt-driven:\n• 2.000.000 / 4 = 500.000 interupsi/detik.\n• 500.000 × 500 = 2,5 × 10⁸ siklus → 25% dari 10⁹.\n\n📊 DMA:\n• 2.000.000 / 8.000 = 250 blok/detik.\n• 250 × 1.000 = 250.000 siklus → 0,025%.\n\n🎯 Jawaban Akhir:\nInterrupt-driven 25%; DMA ≈ 0,025%."
  },
  {
    "id": "uas_aok_32",
    "topic": "Bab 9 · Prioritas Interupsi pada Daisy Chain",
    "question": "Empat modul I/O (D1, D2, D3, D4) dihubungkan secara daisy chain, dengan D1 paling dekat ke CPU. Pada saat yang sama, D2 dan D4 mengirim permintaan interupsi.\n\nApa yang terjadi ketika CPU mengirim sinyal INTA (interrupt acknowledge)?",
    "options": [
      "INTA dikirim serentak ke D2 dan D4; keduanya menaruh vektor interupsi secara bersamaan dan CPU memilih vektor bernilai lebih besar sebagai prioritas tertinggi",
      "INTA merambat dari D4 ke D1; D4 dilayani lebih dulu karena perangkat terjauh dari CPU selalu memiliki prioritas tertinggi agar tidak mengalami starvation",
      "CPU menjalankan software poll ke setiap modul satu per satu karena daisy chain tidak dapat menangani lebih dari satu permintaan interupsi pada waktu bersamaan",
      "INTA merambat dari D1 ke D2; D2 menahan sinyal tersebut dan menaruh vektor interupsinya di bus data sehingga D4 harus menunggu; prioritas ditentukan posisi fisik dan perangkat terjauh berisiko starvation"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nDaisy chain = hardware poll: INTA diteruskan berantai dari modul terdekat CPU.\n\n📊 Langkah:\n1. INTA masuk ke D1 (tidak meminta) → diteruskan ke D2.\n2. D2 meminta → menahan INTA dan menaruh vektor di bus data.\n3. D4 tidak menerima INTA dan harus menunggu giliran.\n4. Konsekuensi: prioritas statis berdasarkan posisi; modul terjauh bisa terus tertunda (starvation).\n\n🎯 Jawaban Akhir:\nD2 dilayani lebih dulu; D4 menunggu karena prioritas ditentukan posisi fisik."
  },
  {
    "id": "uas_aok_33",
    "topic": "Bab 9 · Memory-Mapped I/O vs Isolated I/O",
    "question": "Sebuah prosesor memiliki 16 jalur alamat (ruang alamat 64K lokasi). Sistem tersebut membutuhkan 1K alamat untuk register perangkat I/O.\n\nBandingkan kapasitas memori yang dapat dialamati dan jenis instruksi yang dipakai pada memory-mapped I/O dan isolated I/O.",
    "options": [
      "Memory-mapped I/O: memori tetap 64K lokasi dan I/O diakses dengan IN/OUT; isolated I/O: memori tersisa 63K lokasi dan I/O diakses dengan LOAD/STORE biasa",
      "Memory-mapped I/O: memori tersisa 63K lokasi dan I/O diakses dengan LOAD/STORE biasa; isolated I/O: memori tetap 64K lokasi dan I/O diakses dengan instruksi khusus IN/OUT melalui sinyal kontrol terpisah",
      "Memory-mapped I/O: memori tersisa 63K lokasi dan I/O diakses dengan IN/OUT; isolated I/O: memori tersisa 63K lokasi dan I/O diakses dengan LOAD/STORE biasa",
      "Memory-mapped I/O dan isolated I/O sama-sama menyisakan 63K lokasi memori, karena register perangkat I/O selalu memakan ruang alamat memori utama"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\n• Memory-mapped: memori dan I/O berbagi satu ruang alamat → instruksi memori biasa.\n• Isolated: ruang alamat I/O terpisah (dibedakan oleh sinyal kontrol) → instruksi IN/OUT.\n\n📊 Langkah:\n1. Memory-mapped: 64K − 1K = 63K lokasi untuk memori.\n2. Isolated: memori tetap 64K, I/O punya ruang sendiri.\n\n🎯 Jawaban Akhir:\nMemory-mapped: 63K + LOAD/STORE; isolated: 64K + IN/OUT."
  },
  {
    "id": "uas_aok_34",
    "topic": "Bab 9 · Konfigurasi DMA & Titik Penyelaan CPU",
    "question": "Pada DMA, terdapat tiga pilihan organisasi: (1) single-bus detached DMA, (2) single-bus integrated DMA–I/O, dan (3) I/O bus terpisah. Selain itu, DMA dapat menghentikan CPU sementara pada titik tertentu dalam siklus instruksi.\n\nPernyataan manakah yang PALING TEPAT?",
    "options": [
      "Pada ketiga konfigurasi, setiap transfer word selalu memakai bus sistem dua kali; DMA hanya dapat menyela CPU di akhir siklus instruksi, sama seperti interupsi biasa",
      "Pada single-bus detached DMA setiap transfer word memakai bus sistem satu kali; pada konfigurasi (3) memakai dua kali karena data harus melewati I/O bus terlebih dahulu",
      "Pada single-bus detached DMA setiap transfer word memakai bus sistem dua kali (I/O → DMA, lalu DMA → memori); pada konfigurasi (2) dan (3) cukup satu kali. DMA dapat menyela CPU setelah setiap siklus bus, bukan hanya di akhir instruksi",
      "Pada konfigurasi (2) setiap transfer word memakai bus tiga kali; DMA menyela CPU dengan cara menyimpan konteks seluruh register CPU ke stack seperti rutin interupsi"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nCycle stealing: DMA mengambil alih bus selama satu siklus bus; CPU tidak perlu menyimpan konteks.\n\n📊 Analisis:\n• Detached: data melewati bus sistem 2 kali (I/O→DMA, DMA→memori).\n• Integrated / I/O bus terpisah: jalur I/O–DMA tidak memakai bus sistem → 1 kali.\n• Titik penyelaan DMA: setelah setiap siklus bus (fetch, decode, operand, execute, store), berbeda dengan interupsi yang hanya di akhir instruksi.\n\n🎯 Jawaban Akhir:\nDetached = 2× bus, konfigurasi (2) dan (3) = 1×; DMA menyela setelah tiap siklus bus."
  },

  // ==================== BAB 10: SISTEM OPERASI (35 - 38) ====================
  {
    "id": "uas_aok_35",
    "topic": "Bab 10 · Translasi Alamat Paging & Ukuran Page Table",
    "question": "Sebuah sistem memori virtual memakai alamat logis 32-bit, ukuran page 4 KB, dan setiap entri page table berukuran 4 byte. Untuk sebuah proses, entri page table nomor 00403h berisi nomor frame fisik 1F2h.\n\nBerapakah alamat fisik dari alamat logis 00403A7Ch, dan berapa ukuran page table satu tingkat untuk proses tersebut?",
    "options": [
      "Alamat fisik 001F2000h (offset diabaikan karena page selalu dimulai dari awal frame); page table berisi 2¹² entri × 4 byte = 16 KB",
      "Alamat fisik 1F2403A7h (nomor frame diletakkan di depan seluruh alamat logis); page table berisi 2²⁰ entri × 4 byte = 4 MB",
      "Alamat fisik 00403A7Ch (alamat logis sama dengan alamat fisik bila page ditemukan); page table berisi 2²⁰ entri × 1 byte = 1 MB",
      "Alamat fisik 001F2A7Ch (frame 1F2h digabung dengan offset A7Ch); page table berisi 2²⁰ entri × 4 byte = 4 MB"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nAlamat logis = [page number | offset]; alamat fisik = [frame number | offset].\n\n📊 Langkah:\n1. Page 4 KB = 2¹² → offset 12 bit (3 digit heksa); page number 20 bit.\n2. 00403A7Ch → page = 00403h, offset = A7Ch.\n3. Frame 1F2h → alamat fisik = 1F2h || A7Ch = 001F2A7Ch.\n4. Jumlah entri = 2²⁰; ukuran = 2²⁰ × 4 B = 4 MB.\n\n🎯 Jawaban Akhir:\n001F2A7Ch; page table 4 MB."
  },
  {
    "id": "uas_aok_36",
    "topic": "Bab 10 · Page Replacement FIFO, LRU, dan Optimal",
    "question": "Sebuah proses memiliki 3 frame fisik (awal kosong) dan reference string page berikut:\n\n7, 0, 1, 2, 0, 3, 0, 4, 2, 3\n\nBerapa jumlah page fault untuk algoritma FIFO, LRU, dan Optimal?",
    "options": [
      "FIFO = 8 fault, LRU = 9 fault, dan Optimal = 6 fault; LRU lebih buruk karena harus mencatat waktu akses setiap page di dalam memori",
      "FIFO = 9 fault, LRU = 7 fault, dan Optimal = 5 fault; Optimal hanya mengalami fault ketika frame fisik masih dalam keadaan kosong",
      "FIFO = 9 fault, LRU = 8 fault, dan Optimal = 6 fault; Optimal menjadi batas bawah karena selalu mengganti page yang paling lama tidak akan dipakai lagi",
      "FIFO = 10 fault, LRU = 8 fault, dan Optimal = 7 fault; FIFO mengalami fault pada setiap referensi setelah seluruh frame terisi penuh"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nFIFO: ganti page tertua. LRU: ganti page yang paling lama tidak dipakai. Optimal: ganti page yang paling lama tidak akan dipakai.\n\n📊 FIFO:\n7 0 1 (3F) → 2 ganti 7 → 0 hit → 3 ganti 0 → 0 ganti 1 → 4 ganti 2 → 2 ganti 3 → 3 ganti 0 = 9 fault.\n\n📊 LRU:\n7 0 1 (3F) → 2 ganti 7 → 0 hit → 3 ganti 1 → 0 hit → 4 ganti 2 → 2 ganti 3 → 3 ganti 0 = 8 fault.\n\n📊 Optimal:\n7 0 1 (3F) → 2 ganti 7 → 0 hit → 3 ganti 1 → 0 hit → 4 ganti 0 → 2 hit → 3 hit = 6 fault.\n\n🎯 Jawaban Akhir:\nFIFO 9, LRU 8, Optimal 6."
  },
  {
    "id": "uas_aok_37",
    "topic": "Bab 10 · EAT dengan Page Fault",
    "question": "Waktu akses memori utama adalah 100 ns dan waktu layanan page fault (termasuk akses disk) adalah 8 ms. Abaikan pengaruh TLB.\n\nJika page fault terjadi sekali setiap 1.000 akses, berapa Effective Access Time (EAT)? Dan berapa batas maksimum laju page fault agar penurunan kinerja tidak lebih dari 10%?",
    "code": "// EAT = (1 - p) × t_mem + p × t_fault\n// t_mem = 100 ns, t_fault = 8 ms = 8.000.000 ns",
    "options": [
      "EAT ≈ 108 ns (hanya 8% lebih lambat); agar penurunan ≤ 10%, laju page fault cukup kurang dari 1 × 10⁻³ (1 fault per 1.000 akses)",
      "EAT ≈ 8.100 ns (sekitar 81 kali lebih lambat); agar penurunan ≤ 10%, laju page fault harus kurang dari ≈ 1,25 × 10⁻⁶ (sekitar 1 fault per 800.000 akses)",
      "EAT ≈ 8.000.100 ns (sekitar 80.000 kali lebih lambat); agar penurunan ≤ 10%, laju page fault harus kurang dari 1 × 10⁻⁹",
      "EAT ≈ 8.100 ns (sekitar 81 kali lebih lambat); agar penurunan ≤ 10%, laju page fault harus kurang dari ≈ 1,25 × 10⁻⁴ (sekitar 1 fault per 8.000 akses)"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nWalau jarang, page fault sangat mahal sehingga mendominasi EAT.\n\n📊 Langkah:\n1. p = 0,001 → EAT = 0,999 × 100 + 0,001 × 8.000.000 = 99,9 + 8.000 ≈ 8.100 ns (≈ 81×).\n2. Syarat ≤ 10%: EAT < 110 → 100 + p × (8.000.000 − 100) < 110.\n3. p < 10 / 7.999.900 ≈ 1,25 × 10⁻⁶ (≈ 1 per 800.000 akses).\n\n🎯 Jawaban Akhir:\nEAT ≈ 8.100 ns; p < 1,25 × 10⁻⁶."
  },
  {
    "id": "uas_aok_38",
    "topic": "Bab 10 · Transisi State Proses",
    "question": "Sebuah proses P sedang berada pada state Running. Berturut-turut terjadi kejadian berikut:\n1) P meminta operasi baca disk.\n2) Operasi disk untuk P selesai.\n3) P kembali mendapat giliran CPU, lalu jatah waktunya (time quantum) habis.\n4) Medium-term scheduler memindahkan P ke disk (swap out) karena memori penuh.\n\nUrutan state P yang BENAR setelah setiap kejadian adalah...",
    "options": [
      "Ready (menunggu I/O) → Blocked (I/O selesai) → Running lalu Blocked (time-out) → Blocked/Suspend (di-swap saat menunggu)",
      "Blocked (menunggu I/O) → Running (I/O selesai langsung dieksekusi) → Ready lalu Exit (time-out) → Ready/Suspend (di-swap)",
      "Blocked (menunggu I/O) → Ready (I/O selesai) → Running lalu Blocked (time-out) → Exit (di-swap dianggap selesai)",
      "Blocked (menunggu I/O) → Ready (I/O selesai) → Running lalu Ready (time-out) → Ready/Suspend (di-swap saat siap dieksekusi)"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nI/O request → Blocked; I/O selesai → Ready; time-out → Ready; swap out proses Ready → Ready/Suspend.\n\n📊 Langkah:\n1. Minta I/O: Running → Blocked.\n2. I/O selesai: Blocked → Ready (tidak langsung Running).\n3. Dispatch lalu time-out: Running → Ready.\n4. Swap out saat Ready: Ready → Ready/Suspend.\n\n🎯 Jawaban Akhir:\nBlocked → Ready → Running lalu Ready → Ready/Suspend."
  },

  // ==================== BAB 11: INSTRUCTION SET (39 - 41) ====================
  {
    "id": "uas_aok_39",
    "topic": "Bab 11 · Memory Dump Little-Endian vs Big-Endian",
    "question": "Sebuah struktur data disimpan mulai alamat 0x200: integer 32-bit bernilai 0x11223344 pada 0x200–0x203, lalu short 16-bit bernilai 0xABCD pada 0x204–0x205.\n\nPada mesin little-endian, byte apa yang tersimpan di alamat 0x202 dan 0x205? Dan apa isinya pada mesin big-endian?",
    "options": [
      "Little-endian: [0x202] = 33h dan [0x205] = CDh; big-endian: [0x202] = 22h dan [0x205] = ABh",
      "Little-endian: [0x202] = 22h dan [0x205] = ABh; big-endian: [0x202] = 33h dan [0x205] = CDh",
      "Little-endian: [0x202] = 22h dan [0x205] = CDh; big-endian: [0x202] = 33h dan [0x205] = ABh",
      "Little-endian: [0x202] = 11h dan [0x205] = ABh; big-endian: [0x202] = 44h dan [0x205] = CDh"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nLittle-endian: byte paling tidak signifikan (LSB) di alamat terendah. Big-endian: MSB di alamat terendah.\n\n📊 Little-endian:\n200: 44 | 201: 33 | 202: 22 | 203: 11 | 204: CD | 205: AB\n\n📊 Big-endian:\n200: 11 | 201: 22 | 202: 33 | 203: 44 | 204: AB | 205: CD\n\n🎯 Jawaban Akhir:\nLittle-endian: 22h dan ABh; big-endian: 33h dan CDh."
  },
  {
    "id": "uas_aok_40",
    "topic": "Bab 11 · Jumlah Instruksi per Format Alamat",
    "question": "Ekspresi Y = (A − B) / (C + D × E) akan diterjemahkan ke bahasa mesin menggunakan format instruksi 3-alamat, 2-alamat, 1-alamat (akumulator), dan 0-alamat (stack). Satu lokasi sementara T boleh dipakai.\n\nBerapa jumlah instruksi minimal untuk masing-masing format (berturut-turut 3-, 2-, 1-, dan 0-alamat)?",
    "options": [
      "4, 6, 8, dan 10 instruksi; makin sedikit alamat per instruksi, makin pendek tiap instruksi tetapi makin banyak instruksi yang dibutuhkan",
      "4, 5, 7, dan 9 instruksi; format 2-alamat tidak memerlukan instruksi MOVE karena hasil selalu ditulis ke operan pertama",
      "3, 6, 8, dan 10 instruksi; format 3-alamat dapat menggabungkan perkalian dan penjumlahan dalam satu instruksi aritmatika",
      "4, 6, 8, dan 8 instruksi; format stack tidak memerlukan PUSH untuk operan karena operan diambil langsung dari memori utama"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat (Stallings Fig. 13.3):\n• 3-alamat: SUB Y,A,B · MPY T,D,E · ADD T,T,C · DIV Y,Y,T → 4.\n• 2-alamat: MOVE Y,A · SUB Y,B · MOVE T,D · MPY T,E · ADD T,C · DIV Y,T → 6.\n• 1-alamat: LOAD D · MPY E · ADD C · STOR Y · LOAD A · SUB B · DIV Y · STOR Y → 8.\n• 0-alamat: PUSH A · PUSH B · SUB · PUSH C · PUSH D · PUSH E · MPY · ADD · DIV · POP Y → 10.\n\n🎯 Jawaban Akhir:\n4, 6, 8, dan 10 instruksi."
  },
  {
    "id": "uas_aok_41",
    "topic": "Bab 11 · Desain Expanding Opcode",
    "question": "Sebuah ISA memakai instruksi 16-bit dengan field alamat 4-bit dan teknik expanding opcode. ISA tersebut harus menyediakan 15 instruksi 3-alamat dan 14 instruksi 2-alamat, serta tetap menyisakan ruang untuk 16 instruksi 0-alamat.\n\nBerapa jumlah maksimum instruksi 1-alamat yang dapat didukung?",
    "options": [
      "32 instruksi; seluruh 2 pola escape × 16 kode dapat dipakai untuk instruksi 1-alamat karena instruksi 0-alamat tidak membutuhkan field alamat",
      "16 instruksi; hanya tersedia 1 pola escape setelah instruksi 2-alamat sehingga instruksi 1-alamat dibatasi menjadi 2⁴ kode saja",
      "31 instruksi; setelah 15 opcode 3-alamat dan 14 opcode 2-alamat tersisa 2 pola escape × 16 = 32 kode, dan 1 kode dipakai sebagai escape untuk 16 instruksi 0-alamat",
      "30 instruksi; 2 kode harus disisihkan sebagai escape karena 16 instruksi 0-alamat membutuhkan 8 bit opcode tambahan di dalam instruksi"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nExpanding opcode: kode yang tidak terpakai di tingkat atas menjadi escape untuk memperpanjang opcode.\n\n📊 Langkah:\n1. 3-alamat: opcode 4 bit → 0000–1110 (15), sisa 1111 sebagai escape.\n2. 2-alamat: 1111 xxxx → 16 kode; pakai 14, sisa 2 escape (1111 1110, 1111 1111).\n3. 1-alamat: 2 × 16 = 32 kode; sisakan 1 (1111 1111 1111) sebagai escape.\n4. 0-alamat: 1111 1111 1111 xxxx → 16 instruksi.\nJadi 1-alamat maksimum = 32 − 1 = 31.\n\n🎯 Jawaban Akhir:\n31 instruksi."
  },

  // ==================== BAB 12: ADDRESSING MODES (42 - 45) ====================
  {
    "id": "uas_aok_42",
    "topic": "Bab 12 · Isi Akumulator pada Berbagai Mode Pengalamatan",
    "question": "Sebuah instruksi LOAD AC berukuran 2 word disimpan di lokasi 200–201, dengan field alamat (ADR) = 500. Setelah fetch, PC = 202. Register R1 = 400 dan index register XR = 100.\n\nBerapakah isi AC setelah LOAD dieksekusi dengan mode Relative, Indexed, Register Indirect, dan Autodecrement (berturut-turut)?",
    "code": "// Instruksi 2-word: lokasi 200 = opcode+mode, lokasi 201 = ADR (500)\n// PC setelah fetch = 202, R1 = 400, XR = 100\n// M[399] = 450   M[400] = 700   M[500] = 800\n// M[600] = 900   M[702] = 325   M[800] = 300",
    "options": [
      "800 (EA = 500), 600 (EA = 500 + 100), 400 (isi R1), dan 700 (R1 dikurangi setelah operand diambil)",
      "325 (EA = 702), 900 (EA = 600), 400 (operand = isi R1), dan 450 (EA = 399)",
      "325 (EA = 500 + 202 = 702), 900 (EA = 500 + 100 = 600), 700 (EA = R1 = 400), dan 450 (R1 dikurangi dulu menjadi 399)",
      "300 (EA = M[500] = 800), 900 (EA = 600), 700 (EA = 400), dan 700 (EA = 400 sebelum R1 dikurangi)"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nHitung EA tiap mode, lalu AC = M[EA].\n\n📊 Langkah:\n• Relative: EA = ADR + PC = 500 + 202 = 702 → AC = 325.\n• Indexed: EA = ADR + XR = 500 + 100 = 600 → AC = 900.\n• Register Indirect: EA = R1 = 400 → AC = 700. (Register mode biasa akan memberi AC = 400.)\n• Autodecrement: R1 dikurangi dulu → 399, EA = 399 → AC = 450.\n\n🎯 Jawaban Akhir:\n325, 900, 700, dan 450."
  },
  {
    "id": "uas_aok_43",
    "topic": "Bab 12 · Alamat Target Branch PC-Relative (MIPS)",
    "question": "Instruksi beq (format I-type MIPS) berada di alamat 0x00400020. Field immediate 16-bit pada instruksi tersebut bernilai 0xFFFC. MIPS menghitung alamat target secara PC-relative terhadap alamat instruksi berikutnya, dengan offset dalam satuan word (4 byte).\n\nJika branch diambil, ke alamat manakah CPU melompat?",
    "options": [
      "0x00400010, karena 0xFFFC = −4 dikali 4 menjadi −16 byte, lalu ditambahkan langsung ke alamat instruksi beq 0x00400020",
      "0x00400020, karena 0xFFFC = −4 byte tanpa dikali 4, lalu ditambahkan ke PC + 4 = 0x00400024 sehingga branch kembali ke dirinya sendiri",
      "0x00440014, karena 0xFFFC dianggap bilangan tak bertanda 65.532, lalu dikali 4 dan ditambahkan ke PC + 4 = 0x00400024",
      "0x00400014, karena 0xFFFC = −4 (sign-extended), dikali 4 menjadi −16 byte, lalu ditambahkan ke PC + 4 = 0x00400024"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nTarget = (PC + 4) + (sign-extend(immediate) × 4).\n\n📊 Langkah:\n1. 0xFFFC (16-bit two's complement) = −4.\n2. Offset byte = −4 × 4 = −16 = −0x10.\n3. PC + 4 = 0x00400024.\n4. Target = 0x00400024 − 0x10 = 0x00400014.\n\n🎯 Jawaban Akhir:\n0x00400014."
  },
  {
    "id": "uas_aok_44",
    "topic": "Bab 12 · Pre-Index vs Post-Index (ARM)",
    "question": "Perhatikan dua potongan program ARM berikut. Masing-masing dimulai dengan R1 = 0x1000 dan instruksinya dijalankan dua kali berturut-turut.\n\nBerapakah nilai akhir R0 dan R1 pada Program A dan Program B?",
    "code": "// Isi memori:\n// M[0x1000] = 10, M[0x1004] = 20, M[0x1008] = 30, M[0x100C] = 40\n\n// Program A (pre-index + writeback), dijalankan 2x:\nLDR R0, [R1, #4]!\n\n// Program B (post-index), dijalankan 2x:\nLDR R0, [R1], #4",
    "options": [
      "Program A: R0 = 30 dan R1 = 0x1008; Program B: R0 = 20 dan R1 = 0x1008, karena pre-index menambah offset sebelum akses, sedangkan post-index setelah akses",
      "Program A: R0 = 20 dan R1 = 0x1008; Program B: R0 = 30 dan R1 = 0x1008, karena pre-index menambah offset setelah akses, sedangkan post-index sebelum akses",
      "Program A: R0 = 30 dan R1 = 0x1004; Program B: R0 = 20 dan R1 = 0x1004, karena write-back register basis hanya terjadi pada eksekusi pertama",
      "Program A: R0 = 20 dan R1 = 0x1000; Program B: R0 = 20 dan R1 = 0x1008, karena pre-index tidak pernah mengubah nilai register basis R1"
    ],
    "correct": 0,
    "explanation": "📌 Konsep Kilat:\n• Pre-index (!): EA = R1 + offset, lalu R1 ← EA.\n• Post-index: EA = R1, lalu R1 ← R1 + offset.\n\n📊 Program A:\n1. EA = 0x1004 → R0 = 20, R1 = 0x1004.\n2. EA = 0x1008 → R0 = 30, R1 = 0x1008.\n\n📊 Program B:\n1. EA = 0x1000 → R0 = 10, R1 = 0x1004.\n2. EA = 0x1004 → R0 = 20, R1 = 0x1008.\n\n🎯 Jawaban Akhir:\nA: R0 = 30, R1 = 0x1008; B: R0 = 20, R1 = 0x1008."
  },
  {
    "id": "uas_aok_45",
    "topic": "Bab 12 · Alamat Linear Pentium (Base + Scaled Index + Displacement)",
    "question": "Pada mode terproteksi Pentium, sebuah instruksi memakai mode base with scaled index and displacement:\n\nMOV EAX, [EBX + ESI × 4 + 20h]\n\nDiketahui EBX = 00001000h, ESI = 00000010h, dan alamat basis segmen data (dari segment descriptor) = 00020000h. Berapakah effective address (offset) dan alamat linear yang dihasilkan?",
    "options": [
      "Effective address = 00001030h (1000h + 10h + 20h); alamat linear = 00021030h karena faktor skala hanya berlaku untuk operand 64-bit",
      "Effective address = 00001060h; alamat linear = 00001060h karena pada mode terproteksi basis segmen tidak ikut dijumlahkan",
      "Effective address = 00021060h (basis segmen sudah termasuk displacement); alamat linear = 00041060h setelah ditambah basis segmen sekali lagi",
      "Effective address = 00001060h (1000h + 10h × 4 + 20h); alamat linear = 00021060h setelah ditambah basis segmen 00020000h"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nEA = Base + (Index × Scale) + Displacement; Linear Address = Segment Base + EA.\n\n📊 Langkah:\n1. Index × Scale = 10h × 4 = 40h.\n2. EA = 1000h + 40h + 20h = 1060h.\n3. Linear = 00020000h + 00001060h = 00021060h.\n\n🎯 Jawaban Akhir:\nEA = 00001060h; alamat linear = 00021060h."
  },

  // ==================== BAB 13: RISC vs CISC (46 - 48) ====================
  {
    "id": "uas_aok_46",
    "topic": "Bab 13 · Perhitungan Register Window SPARC",
    "question": "Sebuah prosesor RISC bergaya SPARC memiliki 8 register global dan 8 register window. Setiap window terdiri atas 8 register in, 8 register local, dan 8 register out, di mana register out sebuah window secara fisik sama dengan register in window berikutnya (overlap). Window disusun melingkar.\n\nBerapa total register fisik dan berapa register yang terlihat oleh satu prosedur pada satu waktu?",
    "options": [
      "200 register fisik (8 global + 8 window × 24 register) dan 32 register terlihat, karena overlap tidak mengurangi jumlah register fisik",
      "136 register fisik (8 global + 8 window × 16 register unik per window) dan 32 register terlihat (8 global + 8 in + 8 local + 8 out)",
      "136 register fisik dan 24 register terlihat (8 in + 8 local + 8 out), karena register global hanya dapat diakses oleh sistem operasi",
      "128 register fisik (8 window × 16 register) dan 40 register terlihat, karena register global disimpan terpisah di dalam cache data"
    ],
    "correct": 1,
    "explanation": "📌 Konsep Kilat:\nKarena out window i = in window i+1, setiap window hanya menyumbang 16 register unik (local + out).\n\n📊 Langkah:\n1. Register window fisik = 8 × 16 = 128.\n2. Total = 128 + 8 global = 136.\n3. Terlihat per prosedur = 8 global + 8 in + 8 local + 8 out = 32.\n\n🎯 Jawaban Akhir:\n136 register fisik; 32 register terlihat."
  },
  {
    "id": "uas_aok_47",
    "topic": "Bab 13 · Alokasi Register dengan Graph Coloring",
    "question": "Kompiler RISC membangun register interference graph untuk 5 register simbolik A, B, C, D, dan E dengan sisi (edge) berikut:\n\nA–B, A–C, B–C, B–D, C–D, D–E\n\nBerapa jumlah minimum register fisik agar tidak ada spill, dan apa yang terjadi bila hanya tersedia 2 register fisik?",
    "options": [
      "Minimal 2 register karena setiap simpul paling banyak bertetangga dengan 3 simpul lain; dengan 2 register tidak akan terjadi spill sama sekali",
      "Minimal 5 register karena setiap register simbolik wajib memakai register fisik berbeda; dengan 2 register, 3 simpul harus di-spill ke memori",
      "Minimal 4 register karena B dan C masing-masing memiliki 3 tetangga; dengan 2 register, simpul E dan A harus digabung ke satu register",
      "Minimal 3 register (misal A = R1, B = R2, C = R3, D = R1, E = R2) karena A–B–C membentuk segitiga; dengan 2 register, minimal satu simbol harus di-spill lewat load/store"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\nSisi = dua register hidup bersamaan → warna (register fisik) harus berbeda. Clique (segitiga) berukuran 3 memaksa minimal 3 warna.\n\n📊 Langkah:\n1. A–B–C saling terhubung → butuh 3 warna.\n2. Pewarnaan valid: A = R1, B = R2, C = R3, D (tetangga B, C) = R1, E (tetangga D) = R2.\n3. Dengan 2 register, segitiga A–B–C tidak bisa diwarnai → minimal satu simbol di-spill ke memori.\n\n🎯 Jawaban Akhir:\nMinimal 3 register; dengan 2 register harus ada spill."
  },
  {
    "id": "uas_aok_48",
    "topic": "Bab 13 · Optimized Delayed Branch",
    "question": "Perhatikan program berikut sebelum dan sesudah optimasi delayed branch pada pipeline RISC dua tahap:\n\nPada versi teroptimasi, instruksi mana saja yang benar-benar dieksekusi, dan mengapa pemindahan ADD 1, rA ke posisi setelah JUMP tetap menghasilkan hasil yang benar?",
    "code": "// Normal branch\n100 LOAD  X, rA\n101 ADD   1, rA\n102 JUMP  105\n103 ADD   rA, rB\n104 SUB   rC, rB\n105 STORE rA, Z\n\n// Optimized delayed branch\n100 LOAD  X, rA\n101 JUMP  105\n102 ADD   1, rA\n103 ADD   rA, rB\n104 SUB   rC, rB\n105 STORE rA, Z",
    "options": [
      "Yang dieksekusi: 100, 101, lalu 105. ADD 1, rA pada alamat 102 dilewati karena JUMP langsung mengubah PC sebelum instruksi berikutnya sempat diambil",
      "Yang dieksekusi: 100, 101, 102, 103, lalu 105. Delay slot pada pipeline dua tahap selalu berisi dua instruksi sehingga ADD rA, rB ikut dieksekusi",
      "Yang dieksekusi: 100, 101, 102, lalu 105. ADD 1, rA aman dipindah ke delay slot karena JUMP tidak bersyarat dan tidak bergantung pada rA, sehingga satu NOOP dihemat tanpa mengubah hasil",
      "Yang dieksekusi: 100, 102, 101, lalu 105. Prosesor menukar ulang urutan instruksi secara dinamis (out-of-order) sehingga ADD dijalankan sebelum JUMP"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat:\nInstruksi tepat setelah branch (delay slot) sudah ter-fetch dan tetap dieksekusi sebelum PC berpindah ke target.\n\n📊 Analisis:\n1. Tanpa optimasi, delay slot setelah JUMP harus diisi NOOP.\n2. ADD 1, rA tidak memengaruhi JUMP (tak bersyarat), jadi aman dipindah ke delay slot.\n3. Urutan eksekusi: 100 → 101 (JUMP) → 102 (ADD, delay slot) → 105 (STORE memakai rA yang sudah +1).\n4. Instruksi 103 dan 104 dilewati.\n\n🎯 Jawaban Akhir:\n100, 101, 102, lalu 105; satu NOOP dihemat."
  },

  // ==================== BAB 14: SUPERSCALAR (49 - 50) ====================
  {
    "id": "uas_aok_49",
    "topic": "Bab 14 · Analisis RAW, WAR, dan WAW",
    "question": "Perhatikan urutan instruksi berikut yang akan dieksekusi pada prosesor superscalar:\n\nKlasifikasi ketergantungan data yang BENAR, beserta jenis yang dapat dihilangkan oleh register renaming, adalah...",
    "code": "I1: LOAD R1, 0(R2)\nI2: ADD  R3, R1, R4\nI3: SUB  R1, R5, R6\nI4: MUL  R7, R3, R1",
    "options": [
      "RAW: I1→I2 (R1), I1→I3 (R1); WAR: I2→I4 (R3); WAW: I3→I4 (R1). Register renaming dapat menghapus seluruh ketergantungan, termasuk RAW",
      "RAW: I1→I2 (R1), I2→I4 (R3); WAR: I1→I3 (R1); WAW: I2→I3 (R1). Hanya ketergantungan WAW yang dapat dihapus dengan register renaming",
      "RAW: I2→I3 (R1), I3→I4 (R1); WAR: I1→I2 (R1); WAW: I2→I4 (R3). Register renaming hanya dapat menghapus RAW karena RAW adalah ketergantungan semu",
      "RAW: I1→I2 (R1), I2→I4 (R3), I3→I4 (R1); WAR: I2→I3 (R1); WAW: I1→I3 (R1). Register renaming dapat menghapus WAR dan WAW, tetapi tidak RAW"
    ],
    "correct": 3,
    "explanation": "📌 Konsep Kilat:\n• RAW (true dependency): baca setelah tulis.\n• WAR (antidependency): tulis setelah baca.\n• WAW (output dependency): tulis setelah tulis.\n\n📊 Analisis:\n• I2 membaca R1 hasil I1 → RAW.\n• I4 membaca R3 hasil I2 → RAW; I4 membaca R1 hasil I3 → RAW.\n• I3 menulis R1 yang dibaca I2 → WAR.\n• I3 menulis R1 yang juga ditulis I1 → WAW.\nRenaming menghapus WAR dan WAW (konflik nama), bukan RAW (aliran data nyata).\n\n🎯 Jawaban Akhir:\nRAW: I1→I2, I2→I4, I3→I4; WAR: I2→I3; WAW: I1→I3."
  },
  {
    "id": "uas_aok_50",
    "topic": "Bab 14 · Kebijakan Issue & Completion Superscalar",
    "question": "Sebuah prosesor superscalar dapat mengambil (fetch) dan mendekode 2 instruksi per siklus, memiliki 3 unit fungsional, dan 2 salinan tahap write-back. Untuk enam instruksi I1–I6 berlaku batasan:\n• I1 membutuhkan 2 siklus eksekusi.\n• I3 dan I4 berebut unit fungsional yang sama.\n• I5 bergantung pada nilai yang dihasilkan I4.\n• I5 dan I6 berebut unit fungsional yang sama.\n\nMenurut contoh Stallings, berapa siklus yang dibutuhkan untuk menyelesaikan keenam instruksi pada tiga kebijakan issue berikut?",
    "options": [
      "In-order issue & in-order completion = 6 siklus; in-order issue & out-of-order completion = 7 siklus; out-of-order issue & out-of-order completion = 8 siklus karena butuh tahap reorder",
      "Ketiga kebijakan sama-sama 6 siklus, karena prosesor dapat mengeksekusi 2 instruksi per siklus sehingga 6 instruksi selalu selesai dalam 6/2 + 3 siklus",
      "In-order issue & in-order completion = 8 siklus; in-order issue & out-of-order completion = 7 siklus; out-of-order issue & out-of-order completion = 6 siklus (memakai instruction window)",
      "In-order issue & in-order completion = 8 siklus; in-order issue & out-of-order completion = 8 siklus; out-of-order issue & out-of-order completion = 7 siklus, karena out-of-order completion saja tidak mengurangi siklus"
    ],
    "correct": 2,
    "explanation": "📌 Konsep Kilat (Stallings Fig. 16.4):\n• In-order issue, in-order completion: instruksi menunggu konflik dan menyelesaikan sesuai urutan → 8 siklus.\n• In-order issue, out-of-order completion: instruksi yang lebih cepat boleh selesai lebih dulu (I3 tidak menunggu I1) → 7 siklus.\n• Out-of-order issue, out-of-order completion: instruction window memungkinkan I6 di-issue lebih awal, mendahului I5 yang menunggu I4 → 6 siklus.\n\n🎯 Jawaban Akhir:\n8, 7, dan 6 siklus."
  }
];
