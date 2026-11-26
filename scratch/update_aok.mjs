import fs from "fs";

const newBankSoalModules = `
  "sistem_io": [
    {
      "id": "aok_28",
      "topic": "Alasan Modul I/O & Karakteristik Periferal",
      "question": "Mengapa perangkat periferal eksternal (seperti keyboard, printer, sensor, dan disk) tidak dihubungkan langsung ke bus sistem utama (System Bus) komputer secara mandiri tanpa perantara modul I/O?",
      "code": "// Generic I/O Interface Rationale:\\n// System Bus (High Speed) <---> I/O Module (Bridge/Buffer) <---> Peripheral Devices (Varying Speeds)",
      "options": [
        "Karena bus sistem hanya dapat mengalirkan tegangan listrik arus searah (DC) sedangkan periferal selalu menggunakan arus bolak-balik (AC)",
        "Karena kecepatan transfer periferal jauh lebih lambat dibanding CPU/memori, metode operasinya sangat beragam, serta format dan panjang data sering kali berbeda",
        "Karena periferal eksternal tidak memiliki alamat memori fisik dan dilarang berkomunikasi dengan komponen digital",
        "Karena sistem operasi tidak mengizinkan perangkat lunak membaca data dari luar motherboard"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (3 Alasan Modul I/O Mutlak Diperlukan):\\n1. Disparitas Kecepatan: Laju transfer periferal (keyboard beberapa byte/detik) jauh lebih lambat dibanding bus CPU/memori (gigabyte/detik). Jika dihubungkan langsung, CPU akan mengalami idle time ekstrem.\\n2. Ragam Metode Operasi: Setiap periferal memiliki mekanisme mekanis/elektromagnetik yang unik; tidak praktis bila CPU harus memuat logika kontrol hardware tiap periferal.\\n3. Format & Ukuran Data: Format data dan panjang word periferal sering kali berlainan dengan arsitektur internal CPU, sehingga modul I/O bertindak sebagai penerjemah dan buffer.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_29",
      "topic": "Programmed I/O: Memory-Mapped vs Isolated I/O",
      "question": "Pada teknik Programmed I/O, apa perbedaan utama dan konsekuensi arsitektural antara metode Memory-Mapped I/O dengan Isolated I/O?",
      "code": "// I/O Addressing Approaches:\\n// Memory-Mapped: Single address space for Memory & I/O\\n// Isolated I/O: Separate address spaces & separate bus control lines",
      "options": [
        "Memory-Mapped I/O memisahkan bus alamat menjadi dua kabel terpisah, sedangkan Isolated I/O menggabungkan CPU dengan periferal",
        "Memory-Mapped I/O menggunakan ruang alamat tunggal sehingga instruksi memori biasa (LOAD/STORE) dapat mengakses I/O namun memakan ruang alamat RAM; sedangkan Isolated I/O memisahkan ruang alamat dan membutuhkan instruksi khusus (seperti IN/OUT)",
        "Memory-Mapped I/O hanya dapat digunakan untuk keyboard, sedangkan Isolated I/O hanya untuk monitor",
        "Isolated I/O selalu menggunakan interupsi perangkat keras, sedangkan Memory-Mapped I/O tidak membutuhkan sinyal clock"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Memory-Mapped vs Isolated I/O):\\n• Memory-Mapped I/O: Terdapat ruang tunggal untuk memori dan I/O. Register I/O diperlakukan persis seperti lokasi memori biasa. Keuntungan: pemrograman sangat efisien karena semua instruksi pengolahan memori bisa dipakai langsung ke I/O. Kerugian: memakan porsi ruang pengalamatan memori fisik.\\n• Isolated I/O (Port-Mapped): Ruang pengalamatan I/O terpisah dari memori. Membutuhkan saluran kontrol khusus pada bus sistem serta instruksi mesin spesifik (misalnya IN dan OUT pada arsitektur x86). Keuntungan: ruang alamat memori tetap utuh sepenuhnya.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_30",
      "topic": "Interrupt-Driven I/O: Daisy Chain & Arbitrasi",
      "question": "Ketika CPU menerima sinyal interupsi perangkat keras dari beberapa modul I/O, bagaimanakah cara kerja teknik 'Daisy Chain' (Hardware Poll) dalam menentukan modul mana yang meminta layanan?",
      "code": "// Daisy Chain Hardware Polling:\\n// CPU ---> [Interrupt Ack Signal] ---> Modul 1 ---> Modul 2 ---> Modul N\\n// Modul pertama yang meminta interupsi menangkap sinyal acknowledge tersebut",
      "options": [
        "CPU menjalankan loop software untuk membaca register status setiap modul satu demi satu",
        "CPU mengirimkan sinyal Interrupt Acknowledge yang merambat secara seri (melingkar/chain) melalui modul-modul I/O, dan modul pertama yang mengajukan interupsi akan mengklaim sinyal tersebut",
        "Seluruh modul I/O mengirimkan datanya secara bersamaan ke bus data untuk saling bertabrakan",
        "CPU mematikan seluruh modul I/O yang terhubung dan melakukan reboot otomatis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Teknik Identifikasi Interupsi):\\n• Software Poll: CPU melompat ke rutin interupsi dan menguji register status tiap modul secara berurutan. Kerugian: lambat karena harus memeriksa seluruh modul.\\n• Daisy Chain (Hardware Poll): Sinyal Interrupt Acknowledge dilewatkan secara berantai dari satu modul ke modul berikutnya. Modul prioritas tertinggi yang mengajukan interupsi akan mencegat sinyal tersebut dan menempatkan vektor alamatnya ke bus data.\\n• Bus Arbitration: Modul I/O harus memenangkan hak kepemilikan bus (bus grant) terlebih dahulu sebelum mengaktifkan saluran interupsi.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_31",
      "topic": "Direct Memory Access (DMA) & Cycle-Stealing",
      "question": "Bagaimanakah prinsip kerja Direct Memory Access (DMA) dan apakah yang dimaksud dengan fenomena 'Cycle-Stealing' dalam transfer data berkecepatan tinggi?",
      "code": "// DMA Operation & Cycle-Stealing:\\n// CPU delegates block transfer -> DMA Controller takes bus control -> transfers word directly to RAM\\n// Cycle-Stealing = DMA borrows 1 bus clock cycle from CPU without full interrupt",
      "options": [
        "DMA menghapus seluruh isi memori utama dan menggantikannya dengan cache prosesor",
        "CPU mendelegasikan transfer blok data kepada kontroler DMA; DMA mengambil alih satu siklus bus dari CPU (Cycle-Stealing) untuk mentransfer data langsung ke/dari memori tanpa melalui register CPU di setiap word",
        "DMA menghentikan sistem komputer secara permanen hingga seluruh data disk terbaca",
        "Cycle-Stealing adalah infeksi virus yang mencuri frekuensi GHz prosesor"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Direct Memory Access & Cycle-Stealing):\\n• Peran DMA: Menghilangkan overhead CPU pada transfer data bervolume besar (seperti membaca blok disk/jaringan). CPU hanya menginisialisasi DMA di awal (memberikan alamat awal memori, alamat I/O, dan jumlah byte), lalu CPU bebas mengerjakan komputasi lain.\\n• Cycle-Stealing: Ketika modul DMA siap memindahkan satu word data, DMA meminta kendali bus dari CPU. DMA 'mencuri' tepat 1 siklus bus (bus cycle). CPU sedikit tertunda jika sedang butuh bus, namun tidak terjadi interupsi penuh atau context switch. Setelah seluruh blok selesai, baru DMA mengirim 1 interupsi penutup ke CPU.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    }
  ],

  "dukungan_os": [
    {
      "id": "aok_32",
      "topic": "Multiprogramming & Pemanfaatan Sumber Daya",
      "question": "Pada sistem komputer uniprogramming, prosesor sering kali menghabiskan lebih dari 90% waktunya dalam keadaan menganggur (idle). Mengapa sistem Multiprogramming sanggup melipatgandakan utilisasi CPU secara drastis?",
      "code": "// Utilization Comparison:\\n// Uniprogramming: Run A -> Wait I/O (CPU Idle) -> Run A -> Wait I/O\\n// Multiprogramming: Run A -> A Waits I/O -> Immediately Switch to Run B -> CPU Stays Busy!",
      "options": [
        "Karena Multiprogramming melipatgandakan kecepatan clock fisik transistor prosesor",
        "Karena ketika sebuah proses tertahan menunggu operasi I/O yang lambat, CPU langsung dialihkan untuk mengeksekusi proses lain yang berada di memori",
        "Karena Multiprogramming menghapus kebutuhan sistem operasi dan driver perangkat",
        "Karena Multiprogramming menggabungkan seluruh instruksi program menjadi satu file gambar"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Esensi Multiprogramming):\\n• Operasi I/O periferal berlangsung ribuan kali lebih lambat dibanding kecepatan kalkulasi CPU. Pada Uniprogramming, CPU terpaksa menganggur menunggu I/O selesai.\\n• Pada Multiprogramming, memori menampung beberapa proses sekaligus. Begitu Proses A terhambat menunggu I/O, CPU segera melakukan context switch ke Proses B yang berstatus Ready. Hal ini menjaga CPU tetap sibuk dan meningkatkan throughput sistem secara dramatis.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_33",
      "topic": "Hierarki Penjadwalan: Long, Medium, Short-Term",
      "question": "Sistem operasi modern mengimplementasikan beberapa tingkatan penjadwalan proses. Manakah jenis penjadwal yang dikenal sebagai 'Dispatcher' dan bertugas menentukan proses siap (Ready) mana yang akan segera dialokasikan ke CPU?",
      "code": "// 3 Levels of Scheduling:\\n// 1. Long-Term: Add to process pool (Degree of Multiprogramming)\\n// 2. Medium-Term: Swapping (Disk <-> RAM)\\n// 3. Short-Term (Dispatcher): Allocate CPU to Ready process (Milliseconds frequency)",
      "options": [
        "Long-Term Scheduler",
        "Medium-Term Scheduler",
        "Short-Term Scheduler (Dispatcher)",
        "I/O Queue Manager"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat (3 Level Penjadwalan OS):\\n• Long-Term Scheduling: Menentukan program mana yang diizinkan masuk ke dalam antrean proses sistem (mengontrol derajat multiprogramming).\\n• Medium-Term Scheduling: Bagian dari fungsi swapping; memutuskan kapan suatu proses ditukar keluar ke disk (swap-out) atau ditarik kembali ke RAM (swap-in) untuk mengelola ruang memori.\\n• Short-Term Scheduling (Dispatcher): Mengambil keputusan instan mengenai proses mana di memori utama yang akan dieksekusi oleh CPU berikutnya. Dijalankan sangat sering (skala milidetik) setiap kali terjadi interupsi clock, I/O, atau system call.\\n\\n🎯 Jawaban Akhir:\\nShort-Term Scheduler (Dispatcher) (Opsi C)."
    },
    {
      "id": "aok_34",
      "topic": "Memori Virtual: Demand Paging & Thrashing",
      "question": "Pada sistem Memori Virtual dengan skema Demand Paging, apakah yang memicu terjadinya 'Page Fault', dan apa dampak buruk jika terjadi fenomena 'Thrashing' (Labrakan)?",
      "code": "// Demand Paging & Page Fault Handling:\\n// CPU accesses Virtual Address -> Page NOT in RAM (Present bit = 0) -> Page Fault Interrupt!\\n// Thrashing: System spends more time swapping pages than executing instructions!",
      "options": [
        "Page Fault dipicu oleh kabel bus yang putus, dan Thrashing menyebabkan hard disk terformat ulang secara otomatis",
        "Page Fault terjadi saat program mengakses alamat halaman yang belum ada di memori utama (RAM); sedangkan Thrashing terjadi saat prosesor menghabiskan sebagian besar waktunya hanya untuk bertukar halaman (swapping) daripada menjalankan instruksi",
        "Page Fault terjadi saat prosesor kehabisan instruksi register, dan Thrashing adalah teknik percepatan cache L1",
        "Page Fault terjadi saat kompilator menemukan sintaks salah, dan Thrashing adalah pembersihan memori otomatis"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Demand Paging, Page Fault & Thrashing):\\n• Demand Paging: Halaman program hanya dimuat ke RAM fisik saat benar-benar dipanggil (just-in-time) memanfaatkan prinsip lokalitas referensi.\\n• Page Fault: Jika instruksi CPU mereferensikan halaman yang bit keberadaannya (Present bit) bernilai 0 (belum ada di RAM), hardware membangkitkan interupsi Page Fault. OS menghentikan proses sesaat, membaca halaman dari disk ke frame kosong di RAM, memperbarui Page Table, lalu mengulang instruksi yang gagal.\\n• Thrashing (Labrakan): Jika memori fisik terlalu sempit atau derajat multiprogramming terlalu tinggi, halaman yang baru digusur segera dibutuhkan kembali. Akibatnya sistem terjebak dalam siklus tanpa henti menukar halaman ke disk (swapping), dan utilisasi CPU merosot tajam menuju nol!\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_35",
      "topic": "Translation Lookaside Buffer (TLB) & Paging",
      "question": "Mengapa dalam sistem arsitektur translasi alamat memori virtual diperlukan hardware khusus bernama Translation Lookaside Buffer (TLB)?",
      "code": "// Virtual Memory Translation Flow:\\n// CPU Virtual Address [Page # | Offset]\\n//       |\\n//       v\\n// [TLB Check] --HIT--> Get Frame # instantly (Fast Cache!)\\n//       |\\n//     MISS\\n//       v\\n// Access Page Table in RAM (2 Memory Accesses overhead without TLB)",
      "options": [
        "Untuk menyimpan salinan backup sistem operasi saat komputer mengalami mati listrik",
        "Karena tanpa TLB setiap kali CPU mengakses memori virtual dibutuhkan minimal dua kali akses memori fisik (satu untuk membaca Page Table dan satu untuk mengambil data); TLB bertindak sebagai cache penampung entri translasi halaman terbaru untuk memangkas latensi tersebut",
        "Untuk menghubungkan printer eksternal dengan kartu grafis",
        "Untuk menggantikan peran register ALU dalam operasi pembagian biner"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Peran Vital TLB):\\n• Masalah Translasi Paging: Setiap kali CPU ingin mengakses alamat memori virtual, CPU harus membaca entri Page Table di memori utama terlebih dahulu untuk menemukan Frame fisik, baru kemudian mengakses data aslinya di memori fisik (2x akses RAM = penurunan kecepatan 50%).\\n• Solusi Hardware TLB: TLB adalah memori asosiatif berkecepatan sangat tinggi di dalam Memory Management Unit (MMU) chip prosesor yang menyimpan entri pemetaan halaman yang baru saja digunakan. Jika terjadi TLB Hit, nomor frame fisik diperoleh dalam fraksi nanodetik tanpa perlu mengakses RAM!\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    }
  ],

  "set_instruksi_isa": [
    {
      "id": "aok_36",
      "topic": "Format Jumlah Alamat Instruksi (3, 2, 1, vs 0 Alamat)",
      "question": "Dalam perancangan Instruction Set Architecture (ISA), bagaimanakah perbandingan antara format instruksi 1-Alamat dengan format instruksi 0-Alamat saat mengeksekusi operasi aritmatika?",
      "code": "// Instruction Formats Comparison:\\n// 1-Address: ADD B  -->  AC <- AC + B (Implicit Accumulator)\\n// 0-Address: ADD    -->  S[top] <- S[top-1] + S[top] (Implicit Stack via PUSH/POP)",
      "options": [
        "Instruksi 1-alamat tidak menggunakan register sama sekali, sedangkan 0-alamat membutuhkan 16 register",
        "Instruksi 1-alamat menggunakan register implisit bernama Akumulator (AC) untuk menampung salah satu operan dan hasil; sedangkan instruksi 0-alamat menggunakan struktur Stack implisit di mana operan diambil dari puncak stack (TOS) via operasi PUSH dan POP",
        "Instruksi 0-alamat hanya dapat mengeksekusi percabangan tanpa syarat",
        "Format 1-alamat selalu menghasilkan kode program yang lebih pendek daripada format 3-alamat"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Klasifikasi Format Alamat Instruksi):\\n• 3-Alamat (OP Y, A, B): Format paling ekspresif (Y = A op B), program lebih pendek jumlah instruksinya, namun format bit instruksi sangat panjang dan butuh banyak register.\\n• 2-Alamat (OP Y, B): Format standar industri (Y = Y op B), hasil menimpa salah satu operan.\\n• 1-Alamat (OP B): Menggunakan Akumulator implisit (AC = AC op B). Hanya perlu menyertakan 1 alamat operan kedua.\\n• 0-Alamat (OP, misal ADD): Semua alamat operan bersifat implisit di dalam Stack memori (mengambil 2 elemen teratas stack dan menyimpan kembali hasilnya ke puncak stack). Memerlukan instruksi eksplisit PUSH dan POP untuk memasukkan/mengambil data.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_37",
      "topic": "Endianness: Big-Endian vs Little-Endian & ARM E-Bit",
      "question": "Sebuah nilai integer heksadesimal 32-bit 0x12674592 disimpan ke dalam memori mulai dari alamat 0x00400000. Bagaimanakah urutan byte yang tersimpan pada mode Big-Endian dibandingkan dengan Little-Endian?",
      "code": "// Hex Word: 0x12 0x67 0x45 0x92 (MSB = 12, LSB = 92)\\n// Memory Addresses: 0x00, 0x01, 0x02, 0x03\\n// Big-Endian   : [0x12] [0x67] [0x45] [0x92] (MSB at Lowest Address)\\n// Little-Endian: [0x92] [0x45] [0x67] [0x12] (LSB at Lowest Address)",
      "options": [
        "Big-Endian menyimpan [0x92, 0x45, 0x67, 0x12], sedangkan Little-Endian menyimpan [0x12, 0x67, 0x45, 0x92]",
        "Big-Endian menyimpan Most Significant Byte (MSB) pada alamat terendah [0x12, 0x67, 0x45, 0x92]; sedangkan Little-Endian menyimpan Least Significant Byte (LSB) pada alamat terendah [0x92, 0x45, 0x67, 0x12]",
        "Keduanya menyimpan urutan yang persis sama karena format biner selalu identik",
        "Little-Endian hanya dapat menyimpan angka ganjil, sedangkan Big-Endian menyimpan angka genap"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Big-Endian vs Little-Endian):\\n• Nilai data 0x12674592 memiliki byte MSB = 12h dan byte LSB = 92h.\\n• Big-Endian (Big-End first): Byte paling berbobot (MSB) disimpan di alamat memori paling rendah (awal): alamat 0x00=12, 0x01=67, 0x02=45, 0x03=92.\\n• Little-Endian (Little-End first, dipakai Intel x86): Byte paling tidak berbobot (LSB) disimpan di alamat memori paling rendah (awal): alamat 0x00=92, 0x01=45, 0x02=67, 0x03=12.\\n• Fitur ARM Bi-Endian: Prosesor ARM mendukung kedua mode secara dinamis melalui status E-bit (Endian bit) pada register kontrol yang dapat diubah dengan instruksi SETEND.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_38",
      "topic": "Ekstensi SIMD x86 (MMX) & Aritmatika Saturasi",
      "question": "Mengapa pada instruksi multimedia SIMD (seperti Intel MMX) diperkenalkan fitur 'Aritmatika Saturasi' (Saturating Arithmetic) sebagai pengganti aritmatika modular wraparound standar?",
      "code": "// Saturation vs Wraparound Example (8-bit Pixel Addition):\\n// Color pixel: F0h (very bright) + 30h (addition)\\n// Wraparound: F0h + 30h = 120h -> 20h (tiba-tiba piksel menjadi sangat GELAP!)\\n// Saturation: F0h + 30h = FFh (mentok di batas maksimum putih terang, tidak overflow)",
      "options": [
        "Untuk mencegah data multimedia bocor keluar dari register ke internet",
        "Untuk mencegah efek visual cacat (seperti piksel warna sangat terang yang tiba-tiba meluap dan berubah menjadi warna sangat gelap akibat overflow wraparound); hasil operasi dibatasi mentok pada nilai representasi maksimum atau minimum",
        "Untuk mengompres file video menjadi ukuran 0 byte",
        "Karena instruksi MMX tidak memiliki sirkuit adder"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat (Aritmatika Saturasi pada MMX):\\n• Masalah Wraparound Standar: Pada aritmatika unsigned 8-bit biasa, jika nilai 240 (F0h) ditambah 48 (30h) menghasilkan 288, bit carry dipotong (truncation/wraparound) sehingga tersisa 32 (20h). Dalam pengolahan gambar/video, menambahkan cahaya pada warna terang justru membuatnya tiba-tiba menjadi gelap gulita (artefak visual cacat).\\n• Solusi Aritmatika Saturasi: Jika hasil perhitungan meluap (overflow), nilainya dijenuhkan (saturate) dan dikunci pada batas representasi tertinggi (FFh / 255 untuk unsigned byte). Jika underflow, dikunci pada nilai terendah (00h). Hal ini menjaga konsistensi visual pada manipulasi grafis, video, dan audio.\\n\\n🎯 Jawaban Akhir:\\nOpsi B."
    },
    {
      "id": "aok_39",
      "topic": "Karakteristik ISA ARM: Eksekusi Kondisional & Link Register",
      "question": "Arsitektur ARM memiliki keunikan desain di mana hampir setiap instruksinya memuat field kode kondisi 4-bit (Conditional Execution). Apa keuntungan utama dari fitur ini, dan di manakah alamat kembali disimpan saat instruksi Branch with Link (BL) dipanggil?",
      "code": "// ARM Conditional Execution:\\n// ADDEQ R1, R2, R3  (Hanya dieksekusi jika Zero Flag Z = 1)\\n// BL subroutine     (Melompat ke subrutin dan menyimpan return address di R14 / LR)",
      "options": [
        "Keuntungannya memangkas kebutuhan instruksi percabangan pendek (branch) yang dapat merusak alur pipeline prosesor; dan alamat kembali disimpan di Link Register (R14 / LR)",
        "Keuntungannya membuat prosesor dapat berjalan tanpa arus listrik; dan alamat kembali disimpan di flash disk",
        "Keuntungannya menggantikan peran cache L2; dan alamat kembali disimpan di accumulator",
        "Keuntungannya menghapus semua register dan hanya menyisakan stack"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Inovasi ISA ARM):\\n1. Eksekusi Kondisional Penuh: Setiap instruksi 32-bit ARM memiliki 4-bit Condition Code (EQ, NE, CS, CC, MI, PL, VS, VC, HI, LS, GE, LT, GT, LE, AL). Jika kondisi tidak terpenuhi, instruksi dianggap NOP (No Operation). Ini menghilangkan lompatan branch pendek yang sering mengacaukan pipeline prosesor (branch penalty).\\n2. Branch with Link (BL): Saat memanggil prosedur, instruksi BL otomatis menyalin alamat instruksi berikutnya ke Link Register (R14 / LR). Ini jauh lebih cepat daripada prosesor x86 yang harus melakukan operasi push ke stack di memori utama.\\n\\n🎯 Jawaban Akhir:\\nOpsi A."
    }
  ]
`;

const newModuleNames = `
export const MODULE_NAMES = {
  "pengantar_struktur": "1. Konsep Dasar, Struktur & Fungsi Komputer",
  "evolusi_kinerja": "2. Evolusi Komputer, Hukum Moore & Amdahl",
  "logika_digital": "3. Gerbang Logika, Aljabar Boolean & Rangkaian Digital",
  "aritmatika_komputer": "4. Aritmatika Biner, Booth & Standar IEEE 754",
  "memori_internal": "5. SRAM vs DRAM, Hirarki Memori & Kode Hamming",
  "cache_memory": "6. Pemetaan Cache, Replacement Policy & Write Policy",
  "memori_eksternal_ilp": "7. Disk Magnetik, RAID 0-6 & Superscalar ILP",
  "sistem_io": "8. Sistem Input/Output (I/O), Interupsi & DMA",
  "dukungan_os": "9. Dukungan Sistem Operasi, Scheduling & Memori Virtual",
  "set_instruksi_isa": "10. Instruction Set Architecture: Format, Operasi & Endian"
};
`;

const newDiktatEntries = `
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
  }
`;

// Read current aok.js
let aokContent = fs.readFileSync("data/matkul/aok.js", "utf8");

// Insert newBankSoalModules before the closing of BANK_SOAL:
// The last module in BANK_SOAL is memori_eksternal_ilp, ending with "    }\n  ]\n};"
aokContent = aokContent.replace(
  /    }\s*\]\s*\n\};\s*\n\s*export const MODULE_NAMES/,
  `    }\n  ],\n${newBankSoalModules}\n};\n\nexport const MODULE_NAMES`
);

// Replace MODULE_NAMES
aokContent = aokContent.replace(
  /export const MODULE_NAMES = \{[\s\S]*?\};/,
  newModuleNames.trim()
);

// Append new Diktat before the closing "];"
aokContent = aokContent.replace(
  /    \]\s*\n  \}\s*\n\];/,
  `    ]\n  },\n${newDiktatEntries.trim()}\n];`
);

fs.writeFileSync("data/matkul/aok.js", aokContent, "utf8");
console.log("Successfully updated data/matkul/aok.js!");
