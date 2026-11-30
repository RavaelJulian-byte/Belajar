import fs from 'fs';

// 1. Definisikan materi DIKTAT lengkap dari PDF bocoran UAS
export const PEMDAS_DIKTAT = [
  {
    title: "1. Paradigma OOP vs Prosedural & Konsep Dasar Class/Objek",
    points: [
      "Perbedaan Paradigma: Prosedural memisahkan data (variabel) dan proses (fungsi/prosedur) dengan fokus 'Apa saja langkah prosesnya?'. OOP menyatukan state/data (atribut) dan behavior/proses (method) dalam satu kesatuan bernama Objek, dengan fokus 'Apa saja entitas objeknya?'.",
      "Class vs Objek: Class adalah cetakan/blueprint logis (disimpan dalam berkas .java sesuai nama kelas). Objek adalah wujud instance konkret di memori Heap yang dialokasikan menggunakan operator 'new'.",
      "Pemeriksaan Tipe dengan 'instanceof': Operator 'obj instanceof NamaKelas' mengecek apakah objek merupakan instance dari kelas tersebut atau kelas turunannya (inheritance).",
      "Perbandingan Kesamaan Objek (== vs .equals()): Operator == membandingkan alamat referensi memori (pointer Heap). Dua objek hasil 'new' terpisah (p1 == p2) SELALU bernilai false meskipun isi atributnya identik. Gunakan .equals() untuk membandingkan kesamaan nilai/state internal objek.",
      "Notasi Standar UML Class Diagram: Baris 1: Nama Kelas. Baris 2: Atribut dengan visibilitas (- private, # protected, ~ default, + public, format: 'nama: Tipe'). Baris 3: Method (format: 'nama(param: Tipe): TipeKembalian')."
    ]
  },
  {
    title: "2. Konstruktor, Overloading, Variable Shadowing & 'this'",
    points: [
      "Aturan Dasar Konstruktor: Bernama PERSIS sama dengan nama kelas, TIDAK memiliki return type (bahkan bukan void), dan dieksekusi secara otomatis saat instansiasi 'new'. Digunakan untuk menginisialisasi state objek dan atribut final.",
      "Default Constructor vs Eksplisit: Jika programmer tidak menulis konstruktor sama sekali, Java compiler menyisipkan default constructor kosong tanpa parameter secara otomatis. Namun, jika programmer menulis SATU saja konstruktor berparameter, default constructor TIDAK dibuat otomatis.",
      "Constructor Overloading: Mendukung lebih dari satu konstruktor dalam satu kelas. Syarat keabsahan overloading: JUMLAH, TIPE DATA, atau URUTAN tipe data parameter harus berbeda. Mengganti nama parameter saja (misal: 'public Demo(int a)' vs 'public Demo(int b)') TIDAK sah dan menyebabkan COMPILE ERROR (duplicate method).",
      "Variable Shadowing & Keyword 'this': Jika nama parameter sama dengan nama atribut kelas, parameter lokal akan membayangi (shadowing) atribut kelas. Penulisan 'warna = warna;' menyebabkan parameter menimpa dirinya sendiri, sehingga atribut objek tetap bernilai default (null/0). Gunakan 'this.warna = warna;' untuk merujuk langsung ke field instance.",
      "Constructor Chaining dengan 'this(...)': Memanggil konstruktor lain dalam kelas yang sama untuk menghindari duplikasi kode. Syarat mutlak: pernyataan this(...) WAJIB berada di baris pertama badan konstruktor.",
      "Instance Initializer Block ({ ... }): Blok instruksi tanpa nama di dalam tubuh kelas yang selalu dieksekusi SEBELUM konstruktor setiap kali objek baru dibuat."
    ]
  },
  {
    title: "3. Access Modifiers, Enkapsulasi, Getter/Setter & Keyword 'final'",
    points: [
      "Prinsip Enkapsulasi (Data Hiding): Menyembunyikan atribut internal objek (diberi modifier private) dan hanya memperbolehkan akses melalui method perantara (public getter dan setter). Tujuannya adalah menjamin konsistensi data, keamanan, dan modularitas.",
      "4 Tingkat Hak Akses (Access Modifiers):\n  • private: Hanya dapat diakses oleh kode di dalam kelas yang sama.\n  • default (package-private, tanpa keyword): Dapat diakses oleh semua kelas yang berada dalam package yang sama.\n  • protected: Dapat diakses oleh kelas dalam package yang sama DAN seluruh subclass (kelas turunan) meskipun berada di package berbeda.\n  • public: Dapat diakses oleh semua kelas dari package manapun secara terbuka.",
      "Aturan Kelas Tingkat Atas (Top-level Class): File Java luar hanya boleh bertipe public atau default (tidak boleh private/protected). Konstruktor private dapat digunakan untuk mencegah instansiasi dari luar (pola Singleton).",
      "Getter & Setter: Method setter bertipe 'void' dan bertindak memvalidasi data masukan (misal menolak nilai negatif sebelum mengisi atribut). Method setter umumnya 'public', BUKAN 'private'. Method getter bertipe return sesuai atribut (diawali 'is' untuk tipe boolean).",
      "Keyword 'final': Variabel yang dideklarasikan 'final' bersifat konstan (read-only) dan hanya dapat diisi satu kali saat deklarasi atau di dalam konstruktor."
    ]
  },
  {
    title: "4. Method, Modularitas, Call Stack & Strictly Pass-by-Value",
    points: [
      "Dekomposisi & Modularitas: Memecah kode menjadi method-method spesifik yang mandiri (fan-in tinggi, fan-out rendah) guna mempermudah pemeliharaan, debugging, dan reusability.",
      "Fungsi vs Prosedur: Method bernilai balik (memiliki tipe return dan instruksi 'return ekspresi;') berperan sebagai fungsi dan dapat langsung dipakai dalam ekspresi matematika. Method bertipe 'void' berperan sebagai prosedur; instruksi 'return;' kosong diperbolehkan untuk keluar awal dari prosedur.",
      "Mekanisme Call Stack Frame: Pemanggilan method mendorong stack frame baru ke Stack memori (menyimpan parameter dan variabel lokal). Setelah 'return', stack frame dilepas seketika (LIFO).",
      "Strictly Pass-by-Value (Primitif vs Objek/Array):\n  • Variabel Primitif: Nilai numerik disalin ke parameter. Perubahan nilai di dalam method TIDAK mempengaruhi variabel asli di pemanggil.\n  • Variabel Referensi (Array & Objek): Nilai alamat memori (pointer) disalin. Melalui alamat salinan tersebut, mutasi elemen array atau atribut objek di memori Heap bersifat PERMANEN terhadap objek pemanggil. Namun, menugaskan objek baru (arr = new int[] atau obj = new Objek()) hanya mengubah pointer lokal parameter dan tidak mengubah objek pemanggil.",
      "Strategi Algoritmik: Perbandingan Brute-Force dengan Algoritma Euclid untuk FPB: FPB(x, y) = FPB(y, x % y) dengan base case y == 0 menghasilkan solusi eksponensial lebih cepat."
    ]
  },
  {
    title: "5. Metode Rekursif & Anggota Static vs Non-Static",
    points: [
      "Konsep Rekursi: Method yang memanggil dirinya sendiri untuk menyelesaikan submasalah yang lebih kecil. Harus memiliki dua elemen: Base Case (kondisi berhenti) dan Recursive Case (langkah pemanggilan diri sendiri).",
      "Bahaya StackOverflowError: Rekursi tanpa base case atau kondisi penghenti yang salah akan memanggil diri sendiri tanpa henti hingga memori call stack habis, menghasilkan runtime error java.lang.StackOverflowError.",
      "Rekursi vs Iterasi: Rekursi mengalokasikan stack frame baru untuk setiap pemanggilan (lebih boros memori dibanding perulangan for/while), namun memberikan solusi yang sangat elegan dan ringkas untuk masalah hierarkis seperti Faktorial (n! = n * (n-1)!) dan Fibonacci (fib(n) = fib(n-1) + fib(n-2)).",
      "Static Variable (Class Field): Dideklarasikan dengan keyword 'static', hanya ada SATU salinan di memori untuk seluruh kelas, dan dibagi bersama (shared) oleh seluruh objek yang diinstansiasi.",
      "Static Method: Melekat pada kelas dan dipanggil melalui 'NamaKelas.namaMethod()'.",
      "Larangan Akses Non-Static dari Static Context: Method static TIDAK DAPAT mengakses variabel instance atau memanggil method non-static secara langsung tanpa membuat objek terlebih dahulu (Compile Error: 'cannot make a static reference to the non-static field').",
      "Alasan Method 'main' Bertipe Static: JVM harus dapat mengeksekusi method main sebelum ada objek apapun yang diinstansiasi di memori."
    ]
  },
  {
    title: "6. Pembahasan Trik & Jebakan Kuis/UAS Pemdas (Bocoran Soal)",
    points: [
      "Jebakan Mobil warna = warna: Parameter 'warna' menimpa dirinya sendiri (variable shadowing). Atribut 'this.warna' tetap null. Saat method berhenti() dipanggil, output mencetak 'mobil null berhenti'.",
      "Jebakan Lingkaran Counter Non-Static vs Static: Jika atribut total bertipe non-static, setiap objek memiliki total sendiri yang bernilai 1 (output: 5 1 10 1). Jika total bertipe static, total terakumulasi (output: 5 2 10 2). Jika jari-jari juga static, objek kedua menimpa jari-jari objek pertama (output: 10 2 10 2).",
      "Jebakan NullPointerException: Mendeklarasikan variabel objek tanpa instansiasi (misal 'Mahasiswa m = null; m.sapa();') menyebabkan java.lang.NullPointerException saat runtime.",
      "Jebakan Constructor Chaining this(): Panggilan this(...) HARUS menjadi baris pertama dalam konstruktor. Jika diletakkan di baris kedua, kode akan gagal kompilasi.",
      "Jebakan Overloading Constructor: 'public uts(int a)' dan 'public uts(int b)' adalah duplikat karena tipe datanya sama persis (keduanya menerima 1 parameter integer)."
    ]
  }
];

console.log("PEMDAS_DIKTAT defined with", PEMDAS_DIKTAT.length, "chapters");
