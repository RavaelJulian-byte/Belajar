import fs from "fs";

const kuis2PemdasBankSoal = `
  "kuis2": [
    {
      "id": "k2_1",
      "topic": "Method & Strictly Pass-by-Value",
      "question": "Perhatikan method Java yang memodifikasi parameter primitif dan array berikut. Berapakah nilai yang dicetak pada console saat method main dieksekusi?",
      "code": "public static void proses(int[] arr, int x) {\\n    arr[0] = 99;\\n    x = 50;\\n    arr = new int[]{1, 2, 3};\\n    arr[0] = 77;\\n}\\npublic static void main(String[] args) {\\n    int[] data = {10, 20};\\n    int val = 5;\\n    proses(data, val);\\n    System.out.println(data[0] + \\\" \\\" + val);\\n}",
      "options": [
        "99 5",
        "77 5",
        "99 50",
        "77 50",
        "10 5"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Java Strictly Pass-by-Value):\\n1. Java selalu meneruskan salinan nilai (copy of value).\\n2. Pada primitif: Nilai val (5) disalin ke x. Mengubah x = 50 di method hanya berdampak pada variabel lokal x; variabel val di main tetap 5.\\n3. Pada array/objek: Yang disalin adalah referensi alamat memorinya. Baris arr[0] = 99 memodifikasi langsung elemen objek array di Heap yang ditunjuk bersama oleh data dan arr, sehingga data[0] menjadi 99.\\n4. Jebakan Re-assignment: Baris arr = new int[]{1,2,3} membuat objek baru di Heap dan menugaskannya ke referensi lokal arr. Perubahan arr[0] = 77 berikutnya hanya berpengaruh ke objek baru tersebut dan sama sekali TIDAK mengubah referensi data di main!\\n\\n🎯 Jawaban Akhir:\\n99 5 (Opsi A)."
    },
    {
      "id": "k2_2",
      "topic": "Tracing Rekursi & Call Stack",
      "question": "Diberikan sebuah method rekursif berikut. Berapakah nilai kembalian dari pemanggilan hitung(5)?",
      "code": "public static int hitung(int n) {\\n    if (n <= 1) return 1;\\n    if (n % 2 == 0) return n + hitung(n / 2);\\n    return hitung(n - 1) + hitung(n - 2);\\n}",
      "options": [
        "11",
        "15",
        "9",
        "8",
        "13"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Tracing Call Stack Rekursi):\\nMari evaluasi dari nilai dasar ke atas:\\n• hitung(1) = 1 (base case)\\n• hitung(2): n genap → 2 + hitung(1) = 2 + 1 = 3\\n• hitung(3): n ganjil → hitung(2) + hitung(1) = 3 + 1 = 4\\n• hitung(4): n genap → 4 + hitung(2) = 4 + 3 = 7\\n• hitung(5): n ganjil → hitung(4) + hitung(3) = 7 + 4 = 11\\n\\n🎯 Jawaban Akhir:\\n11 (Opsi A)."
    },
    {
      "id": "k2_3",
      "topic": "String Pool & Operator Perbandingan (== vs .equals())",
      "question": "Perhatikan inisialisasi objek String pada Java berikut. Apakah output yang dihasilkan saat kode dijalankan?",
      "code": "String s1 = \\\"Java\\\";\\nString s2 = \\\"Ja\\\" + \\\"va\\\";\\nString s3 = new String(\\\"Java\\\");\\nString s4 = s3.intern();\\nSystem.out.print((s1 == s2) + \\\" \\\");\\nSystem.out.print((s1 == s3) + \\\" \\\");\\nSystem.out.print(s1.equals(s3) + \\\" \\\");\\nSystem.out.print(s1 == s4);",
      "options": [
        "true false true true",
        "true true true true",
        "false false true true",
        "true false true false",
        "false true false true"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (String Pool Semantics):\\n1. (s1 == s2): Literal String konstan digabungkan saat compile-time (constant folding). Keduanya merujuk ke objek literal yang sama di String Constant Pool → true.\\n2. (s1 == s3): keyword new String(...) memaksa alokasi objek baru di memori Heap di luar String Pool. Operator == membandingkan alamat memori → false.\\n3. s1.equals(s3): Method .equals() membandingkan isi nilai teks karakter per karakter, keduanya bernilai \\\"Java\\\" → true.\\n4. (s1 == s4): Method .intern() mengambil referensi kanonik dari String Pool, yang identik dengan alamat s1 → true.\\n\\n🎯 Jawaban Akhir:\\ntrue false true true (Opsi A)."
    },
    {
      "id": "k2_4",
      "topic": "Array Multidimensi (Ragged Array) Traversal",
      "question": "Diberikan array dua dimensi tak beraturan (ragged array) berikut. Berapakah nilai variabel total setelah kedua perulangan selesai dieksekusi?",
      "code": "int[][] matriks = {\\n    {1, 2},\\n    {3, 4, 5},\\n    {6}\\n};\\nint total = 0;\\nfor (int i = 0; i < matriks.length; i++) {\\n    for (int j = 0; j < matriks[i].length; j++) {\\n        if ((i + j) % 2 == 0) total += matriks[i][j];\\n    }\\n}\\nSystem.out.println(total);",
      "options": [
        "11",
        "10",
        "15",
        "9",
        "13"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Tracing Indeks Ragged Array):\\nKondisi filter: (i + j) bernilai genap.\\n• Baris i = 0:\\n  - j = 0: (0+0)=0 (genap) → total += matriks[0][0] = 1\\n  - j = 1: (0+1)=1 (ganjil, diabaikan)\\n• Baris i = 1:\\n  - j = 0: (1+0)=1 (ganjil, diabaikan)\\n  - j = 1: (1+1)=2 (genap) → total += matriks[1][1] = 4\\n  - j = 2: (1+2)=3 (ganjil, diabaikan)\\n• Baris i = 2:\\n  - j = 0: (2+0)=2 (genap) → total += matriks[2][0] = 6\\nTotal akhir = 1 + 4 + 6 = 11.\\n\\n🎯 Jawaban Akhir:\\n11 (Opsi A)."
    },
    {
      "id": "k2_5",
      "topic": "Algoritma Binary Search Trace",
      "question": "Sebuah array terurut didefinisikan sebagai: int[] arr = {3, 7, 12, 19, 24, 31, 45, 52, 60};. Berapa kali perbandingan elemen array (arr[mid]) yang terjadi untuk menemukan target angka 45 menggunakan algoritma Binary Search standar?",
      "code": "// Target: 45\\n// arr: [3, 7, 12, 19, 24, 31, 45, 52, 60] (panjang = 9, indeks 0..8)\\n// low = 0, high = 8",
      "options": [
        "2 kali perbandingan",
        "3 kali perbandingan",
        "4 kali perbandingan",
        "1 kali perbandingan",
        "5 kali perbandingan"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Langkah Eksekusi Binary Search):\\n• Iterasi 1:\\n  low = 0, high = 8.\\n  mid = (0 + 8) / 2 = 4.\\n  Perbandingan ke-1: arr[4] = 24. Karena target 45 > 24, geser pencarian ke kanan: low = mid + 1 = 5.\\n• Iterasi 2:\\n  low = 5, high = 8.\\n  mid = (5 + 8) / 2 = 6.\\n  Perbandingan ke-2: arr[6] = 45. Karena target 45 == 45, elemen ditemukan! Pencarian berhenti.\\nTotal perbandingan = tepat 2 kali.\\n\\n🎯 Jawaban Akhir:\\n2 kali perbandingan (Opsi A)."
    },
    {
      "id": "k2_6",
      "topic": "Algoritma Pengurutan (Bubble Sort Pass 1)",
      "question": "Diberikan array belum terurut: int[] arr = {35, 12, 8, 42, 19};. Bagaimanakah susunan isi array tersebut setelah selesai putaran pertama (Pass 1) pada algoritma Bubble Sort urutan menaik (ascending)?",
      "code": "// Array Awal: [35, 12, 8, 42, 19]\\n// Bubble Sort membandingkan pasangan elemen bertetangga (arr[j] > arr[j+1])",
      "options": [
        "{12, 8, 35, 19, 42}",
        "{8, 12, 19, 35, 42}",
        "{12, 35, 8, 19, 42}",
        "{35, 8, 12, 19, 42}",
        "{8, 12, 35, 42, 19}"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Tracing Putaran 1 Bubble Sort):\\nArray awal: [35, 12, 8, 42, 19]\\n1. Bandingkan indeks 0 & 1 (35 > 12) → Tukar: [12, 35, 8, 42, 19]\\n2. Bandingkan indeks 1 & 2 (35 > 8) → Tukar: [12, 8, 35, 42, 19]\\n3. Bandingkan indeks 2 & 3 (35 < 42) → Tidak tukar: [12, 8, 35, 42, 19]\\n4. Bandingkan indeks 3 & 4 (42 > 19) → Tukar: [12, 8, 35, 19, 42]\\nSetelah Pass 1 selesai, elemen terbesar (42) telah bergeser ke posisi paling belakang.\\n\\n🎯 Jawaban Akhir:\\n{12, 8, 35, 19, 42} (Opsi A)."
    },
    {
      "id": "k2_7",
      "topic": "Static Variable vs Instance Variable",
      "question": "Perhatikan kelas Java berikut. Apakah output yang dihasilkan saat method main dijalankan?",
      "code": "class Counter {\\n    static int globalCount = 0;\\n    int instanceCount = 0;\\n    public Counter() {\\n        globalCount++;\\n        instanceCount++;\\n    }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Counter c1 = new Counter();\\n        Counter c2 = new Counter();\\n        Counter c3 = new Counter();\\n        System.out.println(c1.globalCount + \\\" \\\" + c1.instanceCount + \\\" \\\" + c3.instanceCount);\\n    }\\n}",
      "options": [
        "3 1 1",
        "3 3 3",
        "1 1 1",
        "3 1 3",
        "1 3 3"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Static vs Instance Variable):\\n• Variabel static (globalCount) adalah variabel level kelas (Class Variable). Hanya ada 1 salinan di memori untuk semua objek. Karena konstruktor dipanggil 3 kali (c1, c2, c3), nilai globalCount menjadi 3.\\n• Variabel non-static (instanceCount) adalah variabel milik masing-masing objek (Instance Variable). Setiap objek baru memiliki salinan sendiri yang dimulai dari 0 dan di-increment 1 kali di konstruktornya masing-masing.\\n• c1.globalCount membaca variabel bersama (3), c1.instanceCount bernilai 1, dan c3.instanceCount bernilai 1.\\n\\n🎯 Jawaban Akhir:\\n3 1 1 (Opsi A)."
    },
    {
      "id": "k2_8",
      "topic": "Constructor Chaining: this() dan super()",
      "question": "Perhatikan hierarki kelas dan konstruktor berikut. Apa urutan teks yang dicetak ke layar saat baris new Anak(); dieksekusi?",
      "code": "class Induk {\\n    Induk() { System.out.print(\\\"A \\\"); }\\n    Induk(int x) { System.out.print(\\\"B\\\" + x + \\\" \\\"); }\\n}\\nclass Anak extends Induk {\\n    Anak() {\\n        this(10);\\n        System.out.print(\\\"C \\\");\\n    }\\n    Anak(int y) {\\n        super(y);\\n        System.out.print(\\\"D\\\" + y + \\\" \\\");\\n    }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        new Anak();\\n    }\\n}",
      "options": [
        "B10 D10 C ",
        "A D10 C ",
        "B10 C D10 ",
        "A B10 D10 C ",
        "Compile Error: Recursive constructor invocation"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Alur Constructor Chaining):\\n1. new Anak() memanggil konstruktor Anak().\\n2. Baris pertama Anak() memanggil this(10) → melompat ke Anak(int y).\\n3. Baris pertama Anak(10) memanggil super(10) → melompat ke Induk(int x).\\n4. Induk(10) mencetak: \\\"B10 \\\".\\n5. Eksekusi kembali ke Anak(10), mencetak: \\\"D10 \\\".\\n6. Eksekusi kembali ke Anak(), mencetak: \\\"C \\\".\\nUrutan lengkap: B10 D10 C .\\n\\n🎯 Jawaban Akhir:\\nB10 D10 C (Opsi A)."
    },
    {
      "id": "k2_9",
      "topic": "Polimorfisme & Dynamic Method Dispatch vs Field Hiding",
      "question": "Perhatikan kode Java berikut yang melibatkan pewarisan class. Apakah output yang dicetak ke konsol?",
      "code": "class Hewan {\\n    int id = 1;\\n    void suara() { System.out.print(\\\"Hewan-\\\" + id + \\\" \\\"); }\\n}\\nclass Kucing extends Hewan {\\n    int id = 2;\\n    void suara() { System.out.print(\\\"Meow-\\\" + id + \\\" \\\"); }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Hewan h = new Kucing();\\n        h.suara();\\n        System.out.println(h.id);\\n    }\\n}",
      "options": [
        "Meow-2 1",
        "Meow-2 2",
        "Hewan-1 1",
        "Hewan-1 2",
        "Compile Error: Incompatible types"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Dynamic Dispatch vs Field Hiding):\\n1. Pemanggilan Method bersifat Polimorfik (Dynamic Dispatch): Saat h.suara() dipanggil, JVM melihat objek aktual di Heap pada saat runtime yaitu Kucing. Maka method Kucing.suara() yang dieksekusi, mencetak \\\"Meow-2 \\\".\\n2. Akses Variabel/Field TIDAK bersifat Polimorfik (Field Hiding): Akses h.id diselesaikan pada saat compile-time berdasarkan tipe referensinya (Hewan). Karena tipe referensinya adalah Hewan, maka nilai Hewan.id (1) yang diambil.\\n\\n🎯 Jawaban Akhir:\\nMeow-2 1 (Opsi A)."
    },
    {
      "id": "k2_10",
      "topic": "Array of Objects & Inisialisasi Memori Heap",
      "question": "Perhatikan deklarasi array objek berikut. Apa yang terjadi saat program dijalankan?",
      "code": "class Mahasiswa {\\n    String nama;\\n    Mahasiswa(String n) { this.nama = n; }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Mahasiswa[] daftar = new Mahasiswa[3];\\n        daftar[0] = new Mahasiswa(\\\"Budi\\\");\\n        System.out.println(daftar[1].nama);\\n    }\\n}",
      "options": [
        "Runtime Exception: java.lang.NullPointerException karena elemen daftar[1] masih bernilai null",
        "Mencetak 'null'",
        "Mencetak string kosong \"\"",
        "Compile Error: Array elements not fully initialized",
        "Mencetak 'Budi'"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Instansiasi Array Objek):\\n• Saat new Mahasiswa[3] dieksekusi, Java hanya mengalokasikan wadah array berisi 3 slot referensi. Setiap slot secara default diisi nilai null.\\n• daftar[0] telah diisi dengan objek Mahasiswa baru, namun daftar[1] dan daftar[2] masih bernilai null.\\n• Mencoba mengakses atribut atau method dari referensi yang bernilai null (daftar[1].nama) akan memicu runtime error NullPointerException.\\n\\n🎯 Jawaban Akhir:\\nRuntime Exception: java.lang.NullPointerException (Opsi A)."
    },
    {
      "id": "k2_11",
      "topic": "Method Overloading & Widening Conversion",
      "question": "Perhatikan aturan resolusi method overloading pada kode Java berikut. Apa output yang dihasilkan?",
      "code": "class Hitung {\\n    public void cetak(int x) { System.out.print(\\\"Int-\\\" + x + \\\" \\\"); }\\n    public void cetak(double x) { System.out.print(\\\"Double-\\\" + x + \\\" \\\"); }\\n}\\npublic class Main {\\n    public static void main(String[] args) {\\n        Hitung h = new Hitung();\\n        h.cetak(5);\\n        h.cetak('A');\\n        h.cetak(3.5f);\\n    }\\n}",
      "options": [
        "Int-5 Int-65 Double-3.5 ",
        "Int-5 Double-65.0 Double-3.5 ",
        "Int-5 Double-A Double-3.5 ",
        "Compile Error: Ambiguous method call",
        "Int-5 Int-A Double-3.5 "
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Hierarki Widening Primitive Overloading):\\nHierarki pelebaran tipe: byte → short → int → long → float → double, serta char → int.\\n1. h.cetak(5): Literal 5 bertipe int cocok persis dengan cetak(int) → \\\"Int-5 \\\".\\n2. h.cetak('A'): Tipe char (16-bit) dilebarkan ke int (32-bit) dengan nilai kode ASCII 65 sebelum mencapai double → \\\"Int-65 \\\".\\n3. h.cetak(3.5f): Literal 3.5f bertipe float (32-bit) dilebarkan ke double (64-bit) → \\\"Double-3.5 \\\".\\n\\n🎯 Jawaban Akhir:\\nInt-5 Int-65 Double-3.5 (Opsi A)."
    },
    {
      "id": "k2_12",
      "topic": "Exception Handling & Blok finally Return",
      "question": "Perhatikan penanganan eksepsi berikut. Berapakah nilai yang dicetak oleh method main?",
      "code": "public static int cekStatus() {\\n    try {\\n        int hasil = 10 / 0;\\n        return 1;\\n    } catch (ArithmeticException e) {\\n        return 2;\\n    } finally {\\n        return 3;\\n    }\\n}\\npublic static void main(String[] args) {\\n    System.out.println(cekStatus());\\n}",
      "options": [
        "3",
        "2",
        "1",
        "Program crash dengan java.lang.ArithmeticException: / by zero",
        "Compile Error: Unreachable code"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Aturan Mutlak Blok finally):\\n1. Pembagian 10 / 0 memicu ArithmeticException.\\n2. Blok catch menangkap eksepsi dan menyiapkan nilai kembalian 2.\\n3. Namun, blok finally DIJAMIN selalu dieksekusi sebelum method selesai mengembalikan nilai.\\n4. Jika blok finally memuat instruksi return eksplisit (return 3;), maka return dari finally akan menimpa (override) semua pending return dari blok try maupun catch!\\n\\n🎯 Jawaban Akhir:\\n3 (Opsi A)."
    },
    {
      "id": "k2_13",
      "topic": "String Manipulation: substring dan indexOf",
      "question": "Perhatikan potongan kode manipulasi String berikut. Apakah output yang akan ditampilkan di layar?",
      "code": "String text = \\\"Belajar-Java-Dasar\\\";\\nint idx1 = text.indexOf(\\\"-\\\");\\nint idx2 = text.lastIndexOf(\\\"-\\\");\\nString sub = text.substring(idx1 + 1, idx2);\\nSystem.out.println(sub.toUpperCase() + \\\" \\\" + sub.length());",
      "options": [
        "JAVA 4",
        "BELAJAR 7",
        "DASAR 5",
        "JAVA-DASAR 10",
        "-JAVA- 6"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (String Substring Indexing):\\n• Teks: \\\"Belajar-Java-Dasar\\\"\\n• idx1 = text.indexOf(\\\"-\\\") → karakter '-' pertama berada di indeks 7.\\n• idx2 = text.lastIndexOf(\\\"-\\\") → karakter '-' terakhir berada di indeks 12.\\n• text.substring(7 + 1, 12) = text.substring(8, 12). Mengambil karakter mulai dari indeks 8 sampai 11 (indeks 12 eksklusif), yaitu \\\"Java\\\".\\n• sub.toUpperCase() menghasilkan \\\"JAVA\\\" dan panjang karakternya sub.length() adalah 4.\\n\\n🎯 Jawaban Akhir:\\nJAVA 4 (Opsi A)."
    },
    {
      "id": "k2_14",
      "topic": "Matriks 2D: Selisih Diagonal Utama & Sekunder",
      "question": "Diberikan matriks persegi 3x3 berikut. Berapakah nilai yang dicetak oleh variabel selisih?",
      "code": "int[][] m = {\\n    {2, 4, 6},\\n    {1, 3, 5},\\n    {7, 8, 9}\\n};\\nint diagUtama = 0;\\nint diagSekunder = 0;\\nint n = m.length;\\nfor (int i = 0; i < n; i++) {\\n    diagUtama += m[i][i];\\n    diagSekunder += m[i][n - 1 - i];\\n}\\nint selisih = diagUtama - diagSekunder;\\nSystem.out.println(selisih);",
      "options": [
        "-2",
        "2",
        "0",
        "4",
        "-4"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Diagonal Matriks Persegi):\\n• Diagonal Utama (m[i][i]):\\n  i = 0 → m[0][0] = 2\\n  i = 1 → m[1][1] = 3\\n  i = 2 → m[2][2] = 9\\n  diagUtama = 2 + 3 + 9 = 14.\\n• Diagonal Sekunder (m[i][n - 1 - i], n = 3):\\n  i = 0 → m[0][2] = 6\\n  i = 1 → m[1][1] = 3\\n  i = 2 → m[2][0] = 7\\n  diagSekunder = 6 + 3 + 7 = 16.\\n• Selisih = 14 - 16 = -2.\\n\\n🎯 Jawaban Akhir:\\n-2 (Opsi A)."
    },
    {
      "id": "k2_15",
      "topic": "Rekursi Pembalik String via Call Stack",
      "question": "Perhatikan fungsi rekursif untuk membalik susunan karakter string berikut. Apakah hasil output dari pemanggilan balik(\\\"CODE\\\")?",
      "code": "public static String balik(String s) {\\n    if (s.isEmpty()) return s;\\n    return balik(s.substring(1)) + s.charAt(0);\\n}\\npublic static void main(String[] args) {\\n    System.out.println(balik(\\\"CODE\\\"));\\n}",
      "options": [
        "EDOC",
        "CODE",
        "E",
        "C",
        "StackOverflowError"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat (Unwinding Rekursi String):\\n• balik(\\\"CODE\\\") = balik(\\\"ODE\\\") + 'C'\\n• balik(\\\"ODE\\\")  = balik(\\\"DE\\\") + 'O'\\n• balik(\\\"DE\\\")   = balik(\\\"E\\\") + 'D'\\n• balik(\\\"E\\\")    = balik(\\\"\\\") + 'E'\\n• balik(\\\"\\\")    = \\\"\\\" (base case tercapai)\\nProses penggabungan mundur (unwinding):\\n\\\"\\\" + 'E' = \\\"E\\\"\\n\\\"E\\\" + 'D' = \\\"ED\\\"\\n\\\"ED\\\" + 'O' = \\\"EDO\\\"\\n\\\"EDO\\\" + 'C' = \\\"EDOC\\\".\\n\\n🎯 Jawaban Akhir:\\nEDOC (Opsi A)."
    }
  ],
`;

const kuis2ModuleName = `  "kuis2": "🎯 SIMULASI & PREDIKSI KUIS 2 (Method, Rekursi, Array 2D & OOP)",`;

let pemdas = fs.readFileSync("data/matkul/pemdas.js", "utf8");

// 1. Insert kuis2PemdasBankSoal right after "export const BANK_SOAL = {"
pemdas = pemdas.replace(
  /export const BANK_SOAL = \{/,
  `export const BANK_SOAL = {\n${kuis2PemdasBankSoal}`
);

// 2. Insert kuis2ModuleName right after "export const MODULE_NAMES = {"
pemdas = pemdas.replace(
  /export const MODULE_NAMES = \{/,
  `export const MODULE_NAMES = {\n${kuis2ModuleName}`
);

fs.writeFileSync("data/matkul/pemdas.js", pemdas, "utf8");
console.log("Successfully injected Kuis 2 drill into data/matkul/pemdas.js!");
