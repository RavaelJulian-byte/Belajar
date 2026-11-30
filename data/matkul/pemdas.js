export const BANK_SOAL = {
  "uas": [
    {
        "id": "uas_1",
        "topic": "OOP: Constructor Overloading & Output",
        "question": "Apa output kode berikut?",
        "code": "class Mobil {\n  String warna;\n  Mobil() { System.out.println(\"konstruktor tanpa parameter\"); }\n  Mobil(String w) { this.warna = w; System.out.println(\"konstruktor mobil \" + w); }\n  Mobil(int kec) { System.out.println(\"konstruktor mobil berjalan dengan kecepatan \" + kec); }\n}\n// main:\nMobil m1 = new Mobil();\nMobil m2 = new Mobil(\"HIJAU\");\nMobil m3 = new Mobil(100);",
        "options": [
            "konstruktor tanpa parameter\nkonstruktor mobil HIJAU\nkonstruktor mobil berjalan dengan kecepatan 100",
            "konstruktor mobil HIJAU\nkonstruktor mobil berjalan dengan kecepatan 100\nkonstruktor tanpa parameter",
            "Compile error: constructor not found",
            "konstruktor tanpa parameter\nkonstruktor mobil berjalan dengan kecepatan 100\nkonstruktor mobil HIJAU",
            "null\nHIJAU\n100"
        ],
        "correct": 0,
        "explanation": "📌 Constructor overloading: Java memilih konstruktor berdasarkan tipe argumen.\n• new Mobil() → konstruktor tanpa parameter\n• new Mobil(\"HIJAU\") → konstruktor 1 String → mencetak \"konstruktor mobil HIJAU\"\n• new Mobil(100) → konstruktor 1 int → mencetak \"konstruktor mobil berjalan dengan kecepatan 100\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_2",
        "topic": "OOP: Variable Shadowing & this keyword",
        "question": "Apa output kode berikut?",
        "code": "class Mobil {\n  String warna;\n  Mobil(String warna) {\n    warna = warna; // tanpa this!\n    System.out.println(\"konstruktor mobil \" + warna);\n  }\n  void berhenti() { System.out.println(\"mobil \" + warna + \" berhenti\"); }\n}\n// main:\nMobil m2 = new Mobil(\"HIJAU\");\nm2.berhenti();",
        "options": [
            "konstruktor mobil HIJAU\nmobil null berhenti",
            "konstruktor mobil HIJAU\nmobil HIJAU berhenti",
            "konstruktor mobil null\nmobil null berhenti",
            "Compile error",
            "konstruktor mobil null\nmobil HIJAU berhenti"
        ],
        "correct": 0,
        "explanation": "📌 Variable Shadowing:\n• warna = warna; tanpa this → parameter menimpa dirinya sendiri, field instance warna TIDAK diisi → tetap null.\n• Saat konstruktor dipanggil, parameter warna masih \"HIJAU\" → println mencetak \"konstruktor mobil HIJAU\".\n• Saat berhenti() dipanggil, this.warna == null → \"mobil null berhenti\".\n\n🎯 Gunakan this.warna = warna; agar benar.\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_3",
        "topic": "OOP: Instance vs Static Variable (non-static)",
        "question": "Apa output kode berikut?",
        "code": "class Lingkaran {\n  private int jari2;\n  private int total = 0;\n  Lingkaran(int r) { jari2 = r; total++; }\n  void cetak() { System.out.print(jari2 + \" \"); System.out.print(total + \" \"); }\n}\n// main:\nLingkaran c1 = new Lingkaran(5);\nLingkaran c2 = new Lingkaran(10);\nc1.cetak();\nc2.cetak();",
        "options": [
            "5 1 10 1",
            "5 2 10 2",
            "10 2 10 2",
            "5 1 10 2",
            "5 0 10 0"
        ],
        "correct": 0,
        "explanation": "📌 Instance variable: total dideklarasikan tanpa static.\n• c1 punya total sendiri: c1.total = 0 + 1 = 1\n• c2 punya total sendiri: c2.total = 0 + 1 = 1\n• c1.cetak() → \"5 1 \"\n• c2.cetak() → \"10 1 \"\n\n🎯 Jawaban: 5 1 10 1 (Opsi A)."
    },
    {
        "id": "uas_4",
        "topic": "OOP: Static Variable (shared counter)",
        "question": "Apa output kode berikut?",
        "code": "class Lingkaran {\n  private int jari2;\n  private static int total = 0;\n  Lingkaran(int r) { jari2 = r; total++; }\n  void cetak() { System.out.print(jari2 + \" \"); System.out.print(total + \" \"); }\n}\n// main:\nLingkaran c1 = new Lingkaran(5);\nLingkaran c2 = new Lingkaran(10);\nc1.cetak();\nc2.cetak();",
        "options": [
            "5 2 10 2",
            "5 1 10 1",
            "5 1 10 2",
            "10 2 10 2",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Static variable dibagi antar semua objek:\n• c1 dibuat → total naik dari 0 ke 1\n• c2 dibuat → total naik dari 1 ke 2\n• c1.cetak() → jari2=5, total=2 → \"5 2 \"\n• c2.cetak() → jari2=10, total=2 → \"10 2 \"\n\n🎯 Jawaban: 5 2 10 2 (Opsi A)."
    },
    {
        "id": "uas_5",
        "topic": "OOP: Static Field & Static Jari (all static)",
        "question": "Apa output kode berikut?",
        "code": "class Lingkaran {\n  private static int jari2;\n  private static int total = 0;\n  Lingkaran(int r) { jari2 = r; total++; }\n  void cetak() { System.out.print(jari2 + \" \"); System.out.print(total + \" \"); }\n}\n// main:\nLingkaran c1 = new Lingkaran(5);\nLingkaran c2 = new Lingkaran(10);\nc1.cetak();\nc2.cetak();",
        "options": [
            "10 2 10 2",
            "5 1 10 1",
            "5 2 10 2",
            "5 1 10 2",
            "10 1 10 2"
        ],
        "correct": 0,
        "explanation": "📌 Jika jari2 juga static:\n• c1 dibuat(5): jari2=5, total=1\n• c2 dibuat(10): jari2=10 (menimpa 5!), total=2\n• c1.cetak() → jari2=10 (shared!), total=2 → \"10 2 \"\n• c2.cetak() → jari2=10, total=2 → \"10 2 \"\n\n🎯 Jawaban: 10 2 10 2 (Opsi A)."
    },
    {
        "id": "uas_6",
        "topic": "Constructor: Sintaks Instansiasi yang Benar",
        "question": "Mana deklarasi yang benar untuk membuat objek dari kelas Kotak?",
        "code": "// Kelas Kotak tidak memiliki konstruktor eksplisit\nclass Kotak {\n  double sisi;\n}",
        "options": [
            "Kotak obj = new Kotak();",
            "Kotak obj = new Kotak;",
            "new Kotak obj = Kotak();",
            "Kotak obj;",
            "Kotak obj = Kotak.new();"
        ],
        "correct": 0,
        "explanation": "📌 Sintaks instansiasi:\nTipeKelas namaVar = new TipeKelas();\n• \"Kotak obj\" → mendeklarasikan variabel referensi bertipe Kotak\n• \"new Kotak()\" → mengalokasikan memori dan memanggil default constructor\nJika tidak ada konstruktor eksplisit, compiler otomatis membuat default constructor kosong.\n\n🎯 Jawaban: Kotak obj = new Kotak(); (Opsi A)."
    },
    {
        "id": "uas_7",
        "topic": "Constructor: Instansiasi dengan Parameter",
        "question": "Mana pemanggilan konstruktor yang benar untuk PersegiPanjang(double panjang, double lebar)?",
        "code": "class PersegiPanjang {\n  double p, l;\n  PersegiPanjang(double panjang, double lebar) {\n    this.p = panjang; this.l = lebar;\n  }\n}",
        "options": [
            "PersegiPanjang pp = new PersegiPanjang(10.5, 6);",
            "PersegiPanjang pp = new PersegiPanjang();",
            "PersegiPanjang pp = PersegiPanjang(10.5, 6);",
            "PersegiPanjang pp = new PersegiPanjang(10.5);",
            "PersegiPanjang(10.5, 6) pp = new PersegiPanjang();"
        ],
        "correct": 0,
        "explanation": "📌 Konstruktor PersegiPanjang(double, double) butuh 2 argumen double:\n• new PersegiPanjang(10.5, 6) → valid: 10.5 (double) dan 6 (int widened ke double)\n• Opsi B: 0 argumen → compile error (no default constructor)\n• Opsi C: tanpa new → tidak valid\n• Opsi D: 1 argumen → compile error\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_8",
        "topic": "Constructor Overloading: Signature yang Tidak Valid",
        "question": "Pasangan overloading konstruktor mana yang TIDAK VALID (menyebabkan compile error)?",
        "code": "class Demo {\n  // Pilih pasangan yang salah:\n}",
        "options": [
            "public Demo(int a) {} dan public Demo(int b) {}",
            "public Demo() {} dan public Demo(int a, int b) {}",
            "public Demo(double a) {} dan public Demo(int b) {}",
            "public Demo() {} dan public Demo(int a) {}",
            "public Demo(double a) {} dan public Demo(float b) {}"
        ],
        "correct": 0,
        "explanation": "📌 Overloading sah jika signature berbeda berdasarkan:\n1. Jumlah parameter\n2. Tipe data parameter\n3. Urutan tipe data parameter\n\n• Demo(int a) dan Demo(int b): nama parameter TIDAK mempengaruhi signature; keduanya sama-sama Demo(int) → COMPILE ERROR (duplicate method).\n• Opsi B, C, D, E: berbeda tipe atau jumlah → valid.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_9",
        "topic": "Enkapsulasi: Access Modifier & Private",
        "question": "Mana pernyataan yang BENAR tentang enkapsulasi?",
        "code": "class Student {\n  public int id;\n  protected String name;\n  private double gpa;\n}",
        "options": [
            "Atribut id dan name harus diubah menjadi private untuk enkapsulasi penuh",
            "Enkapsulasi mewajibkan semua method menjadi private",
            "Field gpa sudah benar; id dan name tidak perlu diubah",
            "Access modifier public pada id adalah praktek enkapsulasi yang baik",
            "Enkapsulasi tidak berlaku untuk tipe data primitif"
        ],
        "correct": 0,
        "explanation": "📌 Enkapsulasi = data hiding:\n• Semua atribut (field) sebaiknya private agar tidak dapat diakses langsung dari luar kelas.\n• Akses dikontrol melalui method public getter dan setter.\n• id (public) dan name (protected) melanggar prinsip enkapsulasi.\n• Method justru harus public (getter/setter) agar dapat diakses.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_10",
        "topic": "Enkapsulasi: Getter & Setter yang Salah",
        "question": "Pernyataan mana yang SALAH tentang getter dan setter?",
        "code": "class Produk {\n  private String nama;\n  private int harga;\n  // getter & setter ...\n}",
        "options": [
            "Method set biasanya visibility modifier-nya private",
            "Method set dapat memvalidasi data sebelum mengisi atribut",
            "Method get biasanya mengembalikan nilai atribut (return value)",
            "Method get biasanya menggunakan visibility public",
            "Method set biasanya tidak memiliki nilai balik (void)"
        ],
        "correct": 0,
        "explanation": "📌 Konvensi getter/setter:\n• setter HARUS public agar dapat dipanggil dari luar kelas → pernyataan \"set biasanya private\" adalah SALAH.\n• setter memang dapat memvalidasi data (benar).\n• getter mengembalikan nilai (benar).\n• getter public (benar).\n• setter void (benar).\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_11",
        "topic": "Static: Keyword untuk Shared Variable",
        "question": "Keyword apa yang digunakan agar variabel memberikan nilai yang sama saat diakses oleh semua objek dari kelas tersebut?",
        "code": "class Counter {\n  /*keyword*/ int hitungan = 0;\n  void tambah() { hitungan++; }\n}",
        "options": [
            "static",
            "final",
            "private",
            "public",
            "void"
        ],
        "correct": 0,
        "explanation": "📌 Static variable:\n• Melekat pada kelas, bukan pada instance objek.\n• Semua objek berbagi satu salinan yang sama.\n• Contoh: Counter.hitungan atau c1.hitungan mengakses data yang sama.\n• final: nilai konstan (read-only), bukan shared.\n\n🎯 Jawaban: static (Opsi A)."
    },
    {
        "id": "uas_12",
        "topic": "Static: Keyword untuk Read-Only / Konstanta",
        "question": "Keyword apa yang membuat variabel hanya dapat dibaca (read-only) oleh semua objek?",
        "code": "class Lingkaran {\n  /*keyword*/ double PI = 3.14;\n}",
        "options": [
            "final",
            "static",
            "private",
            "const",
            "readonly"
        ],
        "correct": 0,
        "explanation": "📌 final:\n• Nilai variabel final tidak bisa diubah setelah diinisialisasi.\n• const tidak ada di Java (itu keyword reserved tapi tidak digunakan).\n• static membuat variabel dibagi bersama, tapi nilainya bisa diubah.\n• Kombinasi static final umum untuk konstanta kelas: static final double PI = 3.14;\n\n🎯 Jawaban: final (Opsi A)."
    },
    {
        "id": "uas_13",
        "topic": "Static: Method Static vs Non-Static",
        "question": "Apa output kode berikut?",
        "code": "class MathUtil {\n  static int kuadrat(int x) { return x * x; }\n  int kubik(int x) { return x * x * x; }\n}\n// main:\nSystem.out.println(MathUtil.kuadrat(4));\nMathUtil m = new MathUtil();\nSystem.out.println(m.kubik(3));",
        "options": [
            "16\n27",
            "16\n9",
            "Compile error: cannot call static method on class",
            "4\n27",
            "Compile error: kubik is not static"
        ],
        "correct": 0,
        "explanation": "📌 Static method:\n• Dipanggil via NamaKelas.method() TANPA perlu objek.\n• MathUtil.kuadrat(4) = 4*4 = 16\n• Non-static method: perlu objek → m.kubik(3) = 3*3*3 = 27\n\n🎯 Jawaban: 16\\n27 (Opsi A)."
    },
    {
        "id": "uas_14",
        "topic": "Static: Akses Non-Static dari Static Context",
        "question": "Kode berikut menyebabkan error. Apa jenis error-nya?",
        "code": "class Demo {\n  int nilai = 10;\n  static void tampilkan() {\n    System.out.println(nilai); // masalah?\n  }\n}",
        "options": [
            "Compile error: cannot make a static reference to the non-static field nilai",
            "Runtime error: NullPointerException",
            "Output: 10",
            "Compile error: method tampilkan must be non-static",
            "Compile error: nilai belum diinisialisasi"
        ],
        "correct": 0,
        "explanation": "📌 Static context:\n• Method static tampilkan() dipanggil sebelum ada objek.\n• nilai adalah instance variable (non-static) → terkait dengan objek tertentu.\n• Mengakses nilai dari static method tanpa objek = COMPILE ERROR.\n• Solusi: buat objek dulu (Demo d = new Demo();) atau jadikan nilai static.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_15",
        "topic": "Rekursi: Tracing Faktorial",
        "question": "Berapa nilai yang dicetak?",
        "code": "static int faktorial(int n) {\n  if (n == 0) return 1;\n  return n * faktorial(n - 1);\n}\n// main:\nSystem.out.println(faktorial(5));",
        "options": [
            "120",
            "24",
            "60",
            "5",
            "Stack overflow error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing faktorial(5):\n• faktorial(5) = 5 × faktorial(4)\n• faktorial(4) = 4 × faktorial(3)\n• faktorial(3) = 3 × faktorial(2)\n• faktorial(2) = 2 × faktorial(1)\n• faktorial(1) = 1 × faktorial(0)\n• faktorial(0) = 1 (base case)\nMengembalikan: 1×1×2×3×4×5 = 120\n\n🎯 Jawaban: 120 (Opsi A)."
    },
    {
        "id": "uas_16",
        "topic": "Rekursi: Tracing Fibonacci",
        "question": "Berapa nilai yang dicetak?",
        "code": "static int fib(int n) {\n  if (n == 0) return 0;\n  if (n == 1) return 1;\n  return fib(n - 1) + fib(n - 2);\n}\n// main:\nSystem.out.println(fib(6));",
        "options": [
            "8",
            "13",
            "5",
            "21",
            "6"
        ],
        "correct": 0,
        "explanation": "📌 Deret Fibonacci: 0,1,1,2,3,5,8,13,...\n• fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5, fib(6)=8\n• Tracing: fib(6) = fib(5)+fib(4) = 5+3 = 8\n\n🎯 Jawaban: 8 (Opsi A)."
    },
    {
        "id": "uas_17",
        "topic": "Rekursi: Identifikasi Metode Rekursif",
        "question": "Mana dari pilihan berikut yang paling tepat mendeskripsikan kode ini?",
        "code": "static int hitung(int n) {\n  if (n <= 0) return 0;\n  return n + hitung(n - 1);\n}",
        "options": [
            "recursive method yang menghitung jumlah 1+2+...+n",
            "iterative method dengan for loop",
            "static method yang error karena tidak ada base case",
            "method yang selalu return 0",
            "method overloading"
        ],
        "correct": 0,
        "explanation": "📌 Ciri rekursi:\n• Method hitung memanggil dirinya sendiri (hitung(n-1)) → recursive method.\n• Base case: n <= 0 → return 0 (mencegah infinite recursion).\n• Efek: hitung(3) = 3 + hitung(2) = 3 + 2 + hitung(1) = 3+2+1+hitung(0) = 6.\n• Menghitung jumlah 1+2+...+n.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_18",
        "topic": "Rekursi: Stack Overflow",
        "question": "Apa yang terjadi saat kode ini dieksekusi?",
        "code": "static int tanpaBaseCase(int n) {\n  return n + tanpaBaseCase(n - 1);\n}\n// main:\nSystem.out.println(tanpaBaseCase(5));",
        "options": [
            "StackOverflowError saat runtime",
            "Output: 15",
            "Compile error: missing return statement",
            "Output: 5",
            "Output: 0"
        ],
        "correct": 0,
        "explanation": "📌 Rekursi tanpa base case:\n• tanpaBaseCase(5) → tanpaBaseCase(4) → ... → tanpaBaseCase(-∞)\n• Tidak ada kondisi penghenti → terus memanggil diri sendiri.\n• Stack frame terus menumpuk hingga memori stack habis.\n• Runtime error: java.lang.StackOverflowError\n\n🎯 Jawaban: StackOverflowError (Opsi A)."
    },
    {
        "id": "uas_19",
        "topic": "Method: Pass-by-Value Primitif",
        "question": "Apa output kode berikut?",
        "code": "static void tambah(int x) {\n  x = x + 10;\n}\n// main:\nint a = 5;\ntambah(a);\nSystem.out.println(a);",
        "options": [
            "5",
            "15",
            "10",
            "Compile error",
            "0"
        ],
        "correct": 0,
        "explanation": "📌 Pass-by-value untuk tipe primitif:\n• a = 5 dipass ke tambah(int x) → x adalah SALINAN dari a.\n• x = x + 10 → x menjadi 15, tapi SALINAN, bukan a asli.\n• Nilai a di pemanggil tetap 5.\n\n🎯 Jawaban: 5 (Opsi A)."
    },
    {
        "id": "uas_20",
        "topic": "Method: Pass-by-Reference Array",
        "question": "Apa output kode berikut?",
        "code": "static void ubah(int[] arr) {\n  arr[0] = 99;\n}\n// main:\nint[] data = {1, 2, 3};\nubah(data);\nSystem.out.println(data[0]);",
        "options": [
            "99",
            "1",
            "Compile error",
            "0",
            "3"
        ],
        "correct": 0,
        "explanation": "📌 Array adalah referensi:\n• data adalah variabel referensi yang menunjuk ke array {1,2,3} di heap.\n• ubah(data) → arr dan data menunjuk ke array YANG SAMA di heap.\n• arr[0] = 99 → mengubah elemen pertama array yang sama.\n• data[0] setelah pemanggilan = 99.\n\n🎯 Jawaban: 99 (Opsi A)."
    },
    {
        "id": "uas_21",
        "topic": "Method: Method Overloading",
        "question": "Apa output kode berikut?",
        "code": "static void cetak(int x) { System.out.println(\"int: \" + x); }\nstatic void cetak(double x) { System.out.println(\"double: \" + x); }\nstatic void cetak(String x) { System.out.println(\"String: \" + x); }\n// main:\ncetak(5);\ncetak(3.14);\ncetak(\"halo\");",
        "options": [
            "int: 5\ndouble: 3.14\nString: halo",
            "String: 5\nString: 3.14\nString: halo",
            "Compile error: duplicate method",
            "int: 5\nint: 3\nString: halo",
            "double: 5.0\ndouble: 3.14\nString: halo"
        ],
        "correct": 0,
        "explanation": "📌 Method Overloading:\n• Java memilih versi method berdasarkan tipe argumen saat kompilasi.\n• cetak(5) → cetak(int x) → \"int: 5\"\n• cetak(3.14) → cetak(double x) → \"double: 3.14\"\n• cetak(\"halo\") → cetak(String x) → \"String: halo\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_22",
        "topic": "OOP: Access Modifier Default",
        "question": "Atribut dengan access modifier default (tanpa keyword) dapat diakses oleh...",
        "code": "class Produk {\n  int harga; // default access modifier\n}",
        "options": [
            "kelas lain yang berada dalam package yang sama",
            "hanya kelas Produk sendiri",
            "semua kelas di manapun",
            "kelas Produk dan semua subclass-nya",
            "tidak bisa diakses sama sekali"
        ],
        "correct": 0,
        "explanation": "📌 Access Modifier Default (package-private):\n• private: hanya kelas sendiri\n• default: kelas sendiri + kelas dalam package yang sama\n• protected: kelas sendiri + package + subclass\n• public: semua kelas\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_23",
        "topic": "OOP: NullPointerException",
        "question": "Apa yang terjadi saat kode berikut dieksekusi?",
        "code": "class Mahasiswa {\n  String nama;\n  void sapa() { System.out.println(\"Halo, \" + nama); }\n}\n// main:\nMahasiswa m = null;\nm.sapa();",
        "options": [
            "NullPointerException saat runtime",
            "Output: Halo, null",
            "Compile error: m belum diinisialisasi",
            "Output: Halo,",
            "StackOverflowError"
        ],
        "correct": 0,
        "explanation": "📌 NullPointerException:\n• Mahasiswa m = null → m tidak menunjuk ke objek manapun.\n• m.sapa() → mencoba memanggil method pada referensi null.\n• Runtime error: java.lang.NullPointerException\n• Harus m = new Mahasiswa(); dulu sebelum memanggil method.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_24",
        "topic": "OOP: Constructor Default & Eksplisit",
        "question": "Apa yang terjadi pada kode berikut?",
        "code": "class Kucing {\n  String nama;\n  Kucing(String n) { this.nama = n; }\n}\n// main:\nKucing k = new Kucing();",
        "options": [
            "Compile error: constructor Kucing() tidak ditemukan",
            "Output: null",
            "Runtime error: NullPointerException",
            "Berhasil membuat objek dengan nama = null",
            "Compile error: nama tidak diinisialisasi"
        ],
        "correct": 0,
        "explanation": "📌 Default Constructor:\n• Jika programmer menulis setidaknya SATU konstruktor eksplisit, compiler TIDAK membuat default constructor.\n• Kucing(String n) sudah ditulis → Kucing() tidak ada.\n• new Kucing() → COMPILE ERROR: no suitable constructor found.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_25",
        "topic": "OOP: this() Constructor Chaining",
        "question": "Apa output kode berikut?",
        "code": "class Box {\n  int w, h;\n  Box() { this(1, 1); System.out.println(\"default box\"); }\n  Box(int w, int h) { this.w = w; this.h = h; System.out.println(\"box \" + w + \"x\" + h); }\n}\n// main:\nBox b = new Box();",
        "options": [
            "box 1x1\ndefault box",
            "default box\nbox 1x1",
            "box 1x1",
            "default box",
            "Compile error: recursive constructor call"
        ],
        "correct": 0,
        "explanation": "📌 Constructor Chaining dengan this(...):\n• new Box() → masuk Box()\n• this(1,1) HARUS jadi baris pertama → memanggil Box(int,int) dulu\n• Box(int,int) mencetak \"box 1x1\"\n• Kembali ke Box() → mencetak \"default box\"\n\n🎯 Jawaban: box 1x1 → default box (Opsi A)."
    },
    {
        "id": "uas_26",
        "topic": "Static: main Method",
        "question": "Mengapa method main di Java harus dideklarasikan sebagai static?",
        "code": "public class Program {\n  public static void main(String[] args) {\n    // titik masuk program\n  }\n}",
        "options": [
            "Karena main dipanggil oleh JVM sebelum ada objek yang dibuat",
            "Karena main harus dapat mengembalikan nilai",
            "Karena main hanya bisa diakses dalam package yang sama",
            "Karena static mencegah override method main",
            "Karena main tidak memiliki parameter"
        ],
        "correct": 0,
        "explanation": "📌 Alasan main static:\n• JVM memulai eksekusi program dengan memanggil main() SEBELUM ada objek yang dibuat.\n• Tanpa instance, hanya method static yang bisa dipanggil langsung via kelas.\n• Jika main tidak static, JVM harus buat objek dulu → tapi siapa yang membuatnya?\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_27",
        "topic": "Enkapsulasi: Private Constructor",
        "question": "Apa efek dari constructor yang dideklarasikan private?",
        "code": "class Singleton {\n  private static Singleton instance = null;\n  private Singleton() { }\n  public static Singleton getInstance() {\n    if (instance == null) instance = new Singleton();\n    return instance;\n  }\n}",
        "options": [
            "Mencegah instansiasi objek dari kelas lain (hanya bisa dibuat dari dalam kelas)",
            "Membuat kelas tidak dapat diwariskan",
            "Menyebabkan compile error karena constructor tidak boleh private",
            "Membuat constructor dapat diakses dari semua kelas",
            "Membuat objek hanya bisa dibuat satu kali dari mana saja"
        ],
        "correct": 0,
        "explanation": "📌 Private Constructor:\n• Mencegah kode luar kelas menginstansiasi objek dengan new Singleton().\n• Ini pola Singleton: hanya satu objek yang dapat dibuat, dikontrol lewat static method.\n• Tidak ada larangan teknis constructor private.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_28",
        "topic": "OOP: instanceof Operator",
        "question": "Apa output kode berikut?",
        "code": "class Hewan { }\nclass Kucing extends Hewan { }\n// main:\nKucing k = new Kucing();\nSystem.out.println(k instanceof Kucing);\nSystem.out.println(k instanceof Hewan);",
        "options": [
            "true\ntrue",
            "true\nfalse",
            "false\ntrue",
            "false\nfalse",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 instanceof:\n• k instanceof Kucing → k adalah objek Kucing → true\n• k instanceof Hewan → Kucing extends Hewan, jadi Kucing IS-A Hewan → true\n• instanceof memeriksa rantai pewarisan (inheritance hierarchy).\n\n🎯 Jawaban: true\\ntrue (Opsi A)."
    },
    {
        "id": "uas_29",
        "topic": "Rekursi: Jumlah Panggilan",
        "question": "Berapa kali method pangkat dipanggil (termasuk pemanggilan pertama)?",
        "code": "static int pangkat(int base, int exp) {\n  if (exp == 0) return 1;\n  return base * pangkat(base, exp - 1);\n}\n// main:\nSystem.out.println(pangkat(2, 4));",
        "options": [
            "5",
            "4",
            "16",
            "2",
            "8"
        ],
        "correct": 0,
        "explanation": "📌 Tracing pangkat(2,4):\n1. pangkat(2,4) → 2 × pangkat(2,3)\n2. pangkat(2,3) → 2 × pangkat(2,2)\n3. pangkat(2,2) → 2 × pangkat(2,1)\n4. pangkat(2,1) → 2 × pangkat(2,0)\n5. pangkat(2,0) → return 1 (base case)\n\nTotal pemanggilan: 5 kali (exp+1 = 4+1 = 5)\nHasil: 2×2×2×2×1 = 16\n\n🎯 Jawaban: 5 (Opsi A)."
    },
    {
        "id": "uas_30",
        "topic": "Method: Return Value & Expression",
        "question": "Apa output kode berikut?",
        "code": "static int max(int a, int b) {\n  return (a > b) ? a : b;\n}\n// main:\nint hasil = max(3, 7) + max(10, 4);\nSystem.out.println(hasil);",
        "options": [
            "17",
            "14",
            "21",
            "10",
            "7"
        ],
        "correct": 0,
        "explanation": "📌 Method sebagai ekspresi:\n• max(3, 7) → 3 > 7 false → return 7\n• max(10, 4) → 10 > 4 true → return 10\n• hasil = 7 + 10 = 17\n\n🎯 Jawaban: 17 (Opsi A)."
    },
    {
        "id": "uas_31",
        "topic": "OOP: Perbedaan Prosedural vs OOP",
        "question": "Mana pernyataan yang PALING TEPAT membedakan paradigma prosedural dan OOP?",
        "code": "// Prosedural:\nvoid tambahSaldo(double[] rekening, double jumlah) { rekening[0] += jumlah; }\n// OOP:\nclass Rekening { private double saldo; void tambah(double jml) { saldo += jml; } }",
        "options": [
            "OOP menyatukan data dan perilaku dalam satu unit (objek), prosedural memisahkannya",
            "OOP lebih cepat dieksekusi daripada prosedural",
            "Prosedural tidak dapat menggunakan array, OOP bisa",
            "OOP tidak memiliki fungsi, hanya method",
            "Prosedural lebih modern daripada OOP"
        ],
        "correct": 0,
        "explanation": "📌 Prosedural vs OOP:\n• Prosedural: data (variabel) dan proses (fungsi) terpisah. Fungsi menerima data sebagai parameter.\n• OOP: data (atribut) dan perilaku (method) digabung dalam objek. Fokus pada \"apa saja objeknya?\"\n• Contoh: rekening.tambah(100) vs tambahSaldo(rekening, 100)\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_32",
        "topic": "Constructor: Initializer Block",
        "question": "Apa output kode berikut?",
        "code": "class Demo {\n  int x;\n  { x = 5; System.out.println(\"initializer: \" + x); }\n  Demo() { System.out.println(\"constructor: \" + x); }\n}\n// main:\nDemo d = new Demo();",
        "options": [
            "initializer: 5\nconstructor: 5",
            "constructor: 5\ninitializer: 5",
            "constructor: 0\ninitializer: 5",
            "initializer: 0\nconstructor: 5",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Initializer Block:\n• Blok { } tanpa nama di dalam kelas = instance initializer.\n• Dijalankan SEBELUM konstruktor setiap kali objek dibuat.\n• Urutan: initializer block → constructor\n• x = 5 di initializer → println \"initializer: 5\"\n• Lalu constructor → println \"constructor: 5\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_33",
        "topic": "Static: Akses Static dari Instance",
        "question": "Apa output kode berikut?",
        "code": "class Hitung {\n  static int total = 0;\n  Hitung() { total++; }\n}\n// main:\nHitung h1 = new Hitung();\nHitung h2 = new Hitung();\nHitung h3 = new Hitung();\nSystem.out.println(Hitung.total);",
        "options": [
            "3",
            "1",
            "0",
            "2",
            "Compile error: cannot access static via instance"
        ],
        "correct": 0,
        "explanation": "📌 Static counter:\n• total adalah static → dibagi semua objek.\n• h1 dibuat → total++ → total = 1\n• h2 dibuat → total++ → total = 2\n• h3 dibuat → total++ → total = 3\n• Hitung.total → 3\n\n🎯 Jawaban: 3 (Opsi A)."
    },
    {
        "id": "uas_34",
        "topic": "Method: Multiple Return Statements",
        "question": "Apa output kode berikut?",
        "code": "static String grade(int nilai) {\n  if (nilai >= 90) return \"A\";\n  if (nilai >= 80) return \"B\";\n  if (nilai >= 70) return \"C\";\n  return \"D\";\n}\n// main:\nSystem.out.println(grade(85));\nSystem.out.println(grade(65));",
        "options": [
            "B\nD",
            "B\nC",
            "A\nD",
            "C\nD",
            "Compile error: multiple return statements"
        ],
        "correct": 0,
        "explanation": "📌 Multiple return:\n• Java mengizinkan lebih dari satu return dalam satu method (legal).\n• grade(85): 85 >= 90? No. 85 >= 80? Yes → return \"B\"\n• grade(65): 65 >= 90? No. 65 >= 80? No. 65 >= 70? No → return \"D\"\n\n🎯 Jawaban: B\\nD (Opsi A)."
    },
    {
        "id": "uas_35",
        "topic": "Rekursi vs Iterasi: Perbandingan",
        "question": "Mana pernyataan yang BENAR tentang perbedaan rekursi dan iterasi?",
        "code": "// Rekursi:\nstatic int sumRec(int n) { return n<=0 ? 0 : n + sumRec(n-1); }\n// Iterasi:\nstatic int sumIter(int n) { int s=0; for(int i=1;i<=n;i++) s+=i; return s; }",
        "options": [
            "Rekursi menggunakan lebih banyak memori (stack frame) dibanding iterasi",
            "Rekursi selalu lebih cepat dari iterasi",
            "Iterasi tidak dapat menggantikan rekursi",
            "Rekursi tidak membutuhkan base case",
            "Iterasi menggunakan call stack yang lebih banyak"
        ],
        "correct": 0,
        "explanation": "📌 Rekursi vs Iterasi:\n• Rekursi: tiap pemanggilan membuat stack frame baru → lebih boros memori.\n• Iterasi: menggunakan loop dengan variabel tunggal → hemat memori.\n• Rekursi digunakan saat logika lebih jelas atau masalah secara alami rekursif.\n• Tanpa base case → StackOverflowError.\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_36",
        "topic": "OOP: Tracing Objek & Atribut",
        "question": "Apa output kode berikut?",
        "code": "class Mahasiswa {\n  String nama;\n  int nilai;\n  Mahasiswa(String n, int v) { nama = n; nilai = v; }\n  void tampil() { System.out.println(nama + \": \" + nilai); }\n}\n// main:\nMahasiswa m1 = new Mahasiswa(\"Budi\", 80);\nMahasiswa m2 = new Mahasiswa(\"Sari\", 90);\nm1.nilai = m2.nilai;\nm1.tampil();",
        "options": [
            "Budi: 90",
            "Budi: 80",
            "Sari: 90",
            "Budi: 0",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing atribut:\n• m1 = Mahasiswa(\"Budi\", 80) → m1.nama=\"Budi\", m1.nilai=80\n• m2 = Mahasiswa(\"Sari\", 90) → m2.nilai=90\n• m1.nilai = m2.nilai → m1.nilai = 90 (nilai m2 disalin ke m1)\n• m1.tampil() → \"Budi: 90\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_37",
        "topic": "Method: Void vs Return",
        "question": "Mana pernyataan yang BENAR tentang kode berikut?",
        "code": "static void prosedur(int x) { x *= 2; return; }\nstatic int fungsi(int x) { return x * 2; }\n// main:\nint a = 5;\nprosedur(a);\nSystem.out.println(a);\nSystem.out.println(fungsi(a));",
        "options": [
            "5\n10",
            "10\n10",
            "5\n5",
            "10\n5",
            "Compile error: return; not allowed in void method"
        ],
        "correct": 0,
        "explanation": "📌 Void vs Return:\n• prosedur(a): x adalah salinan, x*=2 tidak mempengaruhi a. a tetap 5.\n• fungsi(a): mengembalikan nilai 5*2=10, tidak mengubah a.\n• return; dalam void method adalah LEGAL (keluar awal dari method).\n• Output: a=5, fungsi(5)=10 → \"5\\n10\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_38",
        "topic": "OOP: UML Class Diagram",
        "question": "Mana deklarasi kelas Java yang sesuai dengan notasi UML: Mahasiswa | -npm: String | -ipk: double | +getNpm(): String |?",
        "code": "// Pilih implementasi yang sesuai:",
        "options": [
            "class Mahasiswa { private String npm; private double ipk; public String getNpm() { return npm; } }",
            "class Mahasiswa { public String npm; public double ipk; private String getNpm() { return npm; } }",
            "class Mahasiswa { String npm; double ipk; String getNpm() { return npm; } }",
            "class Mahasiswa { private String npm; public double ipk; private String getNpm() { return npm; } }",
            "class mahasiswa { private String npm; private double ipk; public String getNpm() { return npm; } }"
        ],
        "correct": 0,
        "explanation": "📌 Notasi UML:\n• \"-\" = private: npm dan ipk harus private.\n• \"+\" = public: getNpm() harus public.\n• Nama kelas dimulai kapital: Mahasiswa (bukan mahasiswa).\n• Opsi A memenuhi semua syarat.\n• Opsi E: \"mahasiswa\" lowercase → tidak konvensional (tapi sebenarnya compile; namun nama kelas harus sama dengan nama file).\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_39",
        "topic": "Static: Pemanggilan Method Static vs Non-Static",
        "question": "Mana pemanggilan yang BENAR untuk method static dan non-static?",
        "code": "class Kalkulator {\n  static int tambah(int a, int b) { return a + b; }\n  int kali(int a, int b) { return a * b; }\n}",
        "options": [
            "Kalkulator.tambah(3,4) dan new Kalkulator().kali(3,4)",
            "new Kalkulator().tambah(3,4) dan Kalkulator.kali(3,4)",
            "Kalkulator.tambah(3,4) dan Kalkulator.kali(3,4)",
            "new Kalkulator().tambah(3,4) dan new Kalkulator().kali(3,4)",
            "tambah(3,4) dan kali(3,4)"
        ],
        "correct": 0,
        "explanation": "📌 Aturan pemanggilan:\n• Method static → NamaKelas.method() (tidak perlu objek)\n• Method non-static → objek.method() (butuh instance)\n• Kalkulator.tambah(3,4): static → benar\n• new Kalkulator().kali(3,4): non-static → butuh objek → benar\n• Opsi B: kali dipanggil static → compile error\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_40",
        "topic": "OOP: Enkapsulasi & Setter Validation",
        "question": "Apa output kode berikut?",
        "code": "class Produk {\n  private int stok;\n  void setStok(int s) { if (s >= 0) stok = s; }\n  int getStok() { return stok; }\n}\n// main:\nProduk p = new Produk();\np.setStok(-5);\nSystem.out.println(p.getStok());\np.setStok(100);\nSystem.out.println(p.getStok());",
        "options": [
            "0\n100",
            "-5\n100",
            "0\n0",
            "Compile error: stok is private",
            "-5\n-5"
        ],
        "correct": 0,
        "explanation": "📌 Setter dengan validasi:\n• stok awal = 0 (default int)\n• setStok(-5): -5 >= 0? false → stok TIDAK diubah → tetap 0\n• getStok() → 0\n• setStok(100): 100 >= 0? true → stok = 100\n• getStok() → 100\n\n🎯 Jawaban: 0\\n100 (Opsi A)."
    },
    {
        "id": "uas_41",
        "topic": "Rekursi: Tracing Step-by-Step",
        "question": "Apa output kode berikut?",
        "code": "static void cetak(int n) {\n  if (n == 0) return;\n  System.out.print(n + \" \");\n  cetak(n - 1);\n}\n// main:\ncetak(4);",
        "options": [
            "4 3 2 1",
            "1 2 3 4",
            "4 3 2 1 0",
            "0 1 2 3 4",
            "Stack overflow error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing cetak(4):\n1. cetak(4): print \"4 \", lalu cetak(3)\n2. cetak(3): print \"3 \", lalu cetak(2)\n3. cetak(2): print \"2 \", lalu cetak(1)\n4. cetak(1): print \"1 \", lalu cetak(0)\n5. cetak(0): n==0 → return (tidak print)\n\nOutput: \"4 3 2 1\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_42",
        "topic": "OOP: Two Objects & Independence",
        "question": "Apa output kode berikut?",
        "code": "class Counter {\n  int count = 0;\n  void increment() { count++; }\n}\n// main:\nCounter a = new Counter();\nCounter b = new Counter();\na.increment(); a.increment();\nb.increment();\nSystem.out.println(a.count + \" \" + b.count);",
        "options": [
            "2 1",
            "3 3",
            "2 2",
            "1 1",
            "3 1"
        ],
        "correct": 0,
        "explanation": "📌 Independence Objek:\n• a dan b adalah dua objek terpisah, masing-masing punya count sendiri.\n• a.increment() 2x → a.count = 2\n• b.increment() 1x → b.count = 1\n• Output: \"2 1\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_43",
        "topic": "Method: Stack Frame & Local Variable",
        "question": "Apa output kode berikut?",
        "code": "static int hitung(int n) {\n  int hasil = n * 2;\n  if (n > 1) hasil += hitung(n - 1);\n  return hasil;\n}\n// main:\nSystem.out.println(hitung(3));",
        "options": [
            "12",
            "6",
            "10",
            "18",
            "8"
        ],
        "correct": 0,
        "explanation": "📌 Tracing dengan local variable:\n• hitung(1): hasil = 1*2 = 2, 1>1? No → return 2\n• hitung(2): hasil = 2*2 = 4, 2>1? Yes → hasil += hitung(1) = 4+2 = 6, return 6\n• hitung(3): hasil = 3*2 = 6, 3>1? Yes → hasil += hitung(2) = 6+6 = 12, return 12\n\n🎯 Jawaban: 12 (Opsi A)."
    },
    {
        "id": "uas_44",
        "topic": "OOP: Konstruktor & this() chaining output",
        "question": "Apa output kode berikut?",
        "code": "class Motor {\n  Motor() { this(\"Honda\"); System.out.println(\"Motor default\"); }\n  Motor(String merk) { System.out.println(\"Motor \" + merk); }\n}\n// main:\nnew Motor();",
        "options": [
            "Motor Honda\nMotor default",
            "Motor default\nMotor Honda",
            "Motor Honda",
            "Motor default",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Constructor Chaining:\n• new Motor() → masuk Motor()\n• this(\"Honda\") pada baris pertama → delegasi ke Motor(String) DULU\n• Motor(String): cetak \"Motor Honda\"\n• Balik ke Motor() → cetak \"Motor default\"\n\nUrutan: \"Motor Honda\" → \"Motor default\"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_45",
        "topic": "Enkapsulasi: Protected Access",
        "question": "Mana pernyataan yang BENAR tentang access modifier protected?",
        "code": "// package A:\nclass Hewan { protected int nyawa = 3; }\n// package A:\nclass Kucing extends Hewan { void tampil() { System.out.println(nyawa); } }\n// package B:\nclass TestB { void uji(Hewan h) { System.out.println(h.nyawa); } }",
        "options": [
            "Kucing bisa akses nyawa (subclass), TestB tidak bisa akses nyawa (package berbeda & bukan subclass)",
            "Semua kelas bisa akses nyawa karena protected lebih terbuka dari default",
            "Hanya Hewan yang bisa akses nyawa",
            "TestB bisa akses nyawa melalui instance Hewan dari package lain",
            "Protected sama dengan public, semua bisa akses"
        ],
        "correct": 0,
        "explanation": "📌 Protected Access:\n• Dapat diakses oleh: kelas yang sama, kelas dalam package yang sama, dan subclass (meskipun beda package).\n• Kucing extends Hewan → dapat akses protected nyawa ✓\n• TestB di package B, bukan subclass → TIDAK bisa akses h.nyawa dari luar ✗\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_46",
        "topic": "OOP: Array of Objects",
        "question": "Apa output kode berikut?",
        "code": "class Nilai {\n  int angka;\n  Nilai(int a) { angka = a; }\n}\n// main:\nNilai[] arr = new Nilai[3];\narr[0] = new Nilai(10);\narr[1] = new Nilai(20);\narr[2] = new Nilai(30);\nint total = 0;\nfor (Nilai n : arr) total += n.angka;\nSystem.out.println(total);",
        "options": [
            "60",
            "30",
            "NullPointerException",
            "0",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Array of Objects:\n• new Nilai[3] → array berisi 3 referensi null.\n• arr[0..2] diisi objek Nilai.\n• for-each loop menjumlahkan angka: 10 + 20 + 30 = 60.\n\n🎯 Jawaban: 60 (Opsi A)."
    },
    {
        "id": "uas_47",
        "topic": "Static: Static Method Restriction",
        "question": "Kode berikut bermasalah. Baris mana yang menyebabkan compile error?",
        "code": "class Demo {\n  int a = 10;             // baris 2\n  static int b = 20;     // baris 3\n  static void uji() {\n    System.out.println(b);     // baris 5\n    System.out.println(a);     // baris 6 - ?\n    Demo d = new Demo();\n    System.out.println(d.a);   // baris 8\n  }\n}",
        "options": [
            "Baris 6: cannot make a static reference to non-static field a",
            "Baris 5: b bukan static",
            "Baris 8: d.a tidak bisa diakses",
            "Baris 2: a harus static",
            "Tidak ada error"
        ],
        "correct": 0,
        "explanation": "📌 Static restriction:\n• Baris 5: b static → dapat diakses langsung di static method ✓\n• Baris 6: a non-static (instance variable) → TIDAK bisa diakses langsung dalam static context → COMPILE ERROR\n• Baris 8: melalui objek d (instance) → akses d.a valid ✓\n\n🎯 Jawaban: Baris 6 (Opsi A)."
    },
    {
        "id": "uas_48",
        "topic": "Rekursi: Fibonacci Output Chain",
        "question": "Apa output kode berikut?",
        "code": "static int fib(int n) {\n  if (n <= 1) return n;\n  return fib(n-1) + fib(n-2);\n}\n// main:\nfor (int i = 0; i < 5; i++)\n  System.out.print(fib(i) + \" \");",
        "options": [
            "0 1 1 2 3",
            "1 1 2 3 5",
            "0 1 2 3 5",
            "1 2 3 5 8",
            "0 0 1 1 2"
        ],
        "correct": 0,
        "explanation": "📌 Deret Fibonacci dimulai dari fib(0):\n• fib(0) = 0\n• fib(1) = 1\n• fib(2) = fib(1)+fib(0) = 1+0 = 1\n• fib(3) = fib(2)+fib(1) = 1+1 = 2\n• fib(4) = fib(3)+fib(2) = 2+1 = 3\n\nOutput: \"0 1 1 2 3 \"\n\n🎯 Jawaban: Opsi A."
    },
    {
        "id": "uas_49",
        "topic": "OOP: Object Equality (== vs equals)",
        "question": "Apa output kode berikut?",
        "code": "class Poin {\n  int x, y;\n  Poin(int x, int y) { this.x = x; this.y = y; }\n}\n// main:\nPoin p1 = new Poin(1, 2);\nPoin p2 = new Poin(1, 2);\nPoin p3 = p1;\nSystem.out.println(p1 == p2);\nSystem.out.println(p1 == p3);",
        "options": [
            "false\ntrue",
            "true\ntrue",
            "false\nfalse",
            "true\nfalse",
            "Compile error"
        ],
        "correct": 0,
        "explanation": "📌 Operator == pada objek membandingkan REFERENSI (alamat memori), bukan isi:\n• p1 = new Poin(1,2) → objek baru di alamat A\n• p2 = new Poin(1,2) → objek baru di alamat B (berbeda!)\n• p3 = p1 → p3 menunjuk ke alamat A yang SAMA dengan p1\n• p1 == p2 → A == B → false\n• p1 == p3 → A == A → true\n\n🎯 Jawaban: false\\ntrue (Opsi A)."
    },
    {
        "id": "uas_50",
        "topic": "Rekursi & OOP Kombinasi: Tracing Final",
        "question": "Apa output kode berikut?",
        "code": "class Hitung {\n  static int pangkat(int b, int e) {\n    if (e == 0) return 1;\n    return b * pangkat(b, e - 1);\n  }\n  int kuadrat(int x) { return pangkat(x, 2); }\n}\n// main:\nHitung h = new Hitung();\nSystem.out.println(h.kuadrat(3));\nSystem.out.println(Hitung.pangkat(2, 5));",
        "options": [
            "9\n32",
            "6\n32",
            "9\n10",
            "6\n10",
            "Compile error: cannot call static from instance"
        ],
        "correct": 0,
        "explanation": "📌 Kombinasi rekursi & OOP:\n• h.kuadrat(3) → pangkat(3, 2)\n  • pangkat(3,2) = 3 × pangkat(3,1) = 3 × 3 × pangkat(3,0) = 3 × 3 × 1 = 9\n• Hitung.pangkat(2, 5) → 2×2×2×2×2×1 = 32\n• Memanggil h.kuadrat (non-static dari instance) → valid\n• Hitung.pangkat (static dari kelas) → valid\n\n🎯 Jawaban: 9\\n32 (Opsi A)."
    }
],


  "kuis2": [

    {
        "id": "k2_1",
        "topic": "Operator: Pre-increment vs Post-increment",
        "question": "Apa output kode berikut?",
        "code": "int x = 5;\nint y = ++x + x++ + ++x;\nSystem.out.println(x + \" \" + y);",
        "options": [
            "8 20",
            "8 19",
            "7 20",
            "8 21",
            "7 19"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Langkah Demi Langkah:\n1. ++x: nilai x dinaikkan menjadi 6, suku bernilai 6.\n2. x++: suku menggunakan nilai saat ini (6), lalu x dinaikkan menjadi 7.\n3. ++x: nilai x dinaikkan menjadi 8, suku bernilai 8.\n4. y = 6 + 6 + 8 = 20.\n5. Nilai akhir x = 8.\n\n🎯 Jawaban: 8 20 (Opsi A)."
    },
    {
        "id": "k2_2",
        "topic": "Operator Logika: Short-Circuit Evaluation (|| dan &&)",
        "question": "Apa output kode berikut?",
        "code": "int a = 10, b = 20;\nif (a > 5 || ++b > 20) {\n    a += 2;\n}\nif (a < 10 && ++b > 20) {\n    a += 3;\n}\nSystem.out.println(a + \" \" + b);",
        "options": [
            "12 20",
            "12 21",
            "12 22",
            "14 21",
            "10 20"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Short-Circuit:\n1. Pada if pertama: kondisi kiri (a > 5 yaitu 10 > 5) bernilai true. Karena operator || (OR), kondisi kanan (++b > 20) TIDAK PERNAH dievaluasi! Nilai b tetap 20, dan a menjadi 10 + 2 = 12.\n2. Pada if kedua: kondisi kiri (a < 10 yaitu 12 < 10) bernilai false. Karena operator && (AND), kondisi kanan (++b > 20) juga TIDAK dievaluasi.\nNilai akhir: a = 12, b = 20.\n\n🎯 Jawaban: 12 20 (Opsi A)."
    },
    {
        "id": "k2_3",
        "topic": "Operator Aritmatika: Modulo Bilangan Negatif",
        "question": "Berapa nilai yang dicetak oleh kode berikut?",
        "code": "int a = -14 % 4;\nint b = 14 % -4;\nSystem.out.println(a + \" \" + b);",
        "options": [
            "-2 2",
            "2 -2",
            "-2 -2",
            "2 2",
            "0 0"
        ],
        "correct": 0,
        "explanation": "📌 Aturan Modulo di Java:\nTanda hasil operasi modulo (%) di Java selalu mengikuti tanda dari bilangan yang dibagi (operan kiri / dividend), bukan pembagi (operan kanan).\n• -14 % 4 = -2 (karena -14 negatif)\n• 14 % -4 = 2 (karena 14 positif)\n\n🎯 Jawaban: -2 2 (Opsi A)."
    },
    {
        "id": "k2_4",
        "topic": "Tipe Data: Integer Division & Widening Conversion",
        "question": "Apa output kode berikut?",
        "code": "double hasil = 5 / 2 * 2.0;\nSystem.out.println(hasil);",
        "options": [
            "4.0",
            "5.0",
            "4",
            "5",
            "2.5"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Evaluasi Operator:\n1. 5 / 2: kedua operan adalah integer, sehingga dilakukan pembagian bulat (integer division) yang membuang pecahan → menghasilkan 2 (bukan 2.5).\n2. 2 * 2.0: integer 2 dikalikan dengan double 2.0 menghasilkan double 4.0.\n\n🎯 Jawaban: 4.0 (Opsi A)."
    },
    {
        "id": "k2_5",
        "topic": "Tipe Data: Compound Assignment & Overflow Byte",
        "question": "Apa output kode berikut?",
        "code": "byte b = 120;\nb += 10;\nSystem.out.println(b);",
        "options": [
            "-126",
            "130",
            "Compile error: possible loss of precision",
            "-128",
            "127"
        ],
        "correct": 0,
        "explanation": "📌 Konsep Compound Assignment:\nEkspresi b += 10 secara otomatis menyisipkan casting implisit: b = (byte)(b + 10). Karena rentang byte adalah -128 s.d. 127, nilai 130 mengalami integer overflow: 130 - 256 = -126.\n\n🎯 Jawaban: -126 (Opsi A)."
    },
    {
        "id": "k2_6",
        "topic": "Seleksi: Switch Fall-Through (Titik Dua)",
        "question": "Berapa nilai total yang dicetak oleh kode berikut?",
        "code": "int angka = 2;\nint total = 0;\nswitch (angka) {\n    case 1: total += 10;\n    case 2: total += 20;\n    case 3: total += 30;\n        break;\n    case 4: total += 40;\n    default: total += 50;\n}\nSystem.out.println(total);",
        "options": [
            "50",
            "20",
            "140",
            "30",
            "100"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Switch Fall-Through:\n1. Eksekusi melompat ke case 2: total = 0 + 20 = 20.\n2. Karena tidak ada break di case 2, eksekusi merembes (fall-through) ke case 3: total = 20 + 30 = 50.\n3. Pada case 3 terdapat break, sehingga eksekusi keluar dari switch.\n\n🎯 Jawaban: 50 (Opsi A)."
    },
    {
        "id": "k2_7",
        "topic": "Seleksi: Switch Expression Modern (Arrow Syntax)",
        "question": "Apa output kode berikut?",
        "code": "int nilai = 85;\nString predikat = switch (nilai / 10) {\n    case 10, 9, 8 -> \"A\";\n    case 7 -> \"B\";\n    case 6 -> \"C\";\n    default -> \"D\";\n};\nSystem.out.println(predikat);",
        "options": [
            "A",
            "B",
            "C",
            "D",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Switch Expression (Java Modern):\nNilai 85 / 10 menghasilkan integer 8. Case 10, 9, 8 -> \"A\" mencocokkan nilai 8 dan langsung mengembalikan String \"A\" tanpa fall-through.\n\n🎯 Jawaban: A (Opsi A)."
    },
    {
        "id": "k2_8",
        "topic": "Seleksi: Nested Ternary Operator",
        "question": "Apa output yang dihasilkan dari evaluasi kode berikut?",
        "code": "int x = 15;\nString hasil = x > 20 ? \"Besar\" : x > 10 ? x % 2 == 0 ? \"Genap\" : \"Ganjil\" : \"Kecil\";\nSystem.out.println(hasil);",
        "options": [
            "Ganjil",
            "Genap",
            "Besar",
            "Kecil",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Operator Ternary Bersarang:\n1. x > 20 (15 > 20) bernilai false → masuk ke bagian false.\n2. x > 10 (15 > 10) bernilai true → masuk ke bagian true.\n3. x % 2 == 0 (15 % 2 == 0) bernilai false → mengembalikan \"Ganjil\".\n\n🎯 Jawaban: Ganjil (Opsi A)."
    },
    {
        "id": "k2_9",
        "topic": "Perulangan: Nilai Variabel Counter Setelah Loop For Berhenti",
        "question": "Berapa nilai i yang dicetak setelah perulangan berikut selesai?",
        "code": "int i;\nfor (i = 0; i < 5; i += 2) {\n    // tanpa statement\n}\nSystem.out.println(i);",
        "options": [
            "6",
            "4",
            "5",
            "8",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Iterasi Loop:\n• Awal: i = 0 (0 < 5: jalan), update i += 2 → i = 2\n• Iterasi 2: i = 2 (2 < 5: jalan), update i += 2 → i = 4\n• Iterasi 3: i = 4 (4 < 5: jalan), update i += 2 → i = 6\n• Cek kondisi: i = 6 (6 < 5: false) → loop berhenti!\nNilai akhir i saat keluar loop adalah 6.\n\n🎯 Jawaban: 6 (Opsi A)."
    },
    {
        "id": "k2_10",
        "topic": "Perulangan: Tracing While Loop dengan Post-Decrement",
        "question": "Apa output kode berikut?",
        "code": "int x = 3;\nint hitung = 0;\nwhile (x-- > 0) {\n    hitung += x;\n}\nSystem.out.println(x + \" \" + hitung);",
        "options": [
            "-1 3",
            "0 3",
            "0 6",
            "-1 6",
            "0 0"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Kondisi Post-decrement:\n1. Cek x=3 (3 > 0 true), x jadi 2: hitung = 0 + 2 = 2\n2. Cek x=2 (2 > 0 true), x jadi 1: hitung = 2 + 1 = 3\n3. Cek x=1 (1 > 0 true), x jadi 0: hitung = 3 + 0 = 3\n4. Cek x=0 (0 > 0 false), x jadi -1 → loop berhenti.\nNilai akhir: x = -1, hitung = 3.\n\n🎯 Jawaban: -1 3 (Opsi A)."
    },
    {
        "id": "k2_11",
        "topic": "Perulangan: Karakteristik Do-While Loop (Post-Condition)",
        "question": "Apa output kode berikut?",
        "code": "int n = 10;\ndo {\n    n += 5;\n} while (n < 10);\nSystem.out.println(n);",
        "options": [
            "15",
            "10",
            "Compile error",
            "Infinite loop",
            "20"
        ],
        "correct": 0,
        "explanation": "📌 Sifat Do-While:\nBadan perulangan do-while DIJAMIN selalu dieksekusi minimal satu kali sebelum kondisi diuji. n ditambah 5 menjadi 15. Lalu kondisi n < 10 (15 < 10) diuji dan bernilai false, sehingga loop berhenti. n bernilai 15.\n\n🎯 Jawaban: 15 (Opsi A)."
    },
    {
        "id": "k2_12",
        "topic": "Perulangan: Nested Loop Iteration Count",
        "question": "Berapa nilai variabel count yang dicetak oleh kode berikut?",
        "code": "int count = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = i; j <= 3; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);",
        "options": [
            "6",
            "9",
            "3",
            "5",
            "7"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Loop Bersarang:\n• i = 1: j berjalan dari 1 s.d. 3 (3 kali)\n• i = 2: j berjalan dari 2 s.d. 3 (2 kali)\n• i = 3: j berjalan dari 3 s.d. 3 (1 kali)\nTotal eksekusi = 3 + 2 + 1 = 6 kali.\n\n🎯 Jawaban: 6 (Opsi A)."
    },
    {
        "id": "k2_13",
        "topic": "Perulangan: Kontrol Continue dalam Loop",
        "question": "Berapa nilai total yang dihasilkan dari kode berikut?",
        "code": "int total = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    total += i;\n}\nSystem.out.println(total);",
        "options": [
            "9",
            "15",
            "6",
            "10",
            "8"
        ],
        "correct": 0,
        "explanation": "📌 Pengaruh Statement Continue:\nStatement continue langsung melompat ke iterasi berikutnya, melewati baris total += i saat i genap (2 dan 4). Yang dijumlahkan hanya bilangan ganjil: 1 + 3 + 5 = 9.\n\n🎯 Jawaban: 9 (Opsi A)."
    },
    {
        "id": "k2_14",
        "topic": "Perulangan: Labeled Break pada Nested Loop",
        "question": "Apa output kode berikut?",
        "code": "int val = 0;\nluar:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (i == 1 && j == 1) break luar;\n        val++;\n    }\n}\nSystem.out.println(val);",
        "options": [
            "4",
            "9",
            "8",
            "5",
            "3"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Labeled Break:\n• i = 0: j = 0, 1, 2 → val bertambah 3 kali (val = 3).\n• i = 1:\n  - j = 0: val bertambah (val = 4).\n  - j = 1: kondisi i == 1 && j == 1 terpenuhi → break luar menghentikan seluruh loop luar!\nNilai akhir val = 4.\n\n🎯 Jawaban: 4 (Opsi A)."
    },
    {
        "id": "k2_15",
        "topic": "Array: Batas Indeks & ArrayIndexOutOfBoundsException",
        "question": "Apa yang terjadi saat baris kode berikut dijalankan?",
        "code": "int[] data = {10, 20, 30, 40};\nSystem.out.println(data[data.length]);",
        "options": [
            "Runtime Exception: java.lang.ArrayIndexOutOfBoundsException",
            "40",
            "0",
            "null",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Indeks Array Java:\nArray data memiliki panjang (length) = 4. Indeks valid adalah 0 s.d. 3. Mengakses data[4] (yaitu data[data.length]) akan melempar ArrayIndexOutOfBoundsException saat runtime.\n\n🎯 Jawaban: Runtime Exception: java.lang.ArrayIndexOutOfBoundsException (Opsi A)."
    },
    {
        "id": "k2_16",
        "topic": "Array: Nilai Default Elemen Array Saat Instansiasi",
        "question": "Apa output kode berikut saat dijalankan?",
        "code": "int[] angka = new int[2];\nboolean[] status = new boolean[2];\nString[] nama = new String[2];\nSystem.out.println(angka[0] + \" \" + status[0] + \" \" + nama[0]);",
        "options": [
            "0 false null",
            "0 false \"\"",
            "null null null",
            "0 true null",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Nilai Default Array Java:\nSaat array dibuat dengan operator new, setiap elemen otomatis diisi nilai default:\n• Numerik (int): 0\n• Boolean: false\n• Objek referensi (String): null\n\n🎯 Jawaban: 0 false null (Opsi A)."
    },
    {
        "id": "k2_17",
        "topic": "Array: Penugasan Referensi Array (Aliasing)",
        "question": "Apa output kode berikut?",
        "code": "int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 99;\nSystem.out.println(a[1] + \" \" + b[1]);",
        "options": [
            "99 99",
            "2 99",
            "2 2",
            "99 2",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Referensi Array:\nBaris int[] b = a; menyalin alamat referensi memori, bukan menduplikasi isi array. Variabel a dan b menunjuk ke objek array yang sama persis di memori Heap. Mengubah b[1] = 99 otomatis mengubah a[1].\n\n🎯 Jawaban: 99 99 (Opsi A)."
    },
    {
        "id": "k2_18",
        "topic": "Array: Properti .length pada Array 2D (Ragged Array)",
        "question": "Apa output kode berikut?",
        "code": "int[][] grid = {\n    {1, 2, 3, 4},\n    {5, 6},\n    {7, 8, 9}\n};\nSystem.out.println(grid.length + \" \" + grid[1].length);",
        "options": [
            "3 2",
            "3 4",
            "9 2",
            "4 2",
            "3 3"
        ],
        "correct": 0,
        "explanation": "📌 Panjang Array 2D:\n• grid.length mengembalikan jumlah baris = 3.\n• grid[1].length mengembalikan jumlah elemen pada baris indeks 1 ({5, 6}) = 2.\n\n🎯 Jawaban: 3 2 (Opsi A)."
    },
    {
        "id": "k2_19",
        "topic": "Array: Penjumlahan Elemen Diagonal Sekunder Matriks",
        "question": "Berapa nilai variabel sum yang dicetak oleh kode berikut?",
        "code": "int[][] m = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nint sum = 0;\nint n = m.length;\nfor (int i = 0; i < n; i++) {\n    sum += m[i][n - 1 - i];\n}\nSystem.out.println(sum);",
        "options": [
            "15",
            "14",
            "12",
            "18",
            "9"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Diagonal Sekunder:\n• i = 0: m[0][3 - 1 - 0] = m[0][2] = 3\n• i = 1: m[1][3 - 1 - 1] = m[1][1] = 5\n• i = 2: m[2][3 - 1 - 2] = m[2][0] = 7\nsum = 3 + 5 + 7 = 15.\n\n🎯 Jawaban: 15 (Opsi A)."
    },
    {
        "id": "k2_20",
        "topic": "Array: Penukaran Dua Elemen Array (Swap)",
        "question": "Apa output kode berikut setelah proses pertukaran selesai?",
        "code": "int[] arr = {10, 20};\nint temp = arr[0];\narr[0] = arr[1];\narr[1] = temp;\nSystem.out.println(arr[0] + \" \" + arr[1]);",
        "options": [
            "20 10",
            "10 20",
            "20 20",
            "10 10",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Logika Swap Klasik:\n1. temp = arr[0] (temp = 10)\n2. arr[0] = arr[1] (arr[0] = 20)\n3. arr[1] = temp (arr[1] = 10)\nIsi array bertukar posisi menjadi {20, 10}.\n\n🎯 Jawaban: 20 10 (Opsi A)."
    },
    {
        "id": "k2_21",
        "topic": "Method: Parameter Primitif Bersifat Pass-by-Value",
        "question": "Berapa nilai x yang dicetak pada method main berikut?",
        "code": "public static void kuadratkan(int n) {\n    n = n * n;\n}\npublic static void main(String[] args) {\n    int x = 4;\n    kuadratkan(x);\n    System.out.println(x);\n}",
        "options": [
            "4",
            "16",
            "0",
            "1",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Pass-by-Value Primitif:\nSaat method kuadratkan(x) dipanggil, nilai 4 disalin ke parameter n. Perubahan n = n * n di dalam method hanya memodifikasi variabel lokal n. Variabel x di main tidak terpengaruh dan tetap bernilai 4.\n\n🎯 Jawaban: 4 (Opsi A)."
    },
    {
        "id": "k2_22",
        "topic": "Method: Mutasi Array vs Re-assignment Referensi",
        "question": "Apa output kode berikut?",
        "code": "public static void ubah(int[] arr) {\n    arr[0] = 50;\n    arr = new int[]{100, 200};\n}\npublic static void main(String[] args) {\n    int[] data = {1, 2};\n    ubah(data);\n    System.out.println(data[0]);\n}",
        "options": [
            "50",
            "100",
            "1",
            "200",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Mutasi vs Reassignment:\n1. arr[0] = 50: Mengubah elemen array di Heap yang ditunjuk bersama oleh data dan arr. Maka data[0] berubah menjadi 50.\n2. arr = new int[]{100, 200}: Hanya mengarahkan referensi lokal arr ke objek baru. Objek data di method main tidak ikut berpindah dan data[0] tetap 50.\n\n🎯 Jawaban: 50 (Opsi A)."
    },
    {
        "id": "k2_23",
        "topic": "Method: Resolusi Overloading & Widening Conversion",
        "question": "Apa output yang dihasilkan dari pemanggilan method overloading berikut?",
        "code": "public static void info(int x) { System.out.print(\"Int \"); }\npublic static void info(double x) { System.out.print(\"Double \"); }\npublic static void main(String[] args) {\n    info('Z');\n    info(5.5f);\n}",
        "options": [
            "Int Double ",
            "Double Double ",
            "Int Int ",
            "Compile Error: Ambiguous call",
            "Char Float "
        ],
        "correct": 0,
        "explanation": "📌 Aturan Overloading & Widening:\n• info('Z'): Tipe char (16-bit) dilebarkan (widening) ke tipe int (32-bit) sebelum double → memanggil info(int) mencetak \"Int \".\n• info(5.5f): Tipe float (32-bit) dilebarkan ke double (64-bit) → memanggil info(double) mencetak \"Double \".\n\n🎯 Jawaban: Int Double (Opsi A)."
    },
    {
        "id": "k2_24",
        "topic": "Method: Tracing Fungsi Rekursif Faktorial",
        "question": "Berapa nilai kembalian dari pemanggilan faktorial(4)?",
        "code": "public static int faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}\npublic static void main(String[] args) {\n    System.out.println(faktorial(4));\n}",
        "options": [
            "24",
            "12",
            "6",
            "120",
            "16"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Call Stack Rekursi:\nfaktorial(4) = 4 * faktorial(3)\n            = 4 * (3 * faktorial(2))\n            = 4 * (3 * (2 * faktorial(1)))\n            = 4 * 3 * 2 * 1 = 24.\n\n🎯 Jawaban: 24 (Opsi A)."
    },
    {
        "id": "k2_25",
        "topic": "Method: Rekursi Tanpa Base Case (StackOverflowError)",
        "question": "Apa yang terjadi saat method rekursif berikut dieksekusi?",
        "code": "public static int rekursif(int n) {\n    return n + rekursif(n - 1);\n}\npublic static void main(String[] args) {\n    System.out.println(rekursif(3));\n}",
        "options": [
            "Runtime Error: java.lang.StackOverflowError",
            "6",
            "0",
            "Compile Error: Missing return statement",
            "3"
        ],
        "correct": 0,
        "explanation": "📌 Jebakan Base Case Rekursi:\nMethod tidak memiliki kondisi berhenti (base case). Pemanggilan rekursif akan terus berjalan tanpa henti hingga memori Call Stack JVM penuh dan melempar java.lang.StackOverflowError.\n\n🎯 Jawaban: Runtime Error: java.lang.StackOverflowError (Opsi A)."
    },
    {
        "id": "k2_26",
        "topic": "String: Perbandingan Alamat (==) vs Nilai (.equals)",
        "question": "Apa output kode perbandingan String berikut?",
        "code": "String a = \"Hello\";\nString b = \"Hello\";\nString c = new String(\"Hello\");\nSystem.out.println((a == b) + \" \" + (a == c) + \" \" + a.equals(c));",
        "options": [
            "true false true",
            "true true true",
            "false false true",
            "true false false",
            "false true true"
        ],
        "correct": 0,
        "explanation": "📌 String Constant Pool vs Heap:\n• a == b: Keduanya merujuk ke objek literal yang sama di String Pool → true.\n• a == c: c dialokasikan secara eksplisit di memori Heap baru, alamat memori berbeda → false.\n• a.equals(c): Membandingkan konten karakter per karakter yang identik → true.\n\n🎯 Jawaban: true false true (Opsi A)."
    },
    {
        "id": "k2_27",
        "topic": "String: Sifat Immutability & Hasil Method String",
        "question": "Apa output kode berikut?",
        "code": "String s = \"kucing\";\ns.toUpperCase();\ns.concat(\" oren\");\nSystem.out.println(s);",
        "options": [
            "kucing",
            "KUCING",
            "kucing oren",
            "KUCING OREN",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 String Bersifat Immutable:\nObjek String di Java tidak bisa dimutasi. Method .toUpperCase() dan .concat() mengembalikan objek String baru. Karena hasilnya tidak disimpan kembali ke variabel (misal s = s.toUpperCase()), maka variabel s tetap berisi \"kucing\".\n\n🎯 Jawaban: kucing (Opsi A)."
    },
    {
        "id": "k2_28",
        "topic": "String: Indeks Method .substring(begin, end)",
        "question": "Apa output yang dihasilkan dari potongan kode berikut?",
        "code": "String str = \"INFORMATIKA\";\nSystem.out.println(str.substring(2, 6));",
        "options": [
            "FORM",
            "FORMA",
            "INFO",
            "FORMAT",
            "ORMA"
        ],
        "correct": 0,
        "explanation": "📌 Karakteristik .substring(start, end):\nIndeks awal inklusif dan indeks akhir eksklusif.\nKarakter pada indeks 2, 3, 4, 5 dari \"INFORMATIKA\" adalah 'F', 'O', 'R', 'M' → \"FORM\".\n\n🎯 Jawaban: FORM (Opsi A)."
    },
    {
        "id": "k2_29",
        "topic": "Dasar OOP: Nilai Default Atribut Instance Kelas",
        "question": "Apa output kode berikut saat dijalankan?",
        "code": "class Mobil {\n    int kecepatan;\n    boolean jalan;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Mobil m = new Mobil();\n        System.out.println(m.kecepatan + \" \" + m.jalan);\n    }\n}",
        "options": [
            "0 false",
            "0 true",
            "null null",
            "Compile Error: Variables not initialized",
            "1 false"
        ],
        "correct": 0,
        "explanation": "📌 Nilai Default Atribut Objek:\nBerbeda dengan variabel lokal method yang wajib diinisialisasi, atribut instans kelas secara otomatis diinisialisasi nilai default saat new dipanggil: int bernilai 0 dan boolean bernilai false.\n\n🎯 Jawaban: 0 false (Opsi A)."
    },
    {
        "id": "k2_30",
        "topic": "Dasar OOP: Kata Kunci 'this' Mengatasi Variable Shadowing",
        "question": "Apa output kode berikut?",
        "code": "class Buku {\n    int halaman;\n    Buku(int halaman) {\n        this.halaman = halaman;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Buku b = new Buku(150);\n        System.out.println(b.halaman);\n    }\n}",
        "options": [
            "150",
            "0",
            "null",
            "Compile Error",
            "Runtime Exception"
        ],
        "correct": 0,
        "explanation": "📌 Peran Keyword this:\nKata kunci this merujuk ke objek saat ini (current instance). this.halaman = halaman; menugaskan nilai parameter ke atribut objek, sehingga b.halaman bernilai 150.\n\n🎯 Jawaban: 150 (Opsi A)."
    },
    {
        "id": "k2_31",
        "topic": "Dasar OOP: Jebakan Shadowing Tanpa 'this'",
        "question": "Perhatikan konstruktor berikut tanpa keyword this. Berapa nilai t.x yang dicetak?",
        "code": "class Titik {\n    int x = 5;\n    Titik(int x) {\n        x = x;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Titik t = new Titik(20);\n        System.out.println(t.x);\n    }\n}",
        "options": [
            "5",
            "20",
            "0",
            "Compile Error",
            "null"
        ],
        "correct": 0,
        "explanation": "📌 Variable Shadowing:\nParameter x membayangi atribut x. Baris x = x hanya menugaskan parameter lokal ke dirinya sendiri dan TIDAK pernah mengubah atribut objek t.x. Nilai t.x tetap nilai awalnya yaitu 5.\n\n🎯 Jawaban: 5 (Opsi A)."
    },
    {
        "id": "k2_32",
        "topic": "Dasar OOP: Hilangnya Default Constructor Saat Ada Custom Constructor",
        "question": "Apa yang terjadi ketika kode berikut dikompilasi?",
        "code": "class Produk {\n    Produk(int harga) {}\n}\npublic class Main {\n    public static void main(String[] args) {\n        Produk p = new Produk();\n    }\n}",
        "options": [
            "Compile Error: constructor Produk in class Produk cannot be applied to given types",
            "Program berjalan normal tanpa output",
            "Runtime Exception: NoSuchMethodError",
            "Objek dibuat dengan harga = 0",
            "null"
        ],
        "correct": 0,
        "explanation": "📌 Aturan Default Constructor Java:\nJava hanya menyediakan default constructor tanpa parameter Produk() JIKA programmer TIDAK mendefinisikan konstruktor sama sekali. Karena sudah ada Produk(int harga), maka Produk() tidak dibuatkan lagi oleh compiler → Compile Error.\n\n🎯 Jawaban: Compile Error (Opsi A)."
    },
    {
        "id": "k2_33",
        "topic": "Dasar OOP: Variabel Statis (Shared State Antar Objek)",
        "question": "Apa output kode berikut?",
        "code": "class Siswa {\n    static int total = 0;\n    Siswa() { total++; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Siswa s1 = new Siswa();\n        Siswa s2 = new Siswa();\n        System.out.println(Siswa.total + \" \" + s1.total);\n    }\n}",
        "options": [
            "2 2",
            "2 1",
            "1 1",
            "0 0",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Variabel Statis Kelas:\nVariabel static total adalah variabel milik kelas yang dibagi bersama oleh seluruh instans. Konstruktor dipanggil 2 kali, sehingga total bernilai 2. Baik Siswa.total maupun s1.total merujuk ke variabel yang sama.\n\n🎯 Jawaban: 2 2 (Opsi A)."
    },
    {
        "id": "k2_34",
        "topic": "Dasar OOP: Method Statis Mengakses Variabel Non-Statis",
        "question": "Apa yang terjadi saat class berikut dikompilasi?",
        "code": "class Kotak {\n    int volume = 100;\n    static void tampil() {\n        System.out.println(volume);\n    }\n}",
        "options": [
            "Compile Error: non-static variable volume cannot be referenced from a static context",
            "100",
            "0",
            "null",
            "Runtime Exception"
        ],
        "correct": 0,
        "explanation": "📌 Konteks Statis vs Non-Statis:\nMethod static tidak terikat pada instansi objek tertentu dan tidak memiliki referensi this. Oleh karena itu, method static DILARANG mengakses atribut atau method non-static secara langsung tanpa instansiasi objek.\n\n🎯 Jawaban: Compile Error (Opsi A)."
    },
    {
        "id": "k2_35",
        "topic": "Dasar OOP: NullPointerException pada Referensi Objek Null",
        "question": "Apa yang terjadi saat baris kedua pada method main dijalankan?",
        "code": "class Mahasiswa {\n    String nama = \"Andi\";\n}\npublic class Main {\n    public static void main(String[] args) {\n        Mahasiswa m = null;\n        System.out.println(m.nama);\n    }\n}",
        "options": [
            "Runtime Exception: java.lang.NullPointerException",
            "null",
            "Andi",
            "Compile Error",
            "0"
        ],
        "correct": 0,
        "explanation": "📌 NullPointerException:\nVariabel m bernilai null (tidak menunjuk objek apa pun di Heap). Mencoba mengakses atribut m.nama dari penunjuk null akan memicu java.lang.NullPointerException saat runtime.\n\n🎯 Jawaban: Runtime Exception: java.lang.NullPointerException (Opsi A)."
    },
    {
        "id": "k2_36",
        "topic": "Dasar OOP: Slot Elemen Array Objek Belum Diinstansiasi",
        "question": "Apa output kode berikut?",
        "code": "class Barang {\n    int harga = 5000;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Barang[] daftar = new Barang[2];\n        daftar[0] = new Barang();\n        System.out.println(daftar[0].harga + \" \" + (daftar[1] == null));\n    }\n}",
        "options": [
            "5000 true",
            "5000 false",
            "5000 5000",
            "NullPointerException",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Array of Objects:\nInstansiasi array objek Barang[2] hanya menyediakan 2 slot referensi yang awalnya bernilai null. Slot daftar[0] telah diisi objek Barang baru (harga = 5000), sedangkan daftar[1] masih null.\n\n🎯 Jawaban: 5000 true (Opsi A)."
    },
    {
        "id": "k2_37",
        "topic": "Dasar OOP: Enkapsulasi & Validasi pada Setter",
        "question": "Berapa nilai saldo yang dicetak oleh kode berikut?",
        "code": "class Akun {\n    private int saldo = 1000;\n    public void setor(int uang) {\n        if (uang > 0) saldo += uang;\n    }\n    public int getSaldo() { return saldo; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Akun a = new Akun();\n        a.setor(-500);\n        System.out.println(a.getSaldo());\n    }\n}",
        "options": [
            "1000",
            "500",
            "1500",
            "-500",
            "Compile Error: private field"
        ],
        "correct": 0,
        "explanation": "📌 Enkapsulasi Data:\nAtribut saldo dilindungi modifier private. Method setor memiliki filter validasi uang > 0. Karena nilai yang disetor negatif (-500), transaksi ditolak dan saldo tetap 1000.\n\n🎯 Jawaban: 1000 (Opsi A)."
    },
    {
        "id": "k2_38",
        "topic": "Dasar OOP: Hak Akses Private Membatasi Akses Langsung Luar Kelas",
        "question": "Apa yang terjadi saat baris kedua pada method main dijalankan?",
        "code": "class Rahasia {\n    private int kunci = 1234;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Rahasia r = new Rahasia();\n        System.out.println(r.kunci);\n    }\n}",
        "options": [
            "Compile Error: kunci has private access in Rahasia",
            "1234",
            "0",
            "null",
            "Runtime Exception: SecurityException"
        ],
        "correct": 0,
        "explanation": "📌 Modifier Private:\nAtribut private HANYA dapat diakses dari dalam badan kelas yang sama (Rahasia). Mengakses r.kunci langsung dari class Main ditolak secara tegas oleh compiler (Compile Error).\n\n🎯 Jawaban: Compile Error (Opsi A)."
    },
    {
        "id": "k2_39",
        "topic": "Algoritma Dasar: Linear Search pada Array",
        "question": "Berapa nilai indeks yang dicetak setelah pencarian linear berikut selesai?",
        "code": "int[] arr = {12, 45, 23, 78, 56};\nint cari = 23;\nint indeks = -1;\nfor (int i = 0; i < arr.length; i++) {\n    if (arr[i] == cari) {\n        indeks = i;\n        break;\n    }\n}\nSystem.out.println(indeks);",
        "options": [
            "2",
            "3",
            "1",
            "-1",
            "23"
        ],
        "correct": 0,
        "explanation": "📌 Tracing Linear Search:\nPerulangan memeriksa elemen array satu per satu:\n• i = 0: arr[0] = 12 ≠ 23\n• i = 1: arr[1] = 45 ≠ 23\n• i = 2: arr[2] = 23 == 23 → indeks = 2, lalu break menghentikan loop.\n\n🎯 Jawaban: 2 (Opsi A)."
    },
    {
        "id": "k2_40",
        "topic": "Method: Array Sebagai Return Value",
        "question": "Apa output kode berikut?",
        "code": "public static int[] buatArray(int n) {\n    int[] res = new int[n];\n    for (int i = 0; i < n; i++) res[i] = i * 2;\n    return res;\n}\npublic static void main(String[] args) {\n    int[] d = buatArray(3);\n    System.out.println(d[0] + \" \" + d[1] + \" \" + d[2]);\n}",
        "options": [
            "0 2 4",
            "2 4 6",
            "0 1 2",
            "1 2 3",
            "Compile Error"
        ],
        "correct": 0,
        "explanation": "📌 Array Return Value:\nMethod buatArray(3) mengalokasikan array 3 elemen:\n• i = 0: res[0] = 0 * 2 = 0\n• i = 1: res[1] = 1 * 2 = 2\n• i = 2: res[2] = 2 * 2 = 4\nArray {0, 2, 4} dikembalikan ke main dan dicetak.\n\n🎯 Jawaban: 0 2 4 (Opsi A)."
    }

  ],

  "modul1": [
    {
      "id": "m1_1",
      "topic": "Tipe Data & Overflow Memori",
      "question": "Perhatikan cuplikan kode Java berikut. Apa output dari kode ini, dan jelaskan secara matematis dari representasi two's complement 8-bit di memori RAM?",
      "code": "byte b = 127;\nb++;\nSystem.out.println(b);",
      "options": [
        "128",
        "-128",
        "Compile error: Possible loss of precision",
        "Runtime Exception: java.lang.ArithmeticException"
      ],
      "correct": 1,
      "explanation": "Tipe byte di Java adalah signed integer 8-bit dengan rentang matematis -2^7 hingga 2^7 - 1 (-128 hingga 127). Nilai biner dari 127 adalah 01111111. Saat instruksi b++ dieksekusi, terjadi penjumlahan biner: 01111111 + 1 = 10000000. Dalam representasi Two's Complement, bit terdepan bernilai 1 adalah tanda negatif, dan pola bit 10000000 merepresentasikan nilai -128 (Integer Overflow)."
    },
    {
      "id": "m1_2",
      "topic": "Literals & Type Narrowing",
      "question": "Manakah baris kode berikut yang menyebabkan COMPILE ERROR di Java?",
      "code": "var val1 = 100;\nlong val2 = 2147483648L;\nfloat val3 = 3.14;\ndouble val4 = 1.2e3;",
      "options": [
        "Baris 1 (var val1 = 100;)",
        "Baris 2 (long val2 = 2147483648L;)",
        "Baris 3 (float val3 = 3.14;)",
        "Baris 4 (double val4 = 1.2e3;)"
      ],
      "correct": 2,
      "explanation": "Berdasarkan Java Language Specification, semua literal floating-point dengan titik desimal (seperti 3.14) secara default bertipe double (64-bit IEEE 754). Menugaskan double (8 byte) ke float (4 byte) adalah operasi narrowing conversion yang berisiko memangkas presisi, sehingga compiler menolaknya kecuali diberi suffix 3.14f atau di-cast eksplisit."
    },
    {
      "id": "m1_3",
      "topic": "Type Inference 'var' Semantics",
      "question": "Fitur Local Variable Type Inference (keyword 'var') diperkenalkan pada Java 10. Di antara pernyataan berikut, manakah pemahaman yang PALING TEPAT secara arsitektural?",
      "code": "var skor = 95;\n// skor = \"A\"; // Apa yang terjadi?",
      "options": [
        "Java berubah menjadi bahasa dinamis seperti Python atau JavaScript, sehingga tipe variabel 'skor' bisa diubah sesuka hati saat runtime.",
        "Java tetap Statically-Typed 100%. Compiler menyimpulkan tipe saat compile-time dari nilai inisialisasinya (int) dan tipe tersebut permanen tidak dapat diubah.",
        "Keyword 'var' mengalokasikan memori variabel pada Heap dan bukan pada Stack.",
        "Penggunaan 'var' dilarang pada method lokal dan hanya boleh di instance class field."
      ],
      "correct": 1,
      "explanation": "var BUKAN tipe dinamis! Java adalah bahasa yang sepenuhnya statically and strongly typed. Saat Anda menulis var skor = 95;, compiler membaca literal 95 dan mematenkan tipe data skor sebagai int di tabel simbol kompilasi. Penugasan skor = 'A' selanjutnya langsung digagalkan compiler."
    },
    {
      "id": "m1_4",
      "topic": "Semantik Assignment (Swap Tea & Coffee)",
      "question": "Pada permasalahan pertukaran isi dua variabel tanpa penampung temporer (a = b; b = a;), mengapa penukaran langsung tersebut gagal total?",
      "code": "var tea = \"Tea\";\nvar coffee = \"Coffee\";\ntea = coffee;\ncoffee = tea;",
      "options": [
        "Karena compiler Java memblokir penugasan variabel String berturut-turut.",
        "Karena instruksi 'tea = coffee' langsung menimpa referensi nilai lama 'Tea' di memori menjadi 'Coffee', sehingga data asli 'Tea' lenyap sebelum sempat disalin ke variabel 'coffee'.",
        "Karena variabel String di Java bersifat mutable.",
        "Karena memori stack tidak dapat memegang dua variabel bertipe sama."
      ],
      "correct": 1,
      "explanation": "Assignment tea = coffee; menyalin nilai variabel coffee ke tea. Pada langkah ini, kedua variabel menunjuk ke 'Coffee'. Data 'Tea' yang sebelumnya tersimpan kini kehilangan referensi (hilang tertimpa). Oleh karena itu, kita membutuhkan variabel ketiga (penampung sementara x = tea;) sebagai wadah transisi."
    },
    {
      "id": "m1_5",
      "topic": "Narrowing Cast Truncation",
      "question": "Berapakah output dari kode casting floating-point ke integer berikut?",
      "code": "double radius = 7.9999;\nint r = (int) radius;\nSystem.out.println(r);",
      "options": [
        "8 (karena pembulatan otomatis ke atas)",
        "7 (karena casting ke integer memotong/truncate seluruh bagian desimal tanpa pembulatan)",
        "Compile error karena kehilangan informasi presisi",
        "7.0"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nHati-hati saat melakukan narrowing casting! Casting dari double ke int di Java TIDAK melakukan pembulatan matematika (rounding), melainkan truncation (pemotongan langsung seluruh fraksi desimal di belakang koma). Sehingga 7.9999 terpotong menjadi 7."
    }
  ],
  "modul2": [
    {
      "id": "m2_1",
      "topic": "Prefix vs Postfix Increment",
      "question": "Analisis urutan evaluasi ekspresi aritmatika berikut. Berapakah nilai a, b, dan c yang dicetak di konsol?",
      "code": "int a = 10;\nint b = 10;\nint c = ++a + b--;\nSystem.out.println(a + \",\" + b + \",\" + c);",
      "options": [
        "11,9,21",
        "11,10,21",
        "11,9,20",
        "10,9,20"
      ],
      "correct": 0,
      "explanation": "1. ++a adalah Prefix Increment: nilai a langsung dinaikkan dari 10 menjadi 11 sebelum dievaluasi dalam penjumlahan. 2. b-- adalah Postfix Decrement: nilai b saat ini (10) digunakan terlebih dahulu dalam penjumlahan, baru kemudian setelah itu nilai b dikurangi menjadi 9. 3. Penjumlahan: c = 11 + 10 = 21. Hasil akhir: a = 11, b = 9, c = 21."
    },
    {
      "id": "m2_2",
      "topic": "Short-Circuit Logic (&& vs &)",
      "question": "Mengapa pada kode 1 nilai b tetap 10, sedangkan pada kode 2 nilai b bertambah menjadi 11?",
      "code": "// Kode 1:\nint a = 10, b = 10;\nif (a == 100 && b++ == 10) {}\nSystem.out.println(b); // 10\n\n// Kode 2:\nint a2 = 10, b2 = 10;\nif (a2 == 100 & b2++ == 10) {}\nSystem.out.println(b2); // 11",
      "options": [
        "Kode 1 mengalami Short-Circuit: karena ruas kiri bernilai false, JVM langsung menghentikan evaluasi tanpa menyentuh ruas kanan.",
        "Operator && membatalkan mutasi variabel di memori Stack.",
        "Operator & mengeksekusi ekspresi di thread terpisah secara paralel.",
        "Hanya kebetulan optimasi compiler yang tidak konsisten."
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nOperator && (kondisional AND) memiliki sifat Short-Circuit. Jika ekspresi pertama sudah bernilai false, hasil akhir pasti false, sehingga JVM langsung melompat keluar tanpa mengevaluasi b++ == 10. Sebaliknya, operator & (eager logical AND) mewajibkan kedua operan selalu dievaluasi, sehingga efek samping b2++ tetap dijalankan di memori."
    },
    {
      "id": "m2_3",
      "topic": "Modulo Aritmatika & Aturan Tanda",
      "question": "Berapakah hasil komputasi Java dari -15 % 4 dan 15 % -4?",
      "code": "System.out.println(-15 % 4);\nSystem.out.println(15 % -4);",
      "options": [
        "-3 dan -3",
        "-3 dan 3",
        "1 dan 3",
        "3 dan -3"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nHasil modulo negatif hanya jika dividend (bilangan yang dibagi) bernilai negatif! Tanda dari divisor (pembagi) diabaikan oleh Java. Pada -15 % 4, dividend (-15) bernilai negatif, maka hasilnya -3. Pada 15 % -4, dividend (15) bernilai positif, maka tanda negatif pada 4 diabaikan dan hasilnya 3."
    },
    {
      "id": "m2_4",
      "topic": "Implementasi Modulo Tanpa Operator %",
      "question": "Untuk menghitung operasi modulo a % b tanpa operator %, mengapa rumus a - b * (a / b) tepat secara matematis di Java?",
      "code": "int a = 23;\nint b = 5;\nint mod = a - b * (a / b);\nSystem.out.println(mod); // 3",
      "options": [
        "Karena compiler mengganti rumus tersebut dengan bitwise shift otomatis.",
        "Karena pada Java, operasi (a / b) dengan kedua operand integer menghasilkan pembagian bulat (truncating integer division: 23 / 5 = 4), sehingga 23 - (5 * 4) = 3.",
        "Karena operator perkalian dievaluasi setelah pengurangan.",
        "Rumus tersebut hanya berlaku jika nilai a lebih kecil dari b."
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPembagian integer 23 / 5 menghasilkan kuosien bulat 4 (bagian sisa 0.6 dibuang). Ketika dikalikan kembali dengan pembagi: 5 * 4 = 20. Lalu 23 - 20 = 3, yang tepat sama dengan sisa hasil bagi (remainder / modulo)."
    },
    {
      "id": "m2_5",
      "topic": "Presedensi String Concatenation (+)",
      "question": "Apakah output dari baris kode berikut saat dieksekusi?",
      "code": "System.out.println(\"Total: \" + 10 + 20);\nSystem.out.println(10 + 20 + \" Total\");",
      "options": [
        "Total: 30 dan 30 Total",
        "Total: 1020 dan 30 Total",
        "Total: 1020 dan 1020 Total",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Operator + dievaluasi dari kiri ke kanan (left-associative): 1. Baris pertama: 'Total: ' + 10 menghasilkan String 'Total: 10'. String ini kemudian digabung lagi dengan 20, menghasilkan 'Total: 1020'. 2. Baris kedua: Dua operan pertama adalah bilangan bulat, dievaluasi sebagai penjumlahan aritmatika murni: 10 + 20 = 30, baru kemudian digabung string menjadi '30 Total'."
    }
  ],
  "modul3": [
    {
      "id": "m3_1",
      "topic": "Dangling Else Ambiguity",
      "question": "Diberikan kode percabangan tanpa kurung kurawal. Jika i = 5, j = 10, dan k = 20, apakah yang akan dicetak?",
      "code": "int i = 5, j = 10, k = 20;\nif (i > j)\n    if (i > k)\n        System.out.println(\"A\");\nelse\n    System.out.println(\"B\");",
      "options": [
        "Mencetak \"A\"",
        "Mencetak \"B\"",
        "Tidak mencetak apapun (blank)",
        "Compile error: ambiguous statement"
      ],
      "correct": 2,
      "explanation": "Dalam teori tata bahasa formal kompilator (Context-Free Grammar), ini adalah masalah klasik Dangling Else. Kaidah sintaksis Java menyatakan: klausa else SELALU berpasangan dengan if terdekat yang belum memiliki pasangan (yakni if (i > k), bukan if (i > j)). Karena kondisi pertama i > j (5 > 10) bernilai false, seluruh blok dilewati. Outputnya: tidak mencetak apapun!"
    },
    {
      "id": "m3_2",
      "topic": "Kesalahan Logika Rentang Nilai (Grade Range Bug)",
      "question": "Jika score = 95, grade apakah yang dicetak oleh program pengkondisian berikut?",
      "code": "int score = 95;\nif (score >= 60)\n    System.out.println(\"D\");\nelse if (score >= 70)\n    System.out.println(\"C\");\nelse if (score >= 80)\n    System.out.println(\"B\");\nelse if (score >= 90)\n    System.out.println(\"A\");\nelse\n    System.out.println(\"F\");",
      "options": [
        "Grade A",
        "Grade B",
        "Grade D",
        "Grade F"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nKarena kondisi pertama menguji score >= 60, angka 95 langsung memenuhi kondisi ini (95 >= 60 bernilai TRUE). Eksekusi langsung mencetak 'D' dan mengabaikan seluruh blok else if berikutnya. Pelajaran: susun pengujian dari kondisi yang paling spesifik/paling ketat (>= 90, baru >= 80, dst.)."
    },
    {
      "id": "m3_3",
      "topic": "Modern Switch Expression (Java 14+)",
      "question": "Pada sintaks Switch Modern (Java 14+), manakah keunggulan utama dari Switch Expression menggunakan tanda panah (->)?",
      "code": "String hasil = switch (kode) {\n    case 1 -> \"Satu\";\n    case 2 -> \"Dua\";\n    default -> \"Lainnya\";\n};",
      "options": [
        "Meniadakan bahaya bug fall-through (tidak memerlukan kata kunci 'break') dan dapat mengembalikan nilai langsung sebagai ekspresi.",
        "Mengeksekusi semua case secara otomatis.",
        "Hanya bisa digunakan untuk tipe boolean.",
        "Membuat compiler mengalokasikan memori dinamis di stack."
      ],
      "correct": 0,
      "explanation": "Classic switch memiliki kelemahan historis turunan C: jika programmer lupa break;, eksekusi akan bocor ke case berikutnya (fall-through). Modern Switch (Java 14+) dengan operator panah -> menghilangkan fall-through secara bawaan dan mengubah switch menjadi Expression yang langsung mengembalikan nilai."
    },
    {
      "id": "m3_4",
      "topic": "Ternary Operator Expression",
      "question": "Diberikan kode ternary: double area = radius > 0 ? 3.14 * radius * radius : 0;. Apa tipe data hasil dari operator ternary jika operan true dan false memiliki tipe berbeda (true ? 10 : 20.5)?",
      "code": "var res = true ? 10 : 20.5;\nSystem.out.println(res);",
      "options": [
        "Integer 10",
        "Double 10.0 (karena aturan Numeric Type Promotion)",
        "Compile error karena kedua opsi harus bertipe data sama persis",
        "Object"
      ],
      "correct": 1,
      "explanation": "Dalam sistem tipe Java, ekspresi kondisional ternary harus memiliki tipe hasil tunggal yang seragam saat compile-time. Berdasarkan Binary Numeric Promotion, tipe int (10) dilebarkan (widening) ke tipe yang lebih dominan yaitu double, menghasilkan 10.0."
    },
    {
      "id": "m3_5",
      "topic": "Kondisi Logika Tahun Kabisat (Leap Year)",
      "question": "Dalam evaluasi tahun kabisat: tahun habis dibagi 400 ATAU (habis dibagi 4 dan TIDAK habis dibagi 100). Manakah ekspresi boolean satu baris yang paling tepat dan efisien?",
      "code": "// Evaluasi Tahun Kabisat:\n// if (...) System.out.println(\"Leap year\");",
      "options": [
        "year % 4 == 0",
        "year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)",
        "year % 400 == 0 && year % 100 == 0",
        "year % 4 == 0 || year % 100 != 0"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nDefinisi kalender Gregorian: 1. Tahun habis dibagi 400, ATAU 2. Habis dibagi 4 tetapi TIDAK habis dibagi 100. Contoh: 2000 dan 2024 adalah kabisat, sedangkan 1900 bukan. Ekspresi yang presisi adalah year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)."
    }
  ],
  "modul4": [
    {
      "id": "m4_1",
      "topic": "Perbedaan Eksekusi While vs Do-While",
      "question": "Mengapa pada perulangan do-while pernyataan dalam bloknya dijamin dieksekusi sedikitnya satu kali oleh JVM?",
      "code": "int k = 50;\ndo {\n    System.out.println(\"Iterasi\");\n} while (k < 10);",
      "options": [
        "Karena compiler memindahkan kondisi ke awal baris secara diam-diam.",
        "Karena do-while adalah post-test loop: instruksi badan perulangan dieksekusi terlebih dahulu secara sekuensial sebelum instruksi evaluasi kondisi boolean di akhir.",
        "Karena kondisi k < 10 otomatis diubah menjadi true untuk iterasi pertama.",
        "Karena perulangan do-while mengabaikan variabel lokal stack."
      ],
      "correct": 1,
      "explanation": "Dalam flowchart eksekusi, blok instruksi do { ... } berada di atas percabangan kondisi. CPU membaca instruksi secara sekuensial, menjalankan badan perulangan 1 kali, baru kemudian mengevaluasi kondisi boolean pada while (...)."
    },
    {
      "id": "m4_2",
      "topic": "Tracer Alur Break & Continue",
      "question": "Apakah output dari perulangan for berikut?",
      "code": "for (int i = 0; i < 6; i++) {\n    if (i == 2) continue;\n    if (i == 4) break;\n    System.out.print(i + \" \");\n}",
      "options": [
        "0 1 2 3 4 5",
        "0 1 3 ",
        "0 1 3 4 ",
        "0 1 "
      ],
      "correct": 1,
      "explanation": "i=0: cetak '0 '. i=1: cetak '1 '. i=2: continue (lewati sisa badan loop langsung ke i++). i=3: cetak '3 '. i=4: break (langsung keluar dari seluruh loop). Output akhir: '0 1 3 '."
    },
    {
      "id": "m4_3",
      "topic": "Foreach Copy Semantics pada Array Primitif",
      "question": "Mengapa perulangan foreach di Java hanya bisa membaca elemen array dan gagal mengubah array asli di memori?",
      "code": "int[] scores = {80, 90, 75, 85};\nfor (var score : scores) {\n    score = 100;\n}\nSystem.out.println(scores[0]); // Tetap 80!",
      "options": [
        "Karena tipe data int tidak dapat diubah di dalam JVM.",
        "Karena pada foreach, nilai elemen disalin (copied by value) ke variabel lokal baru 'score' pada stack frame tiap iterasi, sehingga penugasan 'score = 100' hanya mengubah variabel lokal tersebut.",
        "Karena kata kunci 'var' membuat variabel menjadi read-only konstanta.",
        "Karena array di Java otomatis dikunci (locked) saat traversal."
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPerulangan foreach dikompilasi menjadi for-indeks dengan variabel lokal penampung: int score = scores[i]; score = 100;. Mengubah variabel lokal di Stack frame tidak mempengaruhi slot memori array di Heap sama sekali."
    },
    {
      "id": "m4_4",
      "topic": "Off-by-One & ArrayIndexOutOfBoundsException pada Loop",
      "question": "Manakah kode loop yang menimbulkan ArrayIndexOutOfBoundsException saat dijalankan?",
      "code": "int[] data = {10, 20, 30, 40};\n// Opsi A: for (int i = 0; i < data.length; i++)\n// Opsi B: for (int i = 0; i <= data.length; i++)",
      "options": [
        "Opsi A",
        "Opsi B (karena saat iterasi terakhir, i bernilai 4 yang melebihi indeks maksimum array yaitu 3)",
        "Kedua opsi aman",
        "Kedua opsi error saat kompilasi"
      ],
      "correct": 1,
      "explanation": "Panjang array data.length adalah 4 (indeks 0, 1, 2, 3). Pada Opsi B, kondisi i <= data.length mengizinkan i = 4 dieksekusi. Saat data[4] dibaca, JVM melemparkan ArrayIndexOutOfBoundsException."
    },
    {
      "id": "m4_5",
      "topic": "Loop Counter Overflow Trap",
      "question": "Mengapa loop berikut menjadi perulangan tak berujung (infinite loop) yang membekukan program?",
      "code": "for (byte i = 0; i < 128; i++) {\n    // blok komputasi\n}",
      "options": [
        "Karena nilai maksimum tipe byte adalah 127; ketika i = 127 ditambah 1 (i++), nilainya overflow berputar ke -128, sehingga kondisi i < 128 selalu bernilai TRUE selamanya!",
        "Karena tipe byte tidak boleh digunakan di dalam loop for.",
        "Karena JVM membatasi loop hanya untuk tipe integer 32-bit.",
        "Karena compiler menolak mengompilasi angka 128."
      ],
      "correct": 0,
      "explanation": "Rentang tipe byte adalah -128 s.d. 127. Nilai i tidak akan pernah bisa mencapai 128. Saat i = 127 lalu di-increment, nilainya overflow menjadi -128. Karena -128 < 128 selalu TRUE, loop berputar abadi."
    }
  ],
  "modul5": [
    {
      "id": "m5_1",
      "topic": "Array Reference vs Value Mutability",
      "question": "Dua variabel array dioperasikan sebagai berikut. Berapakah nilai scores1[0] yang dicetak di akhir?",
      "code": "int[] scores1 = {80, 90, 75, 85};\nvar scores2 = scores1;\nscores2[0] = 100;\nSystem.out.println(scores1[0]);",
      "options": [
        "80 (karena scores2 adalah duplikat terpisah)",
        "100 (karena scores1 dan scores2 menunjuk ke alamat objek memori yang persis sama di Heap)",
        "0 (nilai default)",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nArray di Java adalah Reference Type. scores1 dan scores2 memegang alamat memori yang sama di Heap. Instruksi scores2 = scores1 hanya menyalin alamat memori (Aliasing). Maka mutasi scores2[0] langsung berdampak pada scores1[0] menjadi 100."
    },
    {
      "id": "m5_2",
      "topic": "Metode Resmi Duplikasi Array Independen",
      "question": "Manakah di bawah ini yang BUKAN cara untuk membuat salinan array yang benar-benar terisolasi/independen?",
      "code": "int[] a = {80, 90, 75, 85};\n// Manakah yang TIDAK menduplikasi data fisik array?",
      "options": [
        "int[] b = a.clone();",
        "int[] b = Arrays.copyOf(a, a.length);",
        "int[] b = a;",
        "System.arraycopy(a, 0, b, 0, a.length); (dengan b sudah di-inisialisasi new int[a.length])"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nint[] b = a; BUKAN menduplikasi array, melainkan membuat referensi kedua (alias) ke objek array yang sama. Tiga teknik kloning independen di Java adalah: perulangan manual, clone(), Arrays.copyOf(), dan System.arraycopy()."
    },
    {
      "id": "m5_3",
      "topic": "Alokasi Memori Jagged Array",
      "question": "Diberikan Jagged Array (array tak simetris). Berapakah jumlah total slot elemen integer yang dialokasikan di memori oleh kode berikut?",
      "code": "int[][] arr = new int[4][];\narr[0] = new int[6];\narr[1] = new int[4];\narr[2] = new int[3];\narr[3] = new int[5];",
      "options": [
        "18 elemen (6 + 4 + 3 + 5)",
        "24 elemen (4 * 6)",
        "16 elemen (4 * 4)",
        "NullPointerException"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nJava mengimplementasikan array multi-dimensi sebagai 'Array of Reference Pointers'. Tiap baris dapat dialokasikan dengan panjang berbeda: 6 + 4 + 3 + 5 = 18 elemen."
    },
    {
      "id": "m5_4",
      "topic": "Array Cetak & Arrays.toString()",
      "question": "Mengapa jika kita menulis System.out.println(scores); pada array primitif, konsol mencetak representasi hashcode seperti [I@19e1023e?",
      "code": "int[] scores = {10, 20, 30};\nSystem.out.println(scores); // [I@19e1023e",
      "options": [
        "Karena array belum di-compile dengan benar.",
        "Karena array adalah objek referensi, dan implementasi default metode toString() dari kelas Object mencetak: [ (tanda array 1D) + I (tipe int) + @ + hashcode alamat memori heksadesimal.",
        "Itu adalah pesan kesalahan enkripsi JVM.",
        "Karena indeks array dimulai dari angka negatif."
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nArray tidak meng-override toString() bawaan java.lang.Object. Format cetakannya adalah signature internal JVM: [ (array 1D), I (tipe int), @ (at), dan hashcode memori heksadesimal. Gunakan Arrays.toString(scores) untuk melihat isinya."
    },
    {
      "id": "m5_5",
      "topic": "Command-Line Arguments String[] args",
      "question": "Jika program dijalankan dari terminal dengan perintah: java Arguments Satu Dua Tiga, berapakah nilai args.length dan nilai dari args[1]?",
      "code": "class Arguments {\n    public static void main(String[] args) {\n        // java Arguments Satu Dua Tiga\n    }\n}",
      "options": [
        "args.length = 4, args[1] = \"Arguments\"",
        "args.length = 3, args[1] = \"Dua\"",
        "args.length = 3, args[1] = \"Satu\"",
        "args.length = 1, args[1] = null"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nDi Java, argumen terminal dimulai langsung dari kata setelah nama kelas: args[0] = 'Satu', args[1] = 'Dua', args[2] = 'Tiga'. Panjang args.length = 3."
    }
  ],
  "modul6": [
    {
      "id": "m6_1",
      "topic": "Semantik Pass-by-Value Java",
      "question": "Kaidah fundamental ilmu komputer: 'Java is strictly pass-by-value, always'. Analisis apa yang terjadi pada nilai num dan arr[0] setelah method proses selesai dipanggil!",
      "code": "public class UjianStack {\n    public static void proses(int x, int[] y) {\n        x = 999;\n        y[0] = 999;\n        y = new int[]{1, 2, 3};\n    }\n    public static void main(String[] args) {\n        int num = 10;\n        int[] arr = {10, 20};\n        proses(num, arr);\n        System.out.println(num + \" dan \" + arr[0]);\n    }\n}",
      "options": [
        "999 dan 999",
        "10 dan 10",
        "10 dan 999",
        "999 dan 1"
      ],
      "correct": 2,
      "explanation": "Java adalah strictly pass-by-value! Primitif num disalin nilainya (10) ke x di stack frame proses; variabel asli num tetap 10. Sedangkan arr mengoper salinan alamat memori referensinya; lewat salinan ini mutasi y[0] = 999 merembes ke objek di heap, sehingga arr[0] menjadi 999. Pengalihan y = new int[]... hanya mengubah pointer lokal y tanpa mengubah pointer arr."
    },
    {
      "id": "m6_2",
      "topic": "Method Signature & Overloading",
      "question": "Manakah di antara pasangan deklarasi method berikut yang MENYEBABKAN COMPILE ERROR karena melanggar aturan Method Overloading di Java?",
      "code": "// Pasangan A:\nint hitung(int x) { return x; }\ndouble hitung(int x) { return x * 1.0; }\n\n// Pasangan B:\nvoid cetak(int a, double b) {}\nvoid cetak(double b, int a) {}",
      "options": [
        "Pasangan A menyebabkan Compile Error, Pasangan B valid",
        "Pasangan B menyebabkan Compile Error, Pasangan A valid",
        "Kedua pasangan valid",
        "Kedua pasangan error"
      ],
      "correct": 0,
      "explanation": "Method Signature di Java HANYA terdiri dari: Nama Method + Daftar Tipe Parameter & Urutannya. Return type BUKAN bagian dari signature! Pasangan A memiliki nama dan parameter identik hitung(int); compiler tidak bisa membedakannya (ambiguous method call error). Pasangan B valid karena urutan tipe parameter berbeda."
    },
    {
      "id": "m6_3",
      "topic": "Call Stack & StackOverflowError",
      "question": "Apa yang terjadi secara fisik pada memori sistem ketika sebuah fungsi rekursif dieksekusi tanpa adanya Base Case (kasus dasar penghenti)?",
      "code": "public static int rekursif(int n) {\n    return rekursif(n - 1); // Tidak ada batas if (n <= 1)\n}",
      "options": [
        "Heap memory kehabisan alokasi (OutOfMemoryError).",
        "Setiap pemanggilan fungsi mengalokasikan satu Stack Frame baru (Activation Record) ke dalam Call Stack; karena tidak pernah di-pop/selesai, kapasitas stack memori thread terlampaui dan JVM melempar java.lang.StackOverflowError.",
        "Program beralih menjadi infinite while-loop otomatis tanpa error.",
        "Compiler menolak menghasilkan bytecode .class karena mendeteksi ketiadaan return konstan."
      ],
      "correct": 1,
      "explanation": "Setiap pemanggilan fungsi mengalokasikan Stack Frame baru untuk parameter dan return address. Rekursi tanpa akhir menyebabkan penumpukan frame tanpa pernah di-pop hingga batas memori stack thread habis, memicu StackOverflowError."
    },
    {
      "id": "m6_4",
      "topic": "Pure Function vs Side Effects",
      "question": "Dalam rekayasa perangkat lunak modern dan functional programming, mengapa perancangan Pure Method (seperti method tambah) sangat disukai daripada method dengan Side Effects (efek samping)?",
      "code": "// Pure Method:\npublic static int tambah(int a, int b) { return a + b; }\n\n// Method dengan Side Effect:\nstatic int total = 0;\npublic static void akumulasi(int a) { total += a; }",
      "options": [
        "Karena Pure Method deterministik (input sama selalu menghasilkan output sama) dan tidak memutasi state luar, sehingga sangat mudah di-unit test serta aman dari bug race condition saat multi-threading.",
        "Karena Pure Method menghemat penggunaan bandwidth jaringan internet.",
        "Karena method dengan side effect dilarang oleh compiler Java modern.",
        "Karena variabel static tidak bisa dieksekusi di prosesor 64-bit."
      ],
      "correct": 0,
      "explanation": "Pure Method bersifat deterministik dan bebas efek samping (tidak memutasi variabel luar atau I/O). Ini membuatnya sangat mudah diuji, modular, dan thread-safe."
    },
    {
      "id": "m6_5",
      "topic": "Variable Shadowing & Scope",
      "question": "Perhatikan variabel kelas static versus parameter lokal berikut. Berapakah nilai x yang dicetak di akhir?",
      "code": "public class ShadowingTest {\n    static int x = 50;\n    public static void ubah(int x) {\n        x = x + 100;\n    }\n    public static void main(String[] args) {\n        ubah(x);\n        System.out.println(x);\n    }\n}",
      "options": [
        "150",
        "50",
        "100",
        "Compile error: duplicate identifier x"
      ],
      "correct": 1,
      "explanation": "Variable Shadowing: parameter lokal int x membayangi variabel static x kelas. Modifikasi x = x + 100 hanya terjadi di stack frame method ubah. Variabel static x kelas tetap bernilai 50."
    }
  ],
  "modul7": [
    {
      "id": "m7_1",
      "topic": "Class (Blueprint) vs Object (Heap Instance)",
      "question": "Di antara pernyataan berikut, manakah pemahaman yang PALING TEPAT secara arsitektur memori tentang perbedaan antara Class dan Object?",
      "code": "class Rekening {\n    double saldo;\n}\nRekening r1 = new Rekening();\nRekening r2 = new Rekening();",
      "options": [
        "Class disimpan di Stack, sedangkan Object disimpan di disk drive.",
        "Class adalah cetak biru (blueprint) metadata yang dimuat sekali ke Metaspace/Method Area, sedangkan Object adalah instansi nyata yang dialokasikan di Heap Memory dengan blok data tersendiri untuk tiap objek.",
        "Objek r1 dan r2 berbagi variabel saldo yang sama secara otomatis di memori.",
        "Membuat objek baru akan menyalin ulang seluruh kode method class ke memori register CPU."
      ],
      "correct": 1,
      "explanation": "Class adalah cetak biru metadata yang dimuat sekali di Metaspace. Setiap pemanggilan new mengalokasikan objek baru dengan state independen di memori Heap. r1 dan r2 memiliki variabel saldo tersendiri."
    },
    {
      "id": "m7_2",
      "topic": "Pilar Enkapsulasi & Proteksi Invariant",
      "question": "Mengapa dalam prinsip rekayasa perangkat lunak berorientasi objek, atribut class HARUS dideklarasikan sebagai private dan diakses melalui getter/setter?",
      "code": "public class Dompet {\n    private double saldo;\n    public void setor(double nominal) {\n        if (nominal > 0) saldo += nominal;\n    }\n    public double getSaldo() { return saldo; }\n}",
      "options": [
        "Untuk menjaga Class Invariant (integritas aturan data), mencegah manipulasi liar dari pihak luar yang dapat merusak validitas data (misalnya saldo diset negatif).",
        "Agar kode berjalan 100x lebih cepat karena compiler mengabaikan variabel private.",
        "Karena compiler Java melarang variabel bernilai desimal bersifat public.",
        "Agar class tersebut otomatis menjadi database relational."
      ],
      "correct": 0,
      "explanation": "Pilar Enkapsulasi melindungi Class Invariants. Dengan atribut private, pihak luar tidak dapat memasukkan nilai ilegal secara sembarangan, melainkan wajib melalui method yang memiliki validasi aturan bisnis."
    },
    {
      "id": "m7_3",
      "topic": "Inheritance & Mekanisme Konstruktor super()",
      "question": "Perhatikan hierarki kelas pewarisan berikut. Apa yang akan dicetak di konsol saat baris new Kucing() dieksekusi?",
      "code": "class Mamalia {\n    Mamalia() { System.out.print(\"M\"); }\n}\nclass Kucing extends Mamalia {\n    Kucing() {\n        System.out.print(\"K\");\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        new Kucing();\n    }\n}",
      "options": [
        "K",
        "MK",
        "KM",
        "Compile error: constructor Mamalia tidak dipanggil"
      ],
      "correct": 1,
      "explanation": "Java secara implisit menyisipkan super(); pada baris pertama konstruktor anak. Maka konstruktor kelas induk Mamalia dijalankan terlebih dahulu (mencetak 'M'), baru konstruktor Kucing dijalankan (mencetak 'K'). Output: MK."
    },
    {
      "id": "m7_4",
      "topic": "Dynamic Method Dispatch (Polimorfisme Subtipe)",
      "question": "Inilah jantung dari pemrograman berorientasi objek! Perhatikan upcasting berikut. Apa output dari b.gambar() saat runtime?",
      "code": "class Bentuk {\n    void gambar() { System.out.println(\"Bentuk umum\"); }\n}\nclass Lingkaran extends Bentuk {\n    @Override\n    void gambar() { System.out.println(\"Lingkaran bulat\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Bentuk b = new Lingkaran(); // Upcasting\n        b.gambar();\n    }\n}",
      "options": [
        "Bentuk umum (karena tipe deklarasi variabel b adalah Bentuk)",
        "Lingkaran bulat (karena JVM memilih method objek nyata di Heap melalui Dynamic Method Dispatch)",
        "Compile error: tipe data tidak kompatibel",
        "Mencetak kedua kalimat secara berurutan"
      ],
      "correct": 1,
      "explanation": "Dynamic Method Dispatch (Runtime Polymorphism): meskipun tipe referensi adalah Bentuk, objek nyata di Heap adalah Lingkaran. Saat runtime, JVM memeriksa virtual method table (vtable) objek konkret dan memanggil versi method Lingkaran. Output: Lingkaran bulat."
    },
    {
      "id": "m7_5",
      "topic": "Interface vs Abstract Class dalam Desain Sistem",
      "question": "Kapan seorang Software Architect harus memilih menggunakan Interface daripada Abstract Class?",
      "code": "interface DapatTerbang { void terbang(); }\nabstract class Burung { String warna; abstract void bersuara(); }",
      "options": [
        "Interface dipilih saat ingin mendefinisikan kontrak kemampuan (capability contract) yang dapat diimplementasikan oleh kelas manapun di luar batasan hierarki keluarga pewarisan tunggal.",
        "Abstract Class hanya boleh memiliki 1 method saja.",
        "Interface tidak bisa dipadukan dengan konsep Polimorfisme.",
        "Abstract Class wajib digunakan jika seluruh method-nya tidak memiliki badan kode."
      ],
      "correct": 0,
      "explanation": "Java hanya mendukung Single Class Inheritance. Jika Anda ingin memberikan kemampuan kontrak yang dapat diadopsi oleh berbagai kelas lintas famili tanpa batasan pewarisan tunggal, gunakan Interface karena satu class dapat mengimplementasikan multi-interface."
    },
    {
      "id": "m7_6",
      "topic": "Static Member vs Instance Lifetime",
      "question": "Berapakah output yang dicetak oleh program pelacak jumlah objek berikut?",
      "code": "class Peserta {\n    static int total = 0;\n    Peserta() {\n        total++;\n    }\n}\npublic class Hitung {\n    public static void main(String[] args) {\n        new Peserta();\n        new Peserta();\n        new Peserta();\n        System.out.println(Peserta.total);\n    }\n}",
      "options": [
        "1",
        "3",
        "0",
        "NullPointerException"
      ],
      "correct": 1,
      "explanation": "Keyword static mengikat variabel ke Metadata Class secara global. Hanya ada 1 salinan variabel total di memori yang dinikmati bersama oleh semua instance. Tiga kali instansiasi menghasilkan nilai 3."
    }
  ],
  "kuis1": [
    {
      "id": "k1_1",
      "topic": "Switch Expression vs Statement",
      "question": "Apa output kode berikut?",
      "code": "var n = 2;\nswitch (n) {\n    case 1 -> System.out.print(\"A\");\n    case 2 -> System.out.print(\"B\");\n    case 3 -> System.out.print(\"C\");\n    default -> System.out.print(\"D\");\n}",
      "options": [
        "CD",
        "ABCD",
        "BC",
        "B",
        "BCD"
      ],
      "correct": 3,
      "explanation": "Switch dengan panah (arrow syntax ->) diperkenalkan pada Java modern (Java 14+). Berbeda dengan switch klasik (yang memakai titik dua ':'), switch arrow secara otomatis memutus eksekusi tanpa fall-through sehingga tidak memerlukan keyword break. Hanya case 2 yang dieksekusi, menghasilkan output 'B'."
    },
    {
      "id": "k1_2",
      "topic": "Deklarasi Variabel & Variable Shadowing",
      "question": "Perhatikan potongan kode berikut yang dijalankan di dalam method main. Baris manakah yang menyebabkan compile error, dan apa alasannya?",
      "code": "int x;          // baris 1\nx = 5;          // baris 2\nint y = x + 1;  // baris 3\nint x = y * 2;  // baris 4",
      "options": [
        "Baris 3, karena y memakai x saat dideklarasikan",
        "Baris 1, karena x dideklarasikan tanpa nilai awal",
        "Baris 4, karena nama x dideklarasikan untuk kedua kali",
        "Tidak ada baris yang error karena x boleh dideklarasikan ulang",
        "Baris 2, karena nilai x diberikan setelah deklarasi"
      ],
      "correct": 2,
      "explanation": "Di Java, redeklarasi variabel lokal dengan nama yang sama persis ('int x') di dalam lingkup blok yang sama (scope) adalah pelanggaran berat tabel simbol compiler. Java menolak duplikasi identifier pada scope yang sama."
    },
    {
      "id": "k1_3",
      "topic": "Aritmatika Digit (Modulo & Pembagian)",
      "question": "Variabel n bernilai 7392. Manakah ekspresi yang menghasilkan digit ratusan dari n, yaitu 3?",
      "code": "int n = 7392;",
      "options": [
        "n % 100 / 10",
        "n / 100 % 10",
        "n / 1000 % 100",
        "n % 1000 / 10",
        "n % 100 % 10"
      ],
      "correct": 1,
      "explanation": "Untuk mengambil digit ratusan: 1) Lakukan n / 100 -> 7392 / 100 = 73 (membuang puluhan dan satuan). 2) Lakukan 73 % 10 -> 3 (mengambil sisa pembagian 10 untuk memisahkan digit terakhir). Jadi ekspresi yang tepat adalah n / 100 % 10."
    },
    {
      "id": "k1_4",
      "topic": "Integer Division & Widening Conversion",
      "question": "Apa output kode berikut?",
      "code": "double avg = (7 + 8) / 2;\nSystem.out.println(avg);",
      "options": [
        "7.5",
        "8.0",
        "7",
        "15.0",
        "7.0"
      ],
      "correct": 4,
      "explanation": "Operasi (7 + 8) / 2 adalah pembagian antara dua integer (15 / 2). Di Java, operasi int dibagi int menghasilkan int dengan pembulatan ke bawah (truncation) yaitu 7. Nilai 7 ini baru kemudian di-assign ke variabel bertipe double, sehingga terjadi widening primitive conversion menjadi 7.0 (bukan 7.5!). Untuk mendapatkan 7.5, salah satu operan wajib berformat floating-point, misalnya / 2.0."
    },
    {
      "id": "k1_5",
      "topic": "Literal Floating Point & Suffix F",
      "question": "Kode float price = 9.99; menghasilkan compile error. Perbaikan manakah yang membuat kode dapat dikompilasi dan tetap menyimpan nilai 9.99?",
      "code": "float price = 9.99; // compile error",
      "options": [
        "float price = 9.99d;",
        "int price = 9.99;",
        "float price = \"9.99\";",
        "float price = 9.99f;",
        "float price = (int) 9.99;"
      ],
      "correct": 3,
      "explanation": "Di Java, setiap literal desimal seperti 9.99 secara default bertipe 64-bit double. Menugaskannya ke variabel 32-bit float merupakan narrowing conversion yang ditolak compiler. Menambahkan akhiran 'f' atau 'F' (9.99f) memberi tahu compiler bahwa literal tersebut bertipe float."
    },
    {
      "id": "k1_6",
      "topic": "Perulangan & Break Statement",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var sum = 0;\nfor (var i = 1; i <= 10; i++) {\n    sum += i;\n    if (sum > 20) {\n        break;\n    }\n}\nSystem.out.println(sum);",
      "options": [
        "55",
        "28",
        "15",
        "21",
        "20"
      ],
      "correct": 3,
      "explanation": "Tracing perulangan: i=1 -> sum=1; i=2 -> sum=3; i=3 -> sum=6; i=4 -> sum=10; i=5 -> sum=15; i=6 -> sum=21. Pada saat sum bernilai 21, kondisi if (sum > 20) bernilai true, instruksi break langsung dieksekusi untuk keluar dari loop. Nilai akhir sum yang dicetak adalah 21."
    },
    {
      "id": "k1_7",
      "topic": "Switch Fall-through (Colon Syntax)",
      "question": "Apa output kode berikut?",
      "code": "var n = 2;\nswitch (n) {\n    case 1: System.out.print(\"A\");\n    case 2: System.out.print(\"B\");\n    case 3: System.out.print(\"C\"); break;\n    case 4: System.out.print(\"D\");\n    default: System.out.print(\"E\");\n}",
      "options": [
        "ABC",
        "BC",
        "BCDE",
        "B",
        "C"
      ],
      "correct": 1,
      "explanation": "Pada switch klasik dengan tanda titik dua (:), ketika case 2 cocok, teks 'B' dicetak. Karena di case 2 tidak ada instruksi break;, eksekusi jatuh ke case berikutnya (fall-through) yaitu case 3. Teks 'C' dicetak, lalu ada break; yang menghentikan switch. Output total: 'BC'."
    },
    {
      "id": "k1_8",
      "topic": "Terminasi Perulangan (Infinite Loop Detection)",
      "question": "Manakah satu-satunya perulangan berikut yang pasti berhenti?",
      "code": "// Analisis kelima perulangan:\n// a. for (var i = 0; i != 7; i += 2) {}\n// b. var i = 1; while (i < 100) { i *= 2; }\n// c. var i = 5; while (i != 0) { i -= 2; }\n// d. var i = 0; while (i < 5) { i *= 2; }\n// e. var i = 20; while (i > 1) { i = i / 2 + 1; }",
      "options": [
        "a. for (var i = 0; i != 7; i += 2) { }",
        "b. var i = 1; while (i < 100) { i *= 2; }",
        "c. var i = 5; while (i != 0) { i -= 2; }",
        "d. var i = 0; while (i < 5) { i *= 2; }",
        "e. var i = 20; while (i > 1) { i = i / 2 + 1; }"
      ],
      "correct": 1,
      "explanation": "Pada opsi b, nilai i berlipat ganda: 1, 2, 4, 8, 16, 32, 64, 128. Saat i=128, kondisi (i < 100) bernilai false dan loop berhenti secara pasti. Opsi a melompati 7 (0,2,4,6,8..), opsi c melompati 0 (5,3,1,-1..), opsi d tetap 0 selamanya (0*2=0), opsi e konvergen ke 2 dan terjebak di 2 (2/2+1=2)."
    },
    {
      "id": "k1_9",
      "topic": "Looping dengan Filter Modulo",
      "question": "Apa output kode berikut?",
      "code": "var x = 0;\nwhile (x < 12) {\n    if (x % 4 == 0) {\n        System.out.print(x + \" \");\n    }\n    x += 2;\n}",
      "options": [
        "0 8 ",
        "0 4 8 ",
        "0 4 8 12 ",
        "4 8 12 ",
        "0 4 "
      ],
      "correct": 1,
      "explanation": "Nilai x berjalan dengan kelipatan 2: 0, 2, 4, 6, 8, 10. Nilai yang habis dibagi 4 (x % 4 == 0) adalah: 0 (0%4==0 -> print '0 '), 4 (4%4==0 -> print '4 '), dan 8 (8%4==0 -> print '8 '). Saat x mencapai 12, kondisi x < 12 bernilai false sehingga 12 tidak dicetak. Output: '0 4 8 '."
    },
    {
      "id": "k1_10",
      "topic": "Nested Loop Complexity",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var cnt = 0;\nfor (var i = 1; i <= 3; i++) {\n    for (var j = 1; j <= i; j++) {\n        cnt++;\n    }\n}\nSystem.out.println(cnt);",
      "options": [
        "6",
        "12",
        "9",
        "3",
        "8"
      ],
      "correct": 0,
      "explanation": "Ini adalah bentuk deret segitiga: ketika i=1, loop dalam jalan 1 kali (j=1). Ketika i=2, loop dalam jalan 2 kali (j=1,2). Ketika i=3, loop dalam jalan 3 kali (j=1,2,3). Total eksekusi cnt++ adalah 1 + 2 + 3 = 6."
    },
    {
      "id": "k1_11",
      "topic": "Definite Assignment Rule",
      "question": "Apa yang terjadi ketika kode berikut dikompilasi dan dijalankan?",
      "code": "int a = 3;\nint b;\nif (a > 5) {\n    b = 1;\n}\nSystem.out.println(b);",
      "options": [
        "Runtime error karena b bernilai null saat dicetak",
        "Mencetak 0 karena nilai awal int adalah nol",
        "Compile error karena b mungkin belum diberi nilai",
        "Mencetak 1 karena kondisi if bernilai benar",
        "Tidak mencetak apa pun karena if tidak dijalankan"
      ],
      "correct": 2,
      "explanation": "Dalam spesifikasi Java (Definite Assignment Rule), setiap variabel lokal (local variable) WAJIB telah pasti memiliki nilai sebelum dibaca. Karena kondisi if (a > 5) bernilai false (3 > 5 is false) dan tidak ada blok else, variabel b berpotensi tidak terinisialisasi saat System.out.println(b) dipanggil. Compiler menolak kode ini pada saat kompilasi."
    },
    {
      "id": "k1_12",
      "topic": "Tracing Batas Akhir While Loop",
      "question": "Berapa nilai i yang dicetak oleh kode berikut?",
      "code": "var i = 0;\nwhile (i < 10) {\n    i += 3;\n}\nSystem.out.println(i);",
      "options": [
        "12",
        "3",
        "15",
        "10",
        "9"
      ],
      "correct": 0,
      "explanation": "Nilai awal i=0. Iterasi 1: 0 < 10 -> i menjadi 3. Iterasi 2: 3 < 10 -> i menjadi 6. Iterasi 3: 6 < 10 -> i menjadi 9. Iterasi 4: 9 < 10 masih TRUE! -> i menjadi 9 + 3 = 12. Iterasi 5: 12 < 10 FALSE! Loop berhenti. Nilai i di luar loop yang dicetak adalah 12."
    },
    {
      "id": "k1_13",
      "topic": "Konversi For Loop ke While Loop",
      "question": "Manakah perulangan while yang setara dengan perulangan for berikut?",
      "code": "for (var i = 0; i < 4; i++) {\n    System.out.print(i);\n}",
      "options": [
        "var i = 0; while (i < 4) { i++; System.out.print(i); }",
        "var i = 0; while (i < 4) { System.out.print(i); i--; }",
        "var i = 0; while (i <= 4) { System.out.print(i); i++; }",
        "var i = 0; while (i < 4) { System.out.print(i); i++; }",
        "var i = 1; while (i < 4) { System.out.print(i); i++; }"
      ],
      "correct": 3,
      "explanation": "For loop di atas mencetak urutan: 0, 1, 2, 3. Pada opsi d: i diinisialisasi 0, mencetak 0 lalu i++, kemudian mencetak 1 lalu i++, sampai i=3 dicetak dan i menjadi 4 (kondisi i < 4 false, loop selesai). Ini menghasilkan output 0123 yang persis identik."
    },
    {
      "id": "k1_14",
      "topic": "Semantik Do-While Loop (Post-Condition)",
      "question": "Apa yang terjadi ketika kode berikut dijalankan?",
      "code": "var n = 10;\ndo {\n    System.out.print(n + \" \");\n    n++;\n} while (n < 5);",
      "options": [
        "Tidak mencetak apa pun",
        "Gagal dikompilasi",
        "Mencetak 10 satu kali",
        "Berulang tanpa henti",
        "Mencetak 10 sampai 14"
      ],
      "correct": 2,
      "explanation": "Karakteristik utama do-while adalah evaluasi kondisi dilakukan di AKHIR (post-test). Badan perulangan dijamin selalu dieksekusi minimal satu kali. Pertama kali masuk: mencetak '10 ', lalu n bernilai 11. Saat kondisi (11 < 5) dicek bernilai FALSE, perulangan langsung berhenti. Hasilnya mencetak angka 10 tepat satu kali."
    },
    {
      "id": "k1_15",
      "topic": "Case Sensitivity pada Identifier",
      "question": "Apa hasil eksekusi kode berikut?",
      "code": "int Total = 5;\nint total = 10;\nSystem.out.println(Total + total);",
      "options": [
        "Compile error",
        "Mencetak 5",
        "Mencetak 10",
        "Mencetak 15",
        "Mencetak 510"
      ],
      "correct": 3,
      "explanation": "Java bersifat strictly case-sensitive. Identifier 'Total' (huruf T kapital) dan 'total' (huruf t kecil) dialokasikan sebagai dua variabel yang sepenuhnya berbeda di Stack. Keduanya sah dan valid. Penjumlahan keduanya: 5 + 10 = 15."
    },
    {
      "id": "k1_16",
      "topic": "Jebakan Swap Variabel",
      "question": "Setelah kode berikut dijalankan, berapa nilai p dan q?",
      "code": "var p = 7;\nvar q = 9;\np = q;\nq = p;",
      "options": [
        "p = 7 dan q = 7",
        "p = 9 dan q = 9",
        "p = 9 dan q = 7",
        "p = 16 dan q = 9",
        "p = 7 dan q = 9"
      ],
      "correct": 1,
      "explanation": "Perhatikan urutan sekuensial eksekusi: 1) p = q membuat nilai p ditimpa menjadi 9 (nilai 7 lenyap). 2) q = p membuat nilai q diisi dengan nilai p saat ini (yaitu 9). Hasil akhir kedua variabel sama-sama bernilai 9! Untuk menukar nilai dengan benar, wajib menggunakan variabel bantuan penampung sementara (temp)."
    },
    {
      "id": "k1_17",
      "topic": "Nested Ternary Operator",
      "question": "Apa yang dihitung oleh ekspresi pada variabel m berikut?",
      "code": "var m = a > b ? (a > c ? a : c) : (b > c ? b : c);",
      "options": [
        "Selisih nilai terbesar dengan nilai terkecil",
        "Nilai tengah di antara a, b, dan c",
        "Nilai a bila a lebih besar dari b dan c",
        "Nilai terkecil di antara a, b, dan c",
        "Nilai terbesar di antara a, b, dan c"
      ],
      "correct": 4,
      "explanation": "Analisis cabang ternary: Jika a > b, maka bandingkan a dengan c untuk mengambil yang terbesar. Jika a <= b (artinya b >= a), maka bandingkan b dengan c untuk mengambil yang terbesar. Dengan demikian, ekspresi ini selalu mengembalikan nilai maksimum (terbesar) di antara ketiga bilangan a, b, dan c."
    },
    {
      "id": "k1_18",
      "topic": "Penyederhanaan Logika Boolean",
      "question": "Manakah pernyataan yang menggantikan blok if-else berikut dengan benar?",
      "code": "boolean even;\nif (number % 2 == 0) {\n    even = true;\n} else {\n    even = false;\n}",
      "options": [
        "boolean even = (number % 2 = 0);",
        "boolean even = number % 2 == 0;",
        "boolean even = number % 2 != 0;",
        "boolean even = number / 2 == 0;",
        "boolean even = number % 2;"
      ],
      "correct": 1,
      "explanation": "Ekspresi perbandingan (number % 2 == 0) secara langsung menghasilkan nilai boolean (true jika genap, false jika ganjil). Oleh karena itu, kita tidak perlu membungkusnya dalam if-else yang berlebihan; cukup langsung meng-assign hasilnya ke variabel: boolean even = number % 2 == 0; (prinsip clean code & idiomatic Java)."
    },
    {
      "id": "k1_19",
      "topic": "Scope Variabel pada Loop For",
      "question": "Apa yang terjadi pada kode berikut?",
      "code": "for (var i = 0; i < 3; i++) {\n}\nSystem.out.println(i);",
      "options": [
        "Gagal dikompilasi",
        "Mencetak angka 0",
        "Mencetak angka 3",
        "Mencetak angka 2",
        "Mencetak angka -1"
      ],
      "correct": 0,
      "explanation": "Variabel i dideklarasikan di dalam klausa header for: for (var i = 0; ...). Lingkup hidup (lexical block scope) variabel i terikat eksklusif hanya di dalam badan perulangan for. Begitu loop selesai, variabel i keluar dari scope dan dihancurkan dari tabel simbol. Memanggil i di luar loop menyebabkan compile error: 'cannot find symbol: variable i'."
    },
    {
      "id": "k1_20",
      "topic": "Compound Assignment Arithmetic",
      "question": "Apa output kode berikut?",
      "code": "var v = 10;\nv += 5;\nv *= 2;\nv -= 4;\nv /= 3;\nSystem.out.println(v);",
      "options": [
        "8",
        "7",
        "8.6",
        "9",
        "10"
      ],
      "correct": 0,
      "explanation": "Tracing aritmatika sekuensial: v = 10; v += 5 -> 15; v *= 2 -> 30; v -= 4 -> 26; v /= 3 -> 26 / 3. Karena v bertipe int, pembagian menghasilkan integer division (pemotongan desimal): 26 / 3 = 8. Nilai akhir yang dicetak adalah 8."
    },
    {
      "id": "k1_21",
      "topic": "Urutan Logika Percabangan If-Else If",
      "question": "Perhatikan kode berikut. Apa output kode tersebut dan apa penyebabnya?",
      "code": "var score = 95;\nif (score >= 60) {\n    System.out.println(\"D\");\n} else if (score >= 70) {\n    System.out.println(\"C\");\n} else if (score >= 80) {\n    System.out.println(\"B\");\n} else if (score >= 90) {\n    System.out.println(\"A\");\n} else {\n    System.out.println(\"F\");\n}",
      "options": [
        "A, karena 95 memenuhi syarat untuk nilai A",
        "Tidak ada output, karena kondisinya saling bertentangan",
        "A dan D, karena dua kondisi terpenuhi sekaligus",
        "F, karena 95 tidak ada di antara rentang yang ada",
        "D, karena kondisi pertama sudah terpenuhi lebih dulu"
      ],
      "correct": 4,
      "explanation": "Pada struktur tangga if-else if, JVM mengevaluasi kondisi secara berurutan dari atas ke bawah. Kondisi pertama (score >= 60) langsung bernilai TRUE untuk 95. Blok tersebut langsung mencetak 'D' dan seluruh sisa rantai else if di bawahnya diabaikan. Ini adalah kesalahan logika umum (bug): pengecekan grade harus diurutkan dari batas tertinggi (>= 90) ke batas terendah."
    },
    {
      "id": "k1_22",
      "topic": "Chained Relational Comparison Error",
      "question": "Mengapa ekspresi 1 < a < 10 (a bertipe int) menghasilkan compile error?",
      "code": "int a = 5;\n// if (1 < a < 10) {} // Compile error!",
      "options": [
        "Karena a < 10 dievaluasi lebih dahulu, lalu dibandingkan dengan 1",
        "Karena 1 < a menghasilkan int, yang tidak boleh dibandingkan lagi",
        "Karena 1 < a menghasilkan boolean, lalu dibandingkan dengan int 10",
        "Karena operator < tidak dapat dipakai bersama bilangan bertipe int",
        "Karena operator < hanya boleh muncul satu kali dalam satu ekspresi"
      ],
      "correct": 2,
      "explanation": "Operator relasional bersifat left-associative. Evaluasi 1 < a dieksekusi terlebih dahulu dan menghasilkan tipe boolean (true atau false). Ekspresi kemudian menjadi boolean < 10 (misalnya true < 10). Java secara tegas melarang perbandingan relasional antara boolean dengan bilangan bulat (int). Ekspresi yang benar harus memakai operator logika: (1 < a && a < 10)."
    },
    {
      "id": "k1_23",
      "topic": "Evaluasi Nilai Batas (Boundary Condition)",
      "question": "Apa output kode berikut?",
      "code": "var bmi = 25.0;\nif (bmi < 18.5) {\n    System.out.println(\"Kurang\");\n} else if (bmi < 25.0) {\n    System.out.println(\"Normal\");\n} else if (bmi < 30.0) {\n    System.out.println(\"Berlebih\");\n} else {\n    System.out.println(\"Obesitas\");\n}",
      "options": [
        "Mencetak Normal",
        "Mencetak Berlebih",
        "Tidak mencetak apa pun",
        "Mencetak Kurang",
        "Mencetak Obesitas"
      ],
      "correct": 1,
      "explanation": "Perhatikan operator perbandingan: kondisi kedua adalah bmi < 25.0 (menggunakan strictly less-than '<', bukan '<='). Karena bmi bernilai tepat 25.0, maka 25.0 < 25.0 bernilai FALSE! Eksekusi berpindah ke cabang berikutnya: bmi < 30.0 (25.0 < 30.0) yang bernilai TRUE, sehingga mencetak 'Berlebih'."
    },
    {
      "id": "k1_24",
      "topic": "Perhitungan Iterasi Loop Step",
      "question": "Berapa kali badan perulangan berikut dijalankan?",
      "code": "for (var i = 3; i <= 20; i += 4) {\n    System.out.println(i);\n}",
      "options": [
        "5",
        "6",
        "4",
        "8",
        "7"
      ],
      "correct": 0,
      "explanation": "Mari kita daftar nilai i pada setiap iterasi: Iterasi 1: i=3; Iterasi 2: i=7; Iterasi 3: i=11; Iterasi 4: i=15; Iterasi 5: i=19. Pada langkah berikutnya, i menjadi 23. Karena 23 <= 20 bernilai FALSE, perulangan berhenti. Badan perulangan dijalankan tepat 5 kali."
    },
    {
      "id": "k1_25",
      "topic": "Aturan Penamaan Identifier Java",
      "question": "Perhatikan lima deklarasi variabel berikut. Manakah satu-satunya deklarasi yang dapat dikompilasi tanpa error?",
      "code": "// Deklarasi variabel:\n// int 2jumlah = 5;\n// int total-harga = 5;\n// int _nilai$ = 5;\n// int class = 5;\n// int nilai akhir = 5;",
      "options": [
        "int 2jumlah = 5;",
        "int total-harga = 5;",
        "int _nilai$ = 5;",
        "int class = 5;",
        "int nilai akhir = 5;"
      ],
      "correct": 2,
      "explanation": "Aturan identifier Java: 1) Tidak boleh diawali angka (2jumlah error). 2) Tidak boleh mengandung tanda minus/operator (total-harga error). 3) Tidak boleh menggunakan kata kunci cadangan/reserved keywords ('class' error). 4) Tidak boleh mengandung spasi (nilai akhir error). Identifier hanya boleh terdiri dari huruf, angka, underscore (_), dan tanda dollar ($), serta boleh diawali oleh '_' atau '$'. Sehingga int _nilai$ = 5; sepenuhnya valid!"
    }
  ],
  "uts": [
    {
      "id": "uts_1",
      "topic": "Basis Bilangan Literal (Biner, Oktal, Hex)",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "System.out.println(0b1010 + 010 + 0x1F);",
      "options": [
        "49",
        "1021",
        "39",
        "55",
        "64"
      ],
      "correct": 0,
      "explanation": "💡 Konsep Kunci:\nDi Java, awalan angka menentukan basis bilangannya:\n• Awalan '0b' = Biner (basis 2)\n• Awalan angka '0' di depan = Oktal (basis 8)\n• Awalan '0x' = Heksadesimal (basis 16)\n\n📋 Perhitungan Setiap Bilangan:\n• 0b1010 = 1*(2^3) + 0*(2^2) + 1*(2^1) + 0*(2^0) = 8 + 2 = 10\n• 010 (Oktal) = 1*(8^1) + 0*(8^0) = 8 (Hati-hati: ini bukan angka 10!)\n• 0x1F (Heksa) = 1*16 + 15 = 31\n\n🎯 Penjumlahan Akhir:\n10 + 8 + 31 = 49."
    },
    {
      "id": "uts_2",
      "topic": "Tracing Loop Pembagian Berulang",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var n = 1000;\nvar steps = 0;\nwhile (n > 1) {\n    n /= 3;\n    steps++;\n}\nSystem.out.println(steps);",
      "options": [
        "5",
        "6",
        "7",
        "333",
        "4"
      ],
      "correct": 1,
      "explanation": "💡 Konsep Kunci:\nLoop ini akan terus berulang selama nilai n > 1. Setiap putaran, nilai n dibagi 3 (n /= 3).\nIngat aturan emas bilangan bulat (integer) di Java: pembagian selalu membuang koma desimal (dibulatkan ke bawah, bukan ke atas)!\n\n📋 Tracing Langkah demi Langkah:\n• Awal: n = 1000, steps = 0\n• Langkah 1: n = 1000 / 3 = 333 (steps bertambah jadi 1)\n• Langkah 2: n = 333 / 3 = 111 (steps bertambah jadi 2)\n• Langkah 3: n = 111 / 3 = 37 (steps bertambah jadi 3)\n• Langkah 4: n = 37 / 3 = 12 (steps bertambah jadi 4)\n• Langkah 5: n = 12 / 3 = 4 (steps bertambah jadi 5)\n• Langkah 6: n = 4 / 3 = 1 (steps bertambah jadi 6)\n\n🛑 Titik Berhenti:\nPada langkah ke-6, nilai n berubah menjadi 1.\nKomputer langsung mengecek syarat while: apakah 1 > 1? Jawabannya TIDAK (FALSE)!\nMaka perulangan langsung berhenti seketika.\n\n🎯 Jawaban Akhir:\nNilai steps yang dicetak adalah 6."
    },
    {
      "id": "uts_3",
      "topic": "Presedensi String Concatenation (+)",
      "question": "Apa yang dicetak oleh kode berikut?",
      "code": "System.out.println(1 + 2 + \"A\" + 1 + 2);",
      "options": [
        "3A3",
        "3A12",
        "12A3",
        "Compile error",
        "12A12"
      ],
      "correct": 1,
      "explanation": "💡 Konsep Kunci:\nOperator tambah (+) dievaluasi dari kiri ke kanan. Jika bertemu dua angka, dia menjumlahkan. Begitu menyentuh teks (String), dia berubah fungsi jadi menempelkan teks!\n\n📋 Langkah demi Langkah:\n• Langkah 1: 1 + 2 = 3 (penjumlahan integer murni)\n• Langkah 2: 3 + \"A\" = \"3A\" (angka 3 ditempel dengan huruf A jadi String)\n• Langkah 3: \"3A\" + 1 = \"3A1\" (karena sudah jadi teks, angka 1 ikutan tertempel)\n• Langkah 4: \"3A1\" + 2 = \"3A12\" (angka 2 tertempel di ujung belakang)\n\n🎯 Jawaban Akhir:\nTeks yang dicetak adalah 3A12."
    },
    {
      "id": "uts_4",
      "topic": "Kapasitas Tipe Data Signed Short 16-Bit",
      "question": "Tipe data short menggunakan 2 byte (16 bit) dan bersifat signed. Berapa banyak nilai berbeda yang dapat disimpan oleh sebuah variabel bertipe short?",
      "code": "// Tipe data short: 16-bit signed integer",
      "options": [
        "32768",
        "32767",
        "131072",
        "65535",
        "65536"
      ],
      "correct": 4,
      "explanation": "Dengan lebar 16 bit, total variasi kombinasi bit unik yang dapat dibentuk adalah 2^16 = 65,536 nilai berbeda. Rentang nilainya terbagi dari -32,768 hingga +32,767 (termasuk nol). Hati-hati jangan terkecoh dengan nilai maksimum 32,767; total nilai berbeda adalah 65,536."
    },
    {
      "id": "uts_5",
      "topic": "Algoritma Tahun Kabisat & Operator Bitwise XOR (^)",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var count = 0;\nfor (var year = 1900; year <= 2100; year++) {\n    if (year % 400 == 0 || (year % 4 == 0 ^ year % 100 == 0)) {\n        count++;\n    }\n}\nSystem.out.println(count);",
      "options": [
        "51",
        "48",
        "47",
        "49",
        "50"
      ],
      "correct": 3,
      "explanation": "Ekspresi (year % 4 == 0 ^ year % 100 == 0) memanfaatkan XOR: jika tahun kelipatan 4 tapi bukan abad (true ^ false = true), tahun tersebut kabisat. Jika tahun abad kelipatan 100 dan 4 (true ^ true = false), tahun itu gugur kecuali habis dibagi 400. Ini tepat logika tahun kabisat (Leap Year) dari 1900 hingga 2100. Total kelipatan 4 ada 51 tahun, dikurangi 1900 dan 2100 yang bukan kabisat (2000 tetap kabisat karena habis dibagi 400), sehingga total = 51 - 2 = 49."
    },
    {
      "id": "uts_6",
      "topic": "Assignment vs Equality Operator pada If Condition",
      "question": "Mengapa kode berikut gagal dikompilasi?",
      "code": "int x = 5;\nif (x = 5) {\n    System.out.println(\"Lima\");\n}",
      "options": [
        "Karena x = 5 adalah assignment yang bernilai int, bukan boolean",
        "Karena if tidak boleh memuat bilangan bulat di dalam kurung",
        "Karena blok if wajib diikuti oleh blok else sebagai pasangan",
        "Karena variabel x sudah diberi nilai sebelum if dijalankan",
        "Karena variabel x harus bertipe boolean agar dapat diperiksa if"
      ],
      "correct": 0,
      "explanation": "Di Java, 'x = 5' adalah ekspresi penugasan (assignment), bukan perbandingan kesetaraan (==). Nilai hasil dari ekspresi assignment tersebut adalah nilai yang ditugaskan, yaitu bilangan integer 5. Kondisi di dalam klausa if (...) di Java WAJIB bertipe boolean murni. Karena int tidak dapat di-cast otomatis ke boolean, compiler langsung melempar error: 'incompatible types: int cannot be converted to boolean'."
    },
    {
      "id": "uts_7",
      "topic": "Presedensi Operator Aritmatika Bersarang",
      "question": "Seorang mahasiswa menghitung a modulo b tanpa operator % dengan kode berikut. Berapa nilai yang dicetak dan apa kesimpulannya?",
      "code": "var a = 23;\nvar b = 5;\nvar result = a - b * a / b;\nSystem.out.println(result);",
      "options": [
        "18, karena hanya nilai b yang dikurangkan dari nilai a",
        "3, karena a / b dievaluasi lebih dulu sebelum dikalikan dengan b",
        "0, karena hasil bagi 23 dengan 5 dibulatkan ke atas menjadi 5",
        "0, karena b * a / b dievaluasi dari kiri sehingga sama dengan a",
        "3, karena rumus ini selalu menghasilkan sisa pembagian yang benar"
      ],
      "correct": 3,
      "explanation": "Operator perkalian (*) dan pembagian (/) memiliki level presedensi yang setara dan dievaluasi dari kiri ke kanan (left-associative). Maka b * a dievaluasi lebih dulu: 5 * 23 = 115. Kemudian 115 / 5 = 23. Terakhir a - 23 = 23 - 23 = 0. Mahasiswa tersebut salah meletakkan tanda kurung; agar berfungsi sebagai modulo, ekspresi harus ditulis: a - (a / b) * b."
    },
    {
      "id": "uts_8",
      "topic": "Presisi Floating Point IEEE 754 & Infinite Loop",
      "question": "Apa yang terjadi ketika kode berikut dijalankan?",
      "code": "for (var x = 0.0; x != 1.0; x += 0.1) {\n    System.out.println(x);\n}",
      "options": [
        "Berulang tanpa henti sebab x tidak pernah persis 1.0",
        "Gagal dikompilasi karena var tidak boleh bertipe double",
        "Mencetak 11 nilai lalu berhenti saat x mencapai 1.0",
        "Mencetak 10 nilai lalu berhenti saat x mencapai 1.0",
        "Mencetak 9 nilai lalu berhenti karena x melewati 1.0"
      ],
      "correct": 0,
      "explanation": "Pelajaran arsitektur komputer penting: Bilangan desimal pecahan seperti 0.1 tidak dapat direpresentasikan secara eksak dalam biner floating-point IEEE 754 (mengalami rounding error tak hingga). Penjumlahan berulang x += 0.1 menghasilkan nilai akumulasi seperti 0.9999999999999999 lalu melompat ke 1.0000000000000002. Nilai x tidak pernah bernilai tepat persis 1.0, sehingga kondisi x != 1.0 selalu bernilai TRUE selamanya (Infinite Loop!). Jangan pernah memakai operator != atau == pada floating-point loop counter!"
    },
    {
      "id": "uts_9",
      "topic": "Ekuivalensi Percabangan Bersarang ke Operator Ternary",
      "question": "Manakah pernyataan dengan operator ternary yang ekuivalen dengan blok berikut?",
      "code": "if (x > 0) {\n    r = 1;\n} else if (x < 0) {\n    r = -1;\n} else {\n    r = 0;\n}",
      "options": [
        "r = x > 0 ? 1 : x < 0 ? 0 : -1;",
        "r = x > 0 ? 1 : x < 0 ? -1 : 0;",
        "r = x > 0 ? 1 : x == 0 ? -1 : 0;",
        "r = x >= 0 ? 1 : x < 0 ? -1 : 0;",
        "r = x < 0 ? 1 : x > 0 ? -1 : 0;"
      ],
      "correct": 1,
      "explanation": "Sintaks operator ternary bertingkat: condition1 ? val1 : (condition2 ? val2 : valDefault). Jika x > 0 bernilai 1. Jika tidak, masuk ke kondisi kedua (x < 0), jika true bernilai -1, jika false bernilai 0. Maka ekspresi ekuivalen yang tepat adalah: r = x > 0 ? 1 : x < 0 ? -1 : 0;."
    },
    {
      "id": "uts_10",
      "topic": "Evaluasi Compound Assignment & Post-Increment",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "int x = 12;\nx %= 5;\nx *= x + 3;\nx -= x++ % 4;\nSystem.out.println(x);",
      "options": [
        "7",
        "8",
        "9",
        "10",
        "6"
      ],
      "correct": 1,
      "explanation": "💡 Konsep Kunci:\nPerhatikan urutan penugasan di Java (x -= ...). Nilai lama x di sisi kiri akan dicatat dan dikunci terlebih dahulu sebelum sisi kanan dievaluasi!\n\n📋 Langkah demi Langkah:\n• x %= 5 : 12 dibagi 5 sisanya adalah 2 (x jadi 2)\n• x *= x + 3 : x = 2 * (2 + 3) = 10 (x jadi 10)\n• x -= x++ % 4 :\n  - Komputer mengunci nilai lama x di sebelah kiri: 10\n  - Sisi kanan dievaluasi: x++ bernilai 10 (lalu x di memori naik jadi 11)\n  - 10 % 4 menghasilkan sisa 2\n  - Hasil penugasan: Nilai lama dikurangi sisa kanan = 10 - 2 = 8\n\n🎯 Jawaban Akhir:\nNilai x yang dicetak adalah 8."
    },
    {
      "id": "uts_11",
      "topic": "Casting & Tipe Hasil Pembagian",
      "question": "Empat dari lima ekspresi berikut bernilai sama. Manakah ekspresi yang hasilnya berbeda?",
      "code": "// a. (float) 22 / 7\n// b. 22 / (int) 7.0\n// c. (int) (22.0 / 7)\n// d. (int) 22.0 / 7\n// e. 22L / (long) 7",
      "options": [
        "a. (float) 22 / 7",
        "b. 22 / (int) 7.0",
        "c. (int) (22.0 / 7)",
        "d. (int) 22.0 / 7",
        "e. 22L / (long) 7"
      ],
      "correct": 0,
      "explanation": "Pada opsi b, c, d, dan e, seluruh pembagian menghasilkan integer division bernilai 3 (atau 3L). Sedangkan pada opsi a: (float) 22 / 7 meng-cast angka 22 menjadi float 22.0f, sehingga pembagian menjadi floating-point division yang menghasilkan nilai pecahan desimal 3.142857f. Hasilnya berbeda dengan empat opsi lainnya."
    },
    {
      "id": "uts_12",
      "topic": "Short-Circuit Logic (&&, ||) vs Bitwise Logic (|)",
      "question": "Apa output kode berikut?",
      "code": "int i = 0, j = 0;\nif (i++ == 0 || j++ == 0) {\n    i += 10;\n}\nif (i++ == 0 && j++ == 0) {\n    i += 100;\n}\nif (++j > 0 | i++ > 100) {\n    j += 1000;\n}\nSystem.out.println(i + \" \" + j);",
      "options": [
        "13 1001",
        "13 1002",
        "12 1000",
        "12 1001",
        "13 1000"
      ],
      "correct": 0,
      "explanation": "💡 Konsep Kunci:\n• Operator || dan && adalah 'pemalas pintar' (Short-Circuit): kalau sisi kiri sudah menentukan hasil, sisi kanan TIDAK PERNAH disentuh!\n• Sebaliknya, operator | (garis tunggal) adalah 'pekerja keras': KEDUA SISI WAJIB DIJALANKAN!\n\n📋 Tracing Langkah demi Langkah:\n• Baris 1: if (i++ == 0 || j++ == 0)\n  - i++ bernilai 0 (BENAR), lalu i naik jadi 1.\n  - Karena sisi kiri sudah BENAR, operator || langsung berhenti! j++ TIDAK DIJALANKAN (j tetap 0).\n  - Badan if jalan: i += 10, sehingga i menjadi 11.\n• Baris 2: if (i++ == 0 && j++ == 0)\n  - i++ bernilai 11 (SALAH), lalu i naik jadi 12.\n  - Karena sisi kiri SALAH, operator && langsung berhenti! j++ TIDAK DIJALANKAN.\n• Baris 3: if (++j > 0 | i++ > 100)\n  - Tanda garis tunggal (|) memaksa KEDUA belah pihak dievaluasi!\n  - ++j menaikkan j jadi 1 (1 > 0 bernilai BENAR).\n  - i++ bernilai 12 (12 > 100 bernilai SALAH), lalu i naik jadi 13.\n  - Karena kondisi BENAR | SALAH = BENAR, badan if jalan: j += 1000 (j jadi 1 + 1000 = 1001).\n\n🎯 Jawaban Akhir:\nNilai i = 13, nilai j = 1001 (dicetak '13 1001')."
    },
    {
      "id": "uts_13",
      "topic": "Chained Assignment & Right-Associative",
      "question": "Apa output kode berikut?",
      "code": "int a = 2, b = 3, c;\nc = a = b + 4;\nb = a - c;\na += b += 5;\nSystem.out.println(a + \" \" + b + \" \" + c);",
      "options": [
        "12 5 2",
        "7 5 7",
        "12 5 7",
        "10 5 7",
        "12 0 7"
      ],
      "correct": 2,
      "explanation": "💡 Konsep Kunci:\nPenugasan berantai (seperti a = b = c) selalu dihitung dari KANAN ke KIRI!\n\n📋 Langkah demi Langkah:\n• c = a = b + 4 :\n  - b + 4 = 3 + 4 = 7.\n  - Nilai 7 ini diisi ke a (a = 7), lalu diisi ke c (c = 7).\n• b = a - c :\n  - 7 - 7 = 0 (b jadi 0).\n• a += b += 5 :\n  - Dihitung dari kanan dulu: b += 5 membuat b = 0 + 5 = 5.\n  - Lalu sebelah kiri: a += 5 membuat a = 7 + 5 = 12.\n\n🎯 Jawaban Akhir:\nNilai a = 12, b = 5, c = 7 (dicetak '12 5 7')."
    },
    {
      "id": "uts_14",
      "topic": "Deret Aritmatika & Algoritma Penjumlahan Kelipatan",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var s = 0;\nfor (var i = 1; i <= 100; i++) {\n    if (i % 4 == 0) {\n        s += i;\n    }\n}\nSystem.out.println(s);",
      "options": [
        "25",
        "1250",
        "1300",
        "2600",
        "1200"
      ],
      "correct": 2,
      "explanation": "Deret bilangan kelipatan 4 dari 1 sampai 100 adalah: 4, 8, 12, ..., 100. Ini adalah barisan aritmatika dengan suku pertama a = 4, beda b = 4, dan suku terakhir Un = 100. Banyaknya suku n = 100 / 4 = 25. Jumlah deret Sn = n/2 * (a + Un) = 25/2 * (4 + 100) = 25/2 * 104 = 25 * 52 = 1300."
    },
    {
      "id": "uts_15",
      "topic": "Default Label Fall-through pada Switch",
      "question": "Apa output kode berikut?",
      "code": "int n = 3;\nswitch (n) {\n    default:\n        System.out.print(\"D\");\n    case 1:\n        System.out.print(\"A\");\n        break;\n    case 2:\n        System.out.print(\"B\");\n}",
      "options": [
        "B",
        "DA",
        "DAB",
        "A",
        "D"
      ],
      "correct": 1,
      "explanation": "Nilai n = 3 tidak cocok dengan case 1 maupun case 2, sehingga aliran eksekusi melompat ke label default:. Huruf 'D' dicetak. Karena di blok default tidak ada pernyataan 'break;', eksekusi terus jatuh ke bawah (fall-through) memasuki case 1:. Huruf 'A' dicetak. Baru kemudian ditemui break; yang menghentikan switch. Output total: 'DA'."
    },
    {
      "id": "uts_16",
      "topic": "Perulangan For dengan Step Kustom",
      "question": "Apa yang dicetak oleh kode berikut?",
      "code": "for (var i = 2; i <= 20; i += 6) {\n    System.out.print(i + \" \");\n}",
      "options": [
        "2 8 14 20 26 ",
        "2 8 14 ",
        "8 14 20 ",
        "2 6 10 14 18 ",
        "2 8 14 20 "
      ],
      "correct": 4,
      "explanation": "Nilai awal i=2 (cetak '2 '). Langkah bertambah 6: i=8 (cetak '8 '). Langkah berikutnya: i=14 (cetak '14 '). Langkah berikutnya: i=20 (karena 20 <= 20 bernilai true, cetak '20 '). Langkah berikutnya: i=26, kondisi 26 <= 20 false, loop berakhir. Output: '2 8 14 20 '."
    },
    {
      "id": "uts_17",
      "topic": "Prefix/Postfix Precedence & Complex Arithmetic",
      "question": "Apa output kode berikut?",
      "code": "int x = 3;\nint y = x++ * 2 + --x;\nx += y++ - x--;\nSystem.out.println(x + \" \" + y);",
      "options": [
        "11 10",
        "9 9",
        "7 10",
        "9 10",
        "8 10"
      ],
      "correct": 3,
      "explanation": "Analisis presisi JVM: 1) int y = x++ * 2 + --x: Ruas x++ mengambil nilai 3 (lalu x naik jadi 4), dikalikan 2 = 6. Kemudian --x menurunkan x dari 4 kembali ke 3 dan bernilai 3. Maka y = 6 + 3 = 9. Nilai x saat ini adalah 3. 2) x += y++ - x--: Di Java, evaluasi ruas kiri x += menyimpan nilai awal x (yaitu 3). Ruas kanan dievaluasi: y++ mengambil nilai 9 (lalu y naik jadi 10). x-- mengambil nilai 3 (lalu x di memori turun jadi 2). Hasil pengurangan ruas kanan: 9 - 3 = 6. Penugasan compound: nilai lama x (3) + 6 = 9. Maka x = 9, y = 10. Output: '9 10'."
    },
    {
      "id": "uts_18",
      "topic": "Logika Rentang Diluar Batas (De Morgan Law)",
      "question": "Sebuah program harus memberi peringatan bila nilai x berada di luar rentang 10 sampai 20 (batas 10 dan 20 termasuk rentang yang valid). Manakah kondisi yang tepat?",
      "code": "// Batas valid: 10 <= x <= 20\n// Kondisi di luar batas valid: ?",
      "options": [
        "!(x < 10 || x > 20)",
        "x > 10 || x < 20",
        "x < 10 || x > 20",
        "x <= 10 || x >= 20",
        "x < 10 && x > 20"
      ],
      "correct": 2,
      "explanation": "Rentang yang valid adalah 10 <= x && x <= 20. Berdasarkan Hukum De Morgan, negasi dari berada di dalam rentang adalah: !(x >= 10 && x <= 20) ekuivalen dengan (x < 10 || x > 20). Artinya, nilai x lebih kecil dari batas bawah 10 ATAU lebih besar dari batas atas 20."
    },
    {
      "id": "uts_19",
      "topic": "Algoritma Deret Fibonacci Iteratif",
      "question": "Apa output kode berikut?",
      "code": "int a = 1, b = 1, n = 0;\nwhile (n < 5) {\n    int t = a + b;\n    a = b;\n    b = t;\n    n++;\n}\nSystem.out.println(a);",
      "options": [
        "5",
        "21",
        "13",
        "3",
        "8"
      ],
      "correct": 4,
      "explanation": "Ini adalah algoritma standar pergeseran deret Fibonacci: Awal: a=1, b=1. Iterasi 1 (n=0): t=2, a=1, b=2. Iterasi 2 (n=1): t=3, a=2, b=3. Iterasi 3 (n=2): t=5, a=3, b=5. Iterasi 4 (n=3): t=8, a=5, b=8. Iterasi 5 (n=4): t=13, a=8, b=13. Saat n=5, kondisi n < 5 bernilai false. Nilai a yang dicetak adalah 8."
    },
    {
      "id": "uts_20",
      "topic": "Collatz Conjecture (3n + 1) Tracing",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var n = 6;\nvar steps = 0;\nwhile (n != 1) {\n    n = n % 2 == 0 ? n / 2 : 3 * n + 1;\n    steps++;\n}\nSystem.out.println(steps);",
      "options": [
        "9",
        "8",
        "7",
        "16",
        "6"
      ],
      "correct": 1,
      "explanation": "💡 Konsep Kunci:\nIni adalah rumus terkenal Collatz Conjecture:\n• Jika n GENAP: bagi dua (n / 2)\n• Jika n GANJIL: kali tiga tambah satu (3 * n + 1)\nLoop berhenti saat n mencapai 1.\n\n📋 Tracing Langkah demi Langkah (Mulai n = 6):\n• Langkah 1: 6 (genap) -> 6 / 2 = 3\n• Langkah 2: 3 (ganjil) -> 3 * 3 + 1 = 10\n• Langkah 3: 10 (genap) -> 10 / 2 = 5\n• Langkah 4: 5 (ganjil) -> 3 * 5 + 1 = 16\n• Langkah 5: 16 (genap) -> 16 / 2 = 8\n• Langkah 6: 8 (genap) -> 8 / 2 = 4\n• Langkah 7: 4 (genap) -> 4 / 2 = 2\n• Langkah 8: 2 (genap) -> 2 / 2 = 1 (Tuntas!)\n\n🎯 Jawaban Akhir:\nTotal putaran (steps) yang dibutuhkan adalah 8."
    },
    {
      "id": "uts_21",
      "topic": "Pengecekan Ambang Batas If-Else Multi-kondisi",
      "question": "Apa yang dicetak oleh kode berikut?",
      "code": "int n = 75;\nif (n >= 80) {\n    System.out.println(\"A\");\n} else if (n >= 75) {\n    System.out.println(\"B+\");\n} else if (n >= 69) {\n    System.out.println(\"B\");\n} else {\n    System.out.println(\"C\");\n}",
      "options": [
        "B+ lalu B",
        "A",
        "B",
        "B+",
        "C"
      ],
      "correct": 3,
      "explanation": "Nilai n = 75. Kondisi pertama (75 >= 80) bernilai FALSE. Kondisi kedua (75 >= 75) bernilai TRUE karena terdapat operator tanda sama dengan (>=). Maka blok tersebut langsung mencetak 'B+' dan seluruh rantai else berikutnya dilewati."
    },
    {
      "id": "uts_22",
      "topic": "Type Inference 'var' dengan Mixed Numeric Promotion",
      "question": "Pada kode berikut, tipe data apakah yang disimpulkan oleh compiler untuk variabel v?",
      "code": "var v = 10 / 4 + 2.5f;",
      "options": [
        "float",
        "double",
        "int",
        "long",
        "short"
      ],
      "correct": 0,
      "explanation": "Tahapan evaluasi ekspresi: 1) 10 / 4 adalah integer division yang menghasilkan nilai int 2. 2) Penjumlahan int 2 + float 2.5f memicu aturan Binary Numeric Promotion di Java: operand int dipromosikan ke float menjadi 2.0f. Penjumlahan menghasilkan nilai float 4.5f. Oleh karena itu, inferensi tipe variabel 'var v' adalah float."
    },
    {
      "id": "uts_23",
      "topic": "Evaluasi Nested Ternary untuk Skema Tarif",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var gpa = 3.6;\nvar fee = gpa >= 3.75 ? 5000 : gpa > 3.5 ? 10000 : 15000;\nSystem.out.println(fee);",
      "options": [
        "5000",
        "10000",
        "15000",
        "0",
        "20000"
      ],
      "correct": 1,
      "explanation": "Nilai gpa = 3.6. Kondisi 1: gpa >= 3.75 (3.6 >= 3.75) bernilai FALSE, sehingga masuk ke cabang ekspresi kedua. Kondisi 2: gpa > 3.5 (3.6 > 3.5) bernilai TRUE. Maka nilai yang dipilih adalah 10000. Nilai fee yang dicetak adalah 10000."
    },
    {
      "id": "uts_24",
      "topic": "Widening vs Narrowing Primitive Conversion",
      "question": "Mengapa long l = 5; valid, tetapi int i = 5L; menghasilkan compile error?",
      "code": "long l = 5;  // Valid\nint i = 5L;  // Compile error!",
      "options": [
        "Karena compiler selalu menolak penugasan yang memakai akhiran L",
        "Karena int ke long menyempit, sedangkan long ke int melebar",
        "Karena long ke int menyempit sehingga perlu cast eksplisit",
        "Karena long ke int melebar sehingga perlu cast eksplisit",
        "Karena literal 5L bernilai lebih besar daripada rentang int"
      ],
      "correct": 2,
      "explanation": "Tipe int berukuran 4 byte (32-bit), sedangkan long berukuran 8 byte (64-bit). Menugaskan int ke long adalah Widening Conversion (pelebaran memori) yang aman dan otomatis. Sebaliknya, menugaskan long ke int adalah Narrowing Conversion (penyempitan) yang berpotensi memotong bit data penting, sehingga compiler Java mewajibkan explicit type casting: int i = (int) 5L;."
    },
    {
      "id": "uts_25",
      "topic": "Implicit Type Promotion pada Operator Penjumlahan Byte",
      "question": "Perhatikan kode berikut. Hanya satu baris yang menyebabkan compile error. Baris manakah itu dan mengapa?",
      "code": "byte b = 10;\nb = b + 1;                 // baris 2\nb += 1;                    // baris 3\nshort s = (short) (b * 2); // baris 4\nfloat f = 1 / 2;           // baris 5\ndouble d = 1 / 2.0f;       // baris 6",
      "options": [
        "Baris 4, karena b * 2 bertipe int sehingga tidak muat ke short",
        "Baris 2, karena b + 1 bertipe int sehingga tidak muat ke byte",
        "Baris 3, karena operator += tidak boleh dipakai pada tipe byte",
        "Baris 6, karena nilai float tidak dapat disimpan ke tipe double",
        "Baris 5, karena 1 / 2 bernilai nol sehingga tidak boleh ke float"
      ],
      "correct": 1,
      "explanation": "Aturan Java Numeric Promotion menyatakan bahwa setiap operasi aritmatika pada tipe byte atau short secara otomatis mempromosikan operan ke int (32-bit). Akibatnya, hasil dari b + 1 bertipe int. Menugaskan int ke byte b memerlukan narrowing cast eksplisit: b = (byte)(b + 1). Pada baris 3, operator compound b += 1 otomatis menyisipkan cast oleh compiler sehingga valid."
    },
    {
      "id": "uts_26",
      "topic": "Algoritma Pembalik Angka (Digit Reversal)",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var n = 90817;\nvar r = 0;\nwhile (n > 0) {\n    r = r * 10 + n % 10;\n    n /= 10;\n}\nSystem.out.println(r);",
      "options": [
        "90817",
        "71809",
        "71089",
        "71890",
        "98710"
      ],
      "correct": 1,
      "explanation": "Ini adalah algoritma fundamental pembalik digit bilangan integer desimal: Setiap putaran loop mengambil digit satuan terakhir via n % 10 dan menempelkannya ke variabel r yang dikalikan 10 (r * 10 + sisa), lalu memangkas digit satuan via n /= 10. Angka 90817 dibalik menjadi 71809."
    },
    {
      "id": "uts_27",
      "topic": "Aritmatika Bilangan Negatif (Truncation & Modulo Sign)",
      "question": "Apa yang dicetak oleh kode berikut?",
      "code": "System.out.println(-17 / 5 + \" \" + -17 % 5);",
      "options": [
        "-4 3",
        "-4 -2",
        "-3 -2",
        "-3 2",
        "3 2"
      ],
      "correct": 2,
      "explanation": "💡 Konsep Kunci:\n1. Pembagian bulat di Java selalu membuang desimal ke arah nol (Truncation towards zero).\n2. Tanda hasil modulo (%) SELALU mengikuti tanda angka di sebelah KIRINYA!\n\n📋 Perhitungan:\n• Pembagian: -17 / 5 = -3.4 -> dipotong ke arah nol menjadi -3.\n• Modulo: -17 % 5. Karena angka kirinya (-17) bertanda negatif, maka sisanya adalah -2.\n(Bukti: 5 * (-3) + (-2) = -15 - 2 = -17).\n\n🎯 Jawaban Akhir:\nOutput yang dicetak adalah '-3 -2'."
    },
    {
      "id": "uts_28",
      "topic": "Dekomposisi Satuan Waktu (Tahun, Bulan, Hari)",
      "question": "Perhatikan kode berikut. Apa nilai yang dicetak?",
      "code": "var input = 1234;\nvar years = input / 365;\nvar months = input % 365 / 30;\nvar days = input % 365 % 30;\nSystem.out.println(years + \" \" + months + \" \" + days);",
      "options": [
        "3 4 4",
        "3 5 19",
        "4 4 19",
        "3 4 139",
        "3 4 19"
      ],
      "correct": 4,
      "explanation": "Perhitungan dekomposisi waktu: 1) years = 1234 / 365 = 3 tahun (3 * 365 = 1095). 2) Sisa hari setelah tahun: 1234 % 365 = 139 hari. 3) months = 139 / 30 = 4 bulan (4 * 30 = 120). 4) days = 139 % 30 = 19 hari. Output yang dicetak adalah '3 4 19'."
    },
    {
      "id": "uts_29",
      "topic": "Break pada Nested Loop & Analisis Iterasi",
      "question": "Apa output kode berikut?",
      "code": "int c = 0;\nfor (int i = 0; i < 5; i++) {\n    for (int j = 0; j < 5; j++) {\n        if (j == i) {\n            break;\n        }\n        c++;\n    }\n}\nSystem.out.println(c);",
      "options": [
        "10",
        "25",
        "15",
        "6",
        "20"
      ],
      "correct": 0,
      "explanation": "Tracing perulangan bersarang: Ketika i=0: loop j mulai j=0, kondisi j==i (0==0) langsung terpenuhi, loop j break seketika tanpa menambah c (c += 0). Ketika i=1: j=0 (c bertambah 1), j=1 break (c += 1). Ketika i=2: j=0,1 (c bertambah 2), j=2 break (c += 2). Ketika i=3: j=0,1,2 (c bertambah 3), j=3 break (c += 3). Ketika i=4: j=0,1,2,3 (c bertambah 4), j=4 break (c += 4). Total c = 0 + 1 + 2 + 3 + 4 = 10."
    },
    {
      "id": "uts_30",
      "topic": "Urutan Pembagian Integer Sebelum Promosi Double",
      "question": "Apa output kode berikut?",
      "code": "System.out.println(5 / 2 * 2.0);",
      "options": [
        "4",
        "4.0",
        "5",
        "5.0",
        "2.0"
      ],
      "correct": 1,
      "explanation": "Operator / dan * memiliki presedensi setara dan dievaluasi dari kiri ke kanan: 1) 5 / 2 adalah pembagian antara dua integer murni, menghasilkan int 2 (bukan 2.5!). 2) Kemudian 2 dikalikan dengan literal double 2.0. Nilai 2 dipromosikan menjadi 2.0, menghasilkan double 4.0. Output yang dicetak adalah 4.0 (bukan 5.0!)."
    },
    {
      "id": "uts_31",
      "topic": "Inferensi Tipe Literal (char, String, int)",
      "question": "Perhatikan deklarasi berikut. Manakah pernyataan yang benar tentang tipe variabel hasil inferensi var?",
      "code": "var x = 'A';\nvar y = \"A\";\nvar z = 65;",
      "options": [
        "x bertipe char, y bertipe String, z bertipe short",
        "x bertipe char, y bertipe String, z bertipe int",
        "x bertipe char, y bertipe char, z bertipe byte",
        "x bertipe int, y bertipe String, z bertipe long",
        "x bertipe String, y bertipe String, z bertipe int"
      ],
      "correct": 1,
      "explanation": "Tanda petik tunggal 'A' adalah literal Character bertipe char. Tanda petik ganda \"A\" adalah literal referensi bertipe java.lang.String. Nilai angka 65 tanpa akhiran adalah literal numerik bertipe int (secara default di Java, semua bilangan bulat tanpa akhiran L adalah int). Jadi tipe hasil inferensi adalah char, String, dan int."
    },
    {
      "id": "uts_32",
      "topic": "Dangling Else & Nested If Flow",
      "question": "Apa output kode berikut?",
      "code": "int a = 5, b = 10, c = 12;\nif (a < b) {\n    if (b > c)\n        System.out.print(\"X\");\n    else if (a + b == c)\n        System.out.print(\"Y\");\n    else\n        System.out.print(\"Z\");\n} else\n    System.out.print(\"W\");\nSystem.out.print(\"!\");",
      "options": [
        "Z!",
        "W!",
        "X!",
        "Z",
        "Y!"
      ],
      "correct": 0,
      "explanation": "Evaluasi cabang: 1) if (a < b) -> 5 < 10 bernilai TRUE, sehingga masuk ke dalam blok if pertama. 2) if (b > c) -> 10 > 12 bernilai FALSE. 3) else if (a + b == c) -> 5 + 10 == 12 (15 == 12) bernilai FALSE. 4) else -> Menjalankan System.out.print('Z'). 5) Keluar dari struktur if, instruksi berikutnya mencetak '!'. Output akhir yang tergabung adalah 'Z!'."
    },
    {
      "id": "uts_33",
      "topic": "Casting Narrowing Overflow & Two's Complement",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "System.out.println((byte) 200);",
      "options": [
        "200",
        "-56",
        "-128",
        "56",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "💡 Konsep Kunci:\nTipe byte di Java hanya muat 8 bit dan bersifat signed (bisa positif dan negatif) dengan rentang -128 sampai +127.\n\n📋 Kenapa Angka 200 Menjadi -56?\n• Angka 200 melampaui batas maksimum 127.\n• Di dalam memori komputer, saat angka melewati batas atas, dia akan berputar (wrap-around) ke angka negatif terbawah.\n• Rumus cepat perputarannya: 200 - 256 = -56.\n\n🎯 Jawaban Akhir:\nNilai yang dicetak adalah -56."
    },
    {
      "id": "uts_34",
      "topic": "Pendeteksian Compile Error pada Batas Tipe Primitif",
      "question": "Perhatikan lima baris kode berikut. Berapa baris yang menyebabkan compile error?",
      "code": "byte a = 127;\nshort b = 32768;\nint c = 2_147_483_647;\nlong d = 2147483648L;\nfloat e = 2.5;",
      "options": [
        "Tidak ada",
        "3 baris",
        "4 baris",
        "1 baris",
        "2 baris"
      ],
      "correct": 4,
      "explanation": "Analisis setiap baris: 1) byte a = 127: VALID (rentang byte -128 s/d 127). 2) short b = 32768: ERROR! Rentang signed short 16-bit adalah -32768 s/d 32767. Nilai 32768 overflow melebihi kapasitas short. 3) int c = 2_147_483_647: VALID (nilai maksimum integer 32-bit). 4) long d = 2147483648L: VALID (memiliki suffix L). 5) float e = 2.5: ERROR! Literal 2.5 bertipe double (64-bit), tidak bisa disimpan ke float tanpa suffix f. Total ada 2 baris yang error (baris 2 dan 5)."
    },
    {
      "id": "uts_35",
      "topic": "Tracing Mutasi Variabel pada Switch Fall-through",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "int n = 3;\nswitch (n) {\n    case 1: n += 2;\n    case 2: n *= 3; break;\n    case 3: n -= 1;\n    default: n = n + 10;\n}\nSystem.out.println(n);",
      "options": [
        "2",
        "12",
        "3",
        "13",
        "15"
      ],
      "correct": 1,
      "explanation": "Tracing alur switch: Nilai awal n = 3. 1) Eksekusi melompat langsung ke case 3:. 2) n -= 1 dieksekusi, sehingga n berubah dari 3 menjadi 2. 3) Karena tidak ada instruksi 'break;', eksekusi jatuh ke default: (fall-through). 4) Di label default:, ekspresi n = n + 10 dieksekusi: n = 2 + 10 = 12. Switch berakhir. Nilai n yang dicetak adalah 12."
    },
    {
      "id": "uts_36",
      "topic": "Jebakan Continue Statement & Infinite Loop",
      "question": "Apa yang terjadi ketika kode berikut dijalankan?",
      "code": "int i = 0, total = 0;\nwhile (i < 10) {\n    if (i % 3 == 0) {\n        continue;\n    }\n    total += i;\n    i++;\n}\nSystem.out.println(total);",
      "options": [
        "Program gagal dikompilasi karena continue",
        "Program berhenti dengan total bernilai 45",
        "Program berhenti dengan total bernilai 27",
        "Program berulang tanpa pernah berhenti",
        "Program berhenti dengan total bernilai 0"
      ],
      "correct": 3,
      "explanation": "Perhatikan kondisi perulangan pertama saat i=0: Kondisi if (i % 3 == 0) langsung bernilai TRUE (karena 0 % 3 == 0). Pernyataan continue langsung dieksekusi, yang melompati seluruh sisa kode di badan loop dan langsung kembali memeriksa kondisi while (i < 10). Karena baris i++ terlewati, nilai i tetap 0. Pada iterasi berikutnya, i masih 0 dan kembali memicu continue. Nilai i tidak pernah berubah, menciptakan INFINITE LOOP tanpa henti."
    },
    {
      "id": "uts_37",
      "topic": "Karakteristik Eksekusi Do-While Loop Tepat Satu Kali",
      "question": "Manakah potongan kode berikut yang mencetak huruf X tepat satu kali?",
      "code": "// a. var i = 10; do { i++; System.out.print(\"X\"); } while (i > 5);\n// b. for (var i = 10; i < 5; i++) { System.out.print(\"X\"); }\n// c. var i = 10; do { i++; System.out.print(\"X\"); } while (i < 5);\n// d. var i = 10; while (i > 5) { i++; System.out.print(\"X\"); }\n// e. var i = 10; while (i < 5) { i++; System.out.print(\"X\"); }",
      "options": [
        "a. var i = 10; do { i++; System.out.print(\"X\"); } while (i > 5);",
        "b. for (var i = 10; i < 5; i++) { System.out.print(\"X\"); }",
        "c. var i = 10; do { i++; System.out.print(\"X\"); } while (i < 5);",
        "d. var i = 10; while (i > 5) { i++; System.out.print(\"X\"); }",
        "e. var i = 10; while (i < 5) { i++; System.out.print(\"X\"); }"
      ],
      "correct": 2,
      "explanation": "Analisis opsi c: Nilai i = 10. Badan do-while langsung dieksekusi terlebih dahulu sebelum pemeriksaan kondisi: i bertambah jadi 11 dan huruf 'X' dicetak (1 kali). Kemudian kondisi while (i < 5) diperiksa: 11 < 5 bernilai FALSE, sehingga perulangan langsung berhenti. Huruf 'X' dicetak tepat satu kali. Opsi a berulang tak hingga, opsi b dan e tidak pernah mencetak 'X' sama sekali."
    },
    {
      "id": "uts_38",
      "topic": "Integer Overflow Wrap-around 32-Bit",
      "question": "Berapa nilai yang dicetak oleh kode berikut? (Perhatikan tipe data operandnya.)",
      "code": "System.out.println(100_000 * 100_000);",
      "options": [
        "1410065408",
        "2147483647",
        "Compile error karena hasil melebihi rentang int",
        "10000000000",
        "-1410065408"
      ],
      "correct": 0,
      "explanation": "💡 Konsep Kunci:\n100.000 dikali 100.000 secara matematika adalah 10 Miliar (10.000.000.000).\nNamun, batas maksimum tipe data integer (int) 32-bit di Java hanyalah 2,14 Miliar (2.147.483.647).\n\n⚠️ Jebakan Ujian:\nApakah Java melempar error? TIDAK!\nJava tidak pernah menghentikan program saat terjadi overflow perkalian integer biasa. Nilainya berputar (wrap-around) melewati batas 32-bit:\n10.000.000.000 modulo 2^32 = 1.410.065.408.\n\n🎯 Jawaban Akhir:\nAngka yang dicetak adalah 1410065408."
    },
    {
      "id": "uts_39",
      "topic": "Presedensi Operator Modulo dan Perkalian",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "System.out.println(17 % 5 * 3 + 20 % 6);",
      "options": [
        "8",
        "11",
        "5",
        "6",
        "14"
      ],
      "correct": 0,
      "explanation": "Operator modulo (%) dan perkalian (*) memiliki derajat presedensi yang sama (lebih tinggi daripada penjumlahan +) dan dievaluasi dari kiri ke kanan: 1) 17 % 5 = 2. 2) 2 * 3 = 6. 3) 20 % 6 = 2 (karena 6 * 3 = 18, sisa 2). 4) Penjumlahan: 6 + 2 = 8. Output yang dicetak adalah 8."
    },
    {
      "id": "uts_40",
      "topic": "Kombinasi Logika Filter Perulangan (AND NOT)",
      "question": "Berapa nilai yang dicetak oleh kode berikut?",
      "code": "var count = 0;\nfor (var n = 1; n <= 100; n++) {\n    if (n % 3 == 0 && n % 5 != 0) {\n        count++;\n    }\n}\nSystem.out.println(count);",
      "options": [
        "20",
        "47",
        "33",
        "6",
        "27"
      ],
      "correct": 4,
      "explanation": "Perhitungan matematis kombinasi himpunan: 1) Jumlah bilangan dari 1 sampai 100 yang habis dibagi 3 adalah floor(100 / 3) = 33 bilangan. 2) Syarat kedua adalah TIDAK habis dibagi 5 (n % 5 != 0). Artinya kita harus membuang bilangan yang merupakan kelipatan bersama dari 3 dan 5, yaitu kelipatan 15. 3) Jumlah kelipatan 15 dari 1 sampai 100 adalah floor(100 / 15) = 6 bilangan (15, 30, 45, 60, 75, 90). 4) Jumlah akhir: 33 - 6 = 27 bilangan. Output yang dicetak adalah 27."
    }
  ],
  "uas": [
    {
      "id": "uas_1",
      "topic": "Array Parameter Mutation (Pass-by-Value Reference)",
      "question": "Perhatikan kode Java berikut. Berapakah nilai yang dicetak di konsol?",
      "code": "public class TestUAS {\n    static void ubah(int[] arr, int x) {\n        arr[0] = 99;\n        x = 50;\n    }\n    public static void main(String[] args) {\n        int[] data = {10, 20};\n        int val = 10;\n        ubah(data, val);\n        System.out.println(data[0] + \" dan \" + val);\n    }\n}",
      "options": [
        "99 dan 50",
        "10 dan 10",
        "99 dan 10",
        "10 dan 50"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nIngat prinsip emas Java: Java SELALU Pass-by-Value!\n• Primitif (int val): Yang disalin hanyalah fotokopi nilainya.\n• Objek/Array (int[] data): Yang disalin adalah fotokopi alamat penunjuknya ke memori Heap!\n\n🔍 Langkah Pengerjaan:\n• Di method main: variabel data menunjuk ke lemari array {10, 20} di Heap. Variabel val menyimpan angka 10 di Stack.\n• Saat memanggil ubah(data, val):\n  - Parameter arr mendapat kunci duplikat ke lemari yang sama. Perintah arr[0] = 99 langsung mengubah isi lemari asli!\n  - Parameter x mendapat salinan angka 10. Perintah x = 50 hanya mengubah dompet x di dalam method tersebut.\n• Kembali ke main: Elemen data[0] sudah berubah jadi 99, sedangkan val tetap 10.\n\n⚠️ Jebakan Ujian:\nJangan terkecoh mengira val ikut berubah jadi 50. Nilai primitif di Stack pemanggil tidak pernah tersentuh oleh method!\n\n🎯 Jawaban Akhir:\n99 dan 10."
    },
    {
      "id": "uas_2",
      "topic": "Array length vs String length()",
      "question": "Apa output dari baris kode berikut?",
      "code": "int[] angka = new int[5];\nString nama = \"CODING\";\nSystem.out.println(angka.length + nama.length());",
      "options": [
        "11",
        "Compile error karena salah penulisan length",
        "12",
        "5CODING"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\n• Array: length adalah VARIABEL PROPERTI (tanpa tanda kurung ()).\n• String: length() adalah METHOD FUNGSI (wajib memakai tanda kurung ()).\n\n🔍 Langkah Pengerjaan:\n• angka.length mengambil kapasitas array yang dipesan: 5.\n• nama.length() menghitung jumlah karakter teks \"CODING\": 6 huruf.\n• Penjumlahan: 5 + 6 = 11.\n\n🎯 Jawaban Akhir:\n11."
    },
    {
      "id": "uas_3",
      "topic": "Batas Array & ArrayIndexOutOfBoundsException",
      "question": "Apa yang terjadi ketika kode berikut dijalankan?",
      "code": "int[] nilai = {80, 90, 100};\nfor (int i = 0; i <= nilai.length; i++) {\n    System.out.print(nilai[i] + \" \");\n}",
      "options": [
        "Mencetak: 80 90 100",
        "Mencetak: 80 90 100 0",
        "Mencetak 80 90 100 lalu melempar ArrayIndexOutOfBoundsException",
        "Compile error pada klausa for"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nIndeks array di Java selalu dari 0 sampai (panjang - 1).\nArray berisi 3 elemen memiliki indeks: 0, 1, dan 2.\n\n🔍 Langkah Pengerjaan:\n• i = 0: cetak 80\n• i = 1: cetak 90\n• i = 2: cetak 100\n• i = 3: Karena syarat memakai <= (3 <= 3 BENAR), komputer memanggil nilai[3]. Kamar nomor 3 tidak ada!\nKomputer langsung melempar java.lang.ArrayIndexOutOfBoundsException saat runtime.\n\n⚠️ Jebakan Ujian:\nPerhatikan tanda <= (kurang dari sama dengan). Untuk array, seharusnya selalu memakai tanda < (kurang dari).\n\n🎯 Jawaban Akhir:\nMencetak 80 90 100 lalu melempar ArrayIndexOutOfBoundsException."
    },
    {
      "id": "uas_4",
      "topic": "Matriks 2D (Diagonal Utama)",
      "question": "Perhatikan matriks 2D berikut. Berapakah nilai variabel sum yang dicetak?",
      "code": "int[][] m = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nint sum = 0;\nfor (int i = 0; i < m.length; i++) {\n    sum += m[i][i];\n}\nSystem.out.println(sum);",
      "options": [
        "15",
        "45",
        "25",
        "12"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nIndeks m[i][i] (baris dan kolom sama) adalah rumus baku elemen diagonal utama pada matriks persegi!\n\n🔍 Langkah Pengerjaan:\n• i = 0: m[0][0] = 1\n• i = 1: m[1][1] = 5\n• i = 2: m[2][2] = 9\n• sum = 1 + 5 + 9 = 15.\n\n🎯 Jawaban Akhir:\n15."
    },
    {
      "id": "uas_5",
      "topic": "Array Tak Beraturan (Jagged Array)",
      "question": "Apa output dari program alokasi array 2D berikut?",
      "code": "int[][] arr = new int[3][];\narr[0] = new int[2];\narr[1] = new int[5];\narr[2] = new int[1];\nSystem.out.println(arr.length + \"-\" + arr[1].length);",
      "options": [
        "3-5",
        "3-2",
        "3-3",
        "NullPointerException"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nJava mendukung Jagged Array di mana setiap baris boleh memiliki ukuran kolom yang berbeda-beda.\n• arr.length menghitung jumlah baris = 3.\n• arr[1].length menghitung panjang kolom khusus pada baris ke-1 = 5.\n\n🎯 Jawaban Akhir:\n3-5."
    },
    {
      "id": "uas_6",
      "topic": "Reference Alias vs Array Cloning",
      "question": "Apa output kode berikut?",
      "code": "int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 99;\nSystem.out.println(a[1]);",
      "options": [
        "2",
        "99",
        "1",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBaris b = a tidak membuat array baru, melainkan hanya menyalin pointer referensi ke array yang sama di Heap.\n\n🔍 Langkah Pengerjaan:\nSaat b[1] diubah menjadi 99, elemen array asli di Heap berubah. Menengok dari a[1] akan melihat nilai 99!\n\n🎯 Jawaban Akhir:\n99."
    },
    {
      "id": "uas_7",
      "topic": "Matriks Transpose / Pertukaran Indeks",
      "question": "Berapa nilai yang dicetak oleh kode penelusuran matriks berikut?",
      "code": "int[][] matriks = {\n    {10, 20},\n    {30, 40}\n};\nSystem.out.println(matriks[1][0] - matriks[0][1]);",
      "options": [
        "10",
        "-10",
        "0",
        "20"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nIndeks matriks ditulis [baris][kolom]:\n• matriks[1][0] = baris ke-1 kolom ke-0 = 30.\n• matriks[0][1] = baris ke-0 kolom ke-1 = 20.\n• 30 - 20 = 10.\n\n🎯 Jawaban Akhir:\n10."
    },
    {
      "id": "uas_8",
      "topic": "Method Overloading & Widening Resolution",
      "question": "Method manakah yang akan dipanggil oleh baris cetak('B')?",
      "code": "public class OverloadTest {\n    static void cetak(byte x) { System.out.print(\"Byte \"); }\n    static void cetak(int x)  { System.out.print(\"Int \"); }\n    static void cetak(double x){ System.out.print(\"Double \"); }\n\n    public static void main(String[] args) {\n        cetak('B');\n    }\n}",
      "options": [
        "Byte",
        "Int",
        "Double",
        "Compile error karena ambigu"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nLiteral karakter 'B' bertipe char (16-bit).\nPromosi tipe data di Java mencari wadah yang lebih besar dan terdekat yang aman tanpa kehilangan data:\nchar (16-bit) -> dipromosikan ke int (32-bit).\n\n🎯 Jawaban Akhir:\nInt."
    },
    {
      "id": "uas_9",
      "topic": "Tracing Fungsi Rekursif (Pangkat / Power)",
      "question": "Berapa nilai yang dikembalikan oleh pemanggilan hitung(2, 4)?",
      "code": "static int hitung(int a, int b) {\n    if (b == 0) return 1;\n    return a * hitung(a, b - 1);\n}",
      "options": [
        "8",
        "16",
        "32",
        "1"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nFungsi rekursif menghitung 2 pangkat 4:\n• hitung(2, 4) = 2 * hitung(2, 3)\n• hitung(2, 3) = 2 * hitung(2, 2)\n• hitung(2, 2) = 2 * hitung(2, 1)\n• hitung(2, 1) = 2 * hitung(2, 0)\n• hitung(2, 0) = 1 (Base case).\nHasil akumulasi: 2 * 2 * 2 * 2 = 16.\n\n🎯 Jawaban Akhir:\n16."
    },
    {
      "id": "uas_10",
      "topic": "Recursion Base Case Hilang (StackOverflowError)",
      "question": "Apa yang terjadi saat method rekursif berikut dijalankan dengan foo(3)?",
      "code": "static int foo(int n) {\n    return n + foo(n - 1);\n}",
      "options": [
        "Mencetak angka 6",
        "Melempar java.lang.StackOverflowError",
        "Compile error",
        "Mencetak 0"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nFungsi rekursif tanpa kondisi henti (base case) akan memanggil dirinya sendiri tanpa akhir hingga memori Call Stack penuh dan melempar java.lang.StackOverflowError.\n\n🎯 Jawaban Akhir:\nMelempar java.lang.StackOverflowError."
    },
    {
      "id": "uas_11",
      "topic": "Urutan Print Rekursi (Pre vs Post Recursive Call)",
      "question": "Apa output kode rekursif berikut saat dipanggil tampil(3)?",
      "code": "static void tampil(int n) {\n    if (n == 0) return;\n    tampil(n - 1);\n    System.out.print(n + \" \");\n}",
      "options": [
        "3 2 1 ",
        "1 2 3 ",
        "0 1 2 3 ",
        "3 2 1 0 "
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nPerintah print berada SETELAH pemanggilan rekursif.\nSaat tumpukan Call Stack dibuka kembali (unwind LIFO), angka dicetak dari yang paling dalam: 1, lalu 2, lalu 3.\n\n🎯 Jawaban Akhir:\n1 2 3 ."
    },
    {
      "id": "uas_12",
      "topic": "Shadowing Parameter & Keyword this",
      "question": "Berapa nilai sisi yang dicetak oleh program OOP sederhana berikut?",
      "code": "class Persegi {\n    int sisi;\n    Persegi(int sisi) {\n        sisi = sisi;\n    }\n}\npublic class MainPersegi {\n    public static void main(String[] args) {\n        Persegi p = new Persegi(5);\n        System.out.println(p.sisi);\n    }\n}",
      "options": [
        "5",
        "25",
        "0",
        "Compile error"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nBaris sisi = sisi; hanya menugaskan parameter lokal ke dirinya sendiri (shadowing). Variabel instance objek (this.sisi) tidak pernah diisi sehingga tetap bernilai default integer yaitu 0.\n\n🎯 Jawaban Akhir:\n0."
    },
    {
      "id": "uas_13",
      "topic": "Aturan Varargs (Variable Arguments)",
      "question": "Manakah deklarasi method dengan varargs (int...) yang VALID di Java?",
      "code": "// Deklarasi varargs di Java",
      "options": [
        "void hitung(int... a, double... b) {}",
        "void hitung(int... a, int b) {}",
        "void hitung(String label, int... nilai) {}",
        "void hitung(...int a) {}"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nAturan mutlak varargs di Java:\n1. Hanya boleh ada MAKSIMAL 1 varargs dalam method.\n2. Varargs WAJIB berada di POSISI PALING AKHIR.\n\n🎯 Jawaban Akhir:\nvoid hitung(String label, int... nilai) {}."
    },
    {
      "id": "uas_14",
      "topic": "Return di Dalam Loop & Alur Eksekusi",
      "question": "Berapa nilai yang dikembalikan oleh pemanggilan cek([2, 4, 7, 8])?",
      "code": "static int cek(int[] arr) {\n    for (int x : arr) {\n        if (x % 2 != 0) {\n            return x;\n        }\n    }\n    return -1;\n}",
      "options": [
        "-1",
        "7",
        "2",
        "8"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSaat x = 7, kondisi 7 % 2 != 0 bernilai BENAR. Perintah return 7 langsung mengakhiri seluruh method dan mengembalikan angka 7.\n\n🎯 Jawaban Akhir:\n7."
    },
    {
      "id": "uas_15",
      "topic": "String Pool: == vs .equals()",
      "question": "Apa output dari program pembanding String berikut?",
      "code": "String s1 = \"JAVA\";\nString s2 = \"JAVA\";\nString s3 = new String(\"JAVA\");\nSystem.out.println((s1 == s2) + \" \" + (s1 == s3) + \" \" + s1.equals(s3));",
      "options": [
        "true true true",
        "true false true",
        "false false true",
        "true false false"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• (s1 == s2) -> true (keduanya menunjuk objek yang sama di String Pool).\n• (s1 == s3) -> false (new String membuat objek baru di luar Pool).\n• s1.equals(s3) -> true (isi teksnya sama-sama \"JAVA\").\n\n🎯 Jawaban Akhir:\ntrue false true."
    },
    {
      "id": "uas_16",
      "topic": "String Immutability",
      "question": "Apa yang dicetak oleh kode berikut?",
      "code": "String s = \"belajar\";\ns.toUpperCase();\nSystem.out.println(s);",
      "options": [
        "BELAJAR",
        "belajar",
        "Belajar",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nString di Java bersifat IMMUTABLE (kekal). Method toUpperCase() menghasilkan String baru, tetapi karena tidak ditampung kembali ke s (s = s.toUpperCase()), nilai s tetap \"belajar\".\n\n🎯 Jawaban Akhir:\nbelajar."
    },
    {
      "id": "uas_17",
      "topic": "substring(begin, end) Exclusive Index",
      "question": "Apa output dari pemotongan substring berikut?",
      "code": "String str = \"INFORMATIKA\";\nSystem.out.println(str.substring(2, 7));",
      "options": [
        "FORMA",
        "FORMAT",
        "INFOR",
        "ORMAT"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nsubstring(2, 7) mengambil karakter dari indeks 2 sampai sebelum 7 (indeks 2, 3, 4, 5, 6):\nF-O-R-M-A.\n\n🎯 Jawaban Akhir:\nFORMA."
    },
    {
      "id": "uas_18",
      "topic": "Karakter char & Selisih Kode ASCII",
      "question": "Berapa nilai integer yang dicetak oleh operasi karakter berikut?",
      "code": "char x = 'F';\nchar y = 'A';\nSystem.out.println(x - y);",
      "options": [
        "5",
        "6",
        "FA",
        "Compile error"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nDi balik layar, char adalah kode ASCII: 'F' bernilai 70, 'A' bernilai 65.\n70 - 65 = 5.\n\n🎯 Jawaban Akhir:\n5."
    },
    {
      "id": "uas_19",
      "topic": "indexOf() Not Found",
      "question": "Apa output dari pemanggilan indexOf berikut?",
      "code": "String kata = \"Algoritma\";\nSystem.out.println(kata.indexOf(\"z\"));",
      "options": [
        "null",
        "0",
        "-1",
        "IndexOutOfBoundsException"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\nJika karakter atau teks tidak ditemukan di dalam string, indexOf selalu mengembalikan angka -1.\n\n🎯 Jawaban Akhir:\n-1."
    },
    {
      "id": "uas_20",
      "topic": "Algoritma Binary Search",
      "question": "Pada array terurut {3, 9, 15, 20, 28, 35, 42}, berapa kali mid diperiksa untuk mencari angka 35 menggunakan Binary Search?",
      "code": "// Binary Search target: 35",
      "options": [
        "1 kali",
        "2 kali",
        "3 kali",
        "6 kali"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\n• Langkah 1: mid = (0 + 6) / 2 = 3 (nilai 20). Karena 35 > 20, geser low = 4.\n• Langkah 2: mid = (4 + 6) / 2 = 5 (nilai 35). Ketemu!\nHanya butuh tepat 2 kali perbandingan.\n\n🎯 Jawaban Akhir:\n2 kali."
    },
    {
      "id": "uas_21",
      "topic": "Bubble Sort Pass 1",
      "question": "Bagaimanakah susunan array {5, 1, 4, 2, 8} setelah Pass 1 Bubble Sort?",
      "code": "// Array awal: {5, 1, 4, 2, 8}",
      "options": [
        "{1, 4, 2, 5, 8}",
        "{1, 2, 4, 5, 8}",
        "{5, 1, 2, 4, 8}",
        "{1, 5, 4, 2, 8}"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPada putaran 1 Bubble Sort:\n• Tukar (5, 1) -> {1, 5, 4, 2, 8}\n• Tukar (5, 4) -> {1, 4, 5, 2, 8}\n• Tukar (5, 2) -> {1, 4, 2, 5, 8}\n• (5, 8) tidak tukar.\nHasil Pass 1: {1, 4, 2, 5, 8}.\n\n🎯 Jawaban Akhir:\n{1, 4, 2, 5, 8}."
    },
    {
      "id": "uas_22",
      "topic": "Selection Sort Mechanism",
      "question": "Manakah pernyataan yang paling tepat mengenai cara kerja Selection Sort?",
      "code": "// Selection Sort",
      "options": [
        "Selalu menukar elemen bersebelahan secara berulang",
        "Mencari elemen terkecil di bagian belum terurut, lalu menukarnya ke posisi paling depan yang tersedia",
        "Memecah array menjadi dua bagian (Divide & Conquer)",
        "Hanya bisa dipakai jika data sudah hampir terurut"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nSelection Sort mencari elemen terkecil (minimum) di sisa array, lalu menukarnya langsung ke posisi terdepan. Jumlah operasi tukar (swap) sangat minim.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_23",
      "topic": "Linear Search Best Case",
      "question": "Kapan Linear Search mencapai kondisi Terbaik (Best Case)?",
      "code": "// Linear Search",
      "options": [
        "Ketika elemen berada di indeks paling akhir",
        "Ketika elemen berada tepat di indeks ke-0 (posisi pertama)",
        "Ketika seluruh elemen array sama",
        "Ketika array sudah terurut"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nBest case Linear Search adalah O(1), yaitu saat elemen yang dicari langsung ditemukan pada tebakan pertama di indeks ke-0.\n\n🎯 Jawaban Akhir:\nKetika elemen berada tepat di indeks ke-0."
    },
    {
      "id": "uas_24",
      "topic": "Stable Sort Definition",
      "question": "Apa arti istilah Stable Sort pada algoritma pengurutan?",
      "code": "// Sorting Stability",
      "options": [
        "Algoritma tidak pernah mengalami eror memori",
        "Algoritma mempertahankan urutan relatif dari elemen yang bernilai sama",
        "Kecepatan eksekusi selalu konstan",
        "Tidak butuh memori tambahan"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nStable Sort menjamin bahwa dua elemen dengan nilai kembar akan tetap mempertahankan urutan relatif aslinya setelah diurutkan.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_25",
      "topic": "Variabel static",
      "question": "Berapa nilai yang dicetak oleh program pelacak objek berikut?",
      "code": "class Mobil {\n    static int total = 0;\n    Mobil() { total++; }\n}\npublic class Demo {\n    public static void main(String[] args) {\n        new Mobil(); new Mobil(); new Mobil();\n        System.out.println(Mobil.total);\n    }\n}",
      "options": [
        "1",
        "3",
        "0",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nKeyword static mengikat variabel ke level Class. Hanya ada 1 kotak variabel total yang dibagi bersama oleh seluruh objek. Tiga kali instansiasi membuat total bernilai 3.\n\n🎯 Jawaban Akhir:\n3."
    },
    {
      "id": "uas_26",
      "topic": "Akses Method static ke Instance",
      "question": "Mengapa baris kode pada method static berikut menyebabkan COMPILE ERROR?",
      "code": "public class Mahasiswa {\n    String nama = \"Budi\";\n    public static void sapa() {\n        System.out.println(\"Halo \" + nama);\n    }\n}",
      "options": [
        "String tidak boleh digabung dengan 'Halo'",
        "Method static tidak dapat mengakses variabel non-static tanpa objek",
        "Nama method harus diawali huruf besar",
        "Keyword static hanya boleh di main"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nMethod static hidup di level Class sejak awal sebelum objek dibuat, sehingga tidak boleh memanggil variabel instance non-static secara langsung tanpa instansiasi objek.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_27",
      "topic": "Nilai Default Field Instance",
      "question": "Nilai default apakah yang tersimpan pada field berikut saat new Buku() dipanggil?",
      "code": "class Buku {\n    String judul;\n    int halaman;\n    boolean dipinjam;\n}",
      "options": [
        "judul = \"\", halaman = 0, dipinjam = true",
        "judul = null, halaman = 0, dipinjam = false",
        "judul = null, halaman = null, dipinjam = null",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nNilai default bawaan field di Java:\n• Objek referensi (String) = null\n• Angka integer = 0\n• Boolean = false.\n\n🎯 Jawaban Akhir:\njudul = null, halaman = 0, dipinjam = false."
    },
    {
      "id": "uas_28",
      "topic": "NullPointerException",
      "question": "Apa yang terjadi saat baris kedua kode berikut dijalankan?",
      "code": "String[] daftar = new String[3];\nSystem.out.println(daftar[0].toUpperCase());",
      "options": [
        "Mencetak string kosong",
        "Mencetak null",
        "Melempar java.lang.NullPointerException saat runtime",
        "Compile error"
      ],
      "correct": 2,
      "explanation": "📌 Konsep Kilat:\ndaftar[0] bernilai null. Memanggil method apapun pada referensi null akan langsung memicu java.lang.NullPointerException saat runtime!\n\n🎯 Jawaban Akhir:\nMelempar java.lang.NullPointerException."
    },
    {
      "id": "uas_29",
      "topic": "Enkapsulasi & Validasi Data",
      "question": "Apa tujuan utama menyetel atribut class menjadi private dan menyediakan setter/getter?",
      "code": "class AkunBank {\n    private double saldo;\n    public void setor(double jumlah) {\n        if (jumlah > 0) saldo += jumlah;\n    }\n}",
      "options": [
        "Agar program dua kali lebih cepat",
        "Melindungi integritas data (Enkapsulasi) dari manipulasi langsung yang tidak sah",
        "Syarat wajib kompilasi",
        "Menghemat memori RAM"
      ],
      "correct": 1,
      "explanation": "📌 Konsep Kilat:\nEnkapsulasi menyembunyikan data internal dengan modifier private agar mutasi data wajib melewati gerbang validasi (setter) yang sah.\n\n🎯 Jawaban Akhir:\nOpsi B."
    },
    {
      "id": "uas_30",
      "topic": "Constructor Chaining this()",
      "question": "Aturan manakah yang WAJIB dipatuhi saat memanggil konstruktor lain menggunakan this()?",
      "code": "class Pegawai {\n    String nama;\n    int gaji;\n    Pegawai(String nama) {\n        this(nama, 5000000);\n    }\n    Pegawai(String nama, int gaji) {\n        this.nama = nama; this.gaji = gaji;\n    }\n}",
      "options": [
        "Panggilan this() wajib berada di BARIS PERTAMA badan konstruktor",
        "Panggilan this() harus di baris paling akhir",
        "Hanya boleh di method static",
        "Tidak boleh ada parameter"
      ],
      "correct": 0,
      "explanation": "📌 Konsep Kilat:\nPanggilan antar-konstruktor menggunakan this(...) di Java WAJIB menjadi perintah pertama (first statement) di dalam konstruktor.\n\n🎯 Jawaban Akhir:\nPanggilan this() wajib berada di BARIS PERTAMA badan konstruktor."
    }
  ]
};
export const MODULE_NAMES = {
  "kuis2": "🎯 SIMULASI & PREDIKSI KUIS 2 (Method, Rekursi, Array 2D & OOP)",
  "kuis1": "🎯 Kuis 1 (25 Soal Asli)",
  "uts": "🏆 UTS Kampus (40 Soal Asli)",
  "uas": "🎓 Simulasi UAS (30 Soal)",
  "modul1": "1. Variabel & Tipe Data",
  "modul2": "2. Operator & Logika",
  "modul3": "3. Struktur Seleksi",
  "modul4": "4. Struktur Perulangan",
  "modul5": "5. Array & Memori",
  "modul6": "6. Method & Call Stack",
  "modul7": "7. Paradigma OOP"
};
