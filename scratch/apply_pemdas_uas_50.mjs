// Script: add UAS predictions to pemdas.js
import fs from 'fs';

const path = 'data/matkul/pemdas.js';
let src = fs.readFileSync(path, 'utf8');

// 50 UAS prediction questions
const uasQuestions = [
  {
    id: 'uas_1',
    topic: 'OOP: Constructor Overloading & Output',
    question: 'Apa output kode berikut?',
    code: `class Mobil {
  String warna;
  Mobil() { System.out.println("konstruktor tanpa parameter"); }
  Mobil(String w) { this.warna = w; System.out.println("konstruktor mobil " + w); }
  Mobil(int kec) { System.out.println("konstruktor mobil berjalan dengan kecepatan " + kec); }
}
// main:
Mobil m1 = new Mobil();
Mobil m2 = new Mobil("HIJAU");
Mobil m3 = new Mobil(100);`,
    options: [
      'konstruktor tanpa parameter\nkonstruktor mobil HIJAU\nkonstruktor mobil berjalan dengan kecepatan 100',
      'konstruktor mobil HIJAU\nkonstruktor mobil berjalan dengan kecepatan 100\nkonstruktor tanpa parameter',
      'Compile error: constructor not found',
      'konstruktor tanpa parameter\nkonstruktor mobil berjalan dengan kecepatan 100\nkonstruktor mobil HIJAU',
      'null\nHIJAU\n100',
    ],
    correct: 0,
    explanation: '📌 Constructor overloading: Java memilih konstruktor berdasarkan tipe argumen.\n• new Mobil() → konstruktor tanpa parameter\n• new Mobil("HIJAU") → konstruktor 1 String → mencetak "konstruktor mobil HIJAU"\n• new Mobil(100) → konstruktor 1 int → mencetak "konstruktor mobil berjalan dengan kecepatan 100"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_2',
    topic: 'OOP: Variable Shadowing & this keyword',
    question: 'Apa output kode berikut?',
    code: `class Mobil {
  String warna;
  Mobil(String warna) {
    warna = warna; // tanpa this!
    System.out.println("konstruktor mobil " + warna);
  }
  void berhenti() { System.out.println("mobil " + warna + " berhenti"); }
}
// main:
Mobil m2 = new Mobil("HIJAU");
m2.berhenti();`,
    options: [
      'konstruktor mobil HIJAU\nmobil null berhenti',
      'konstruktor mobil HIJAU\nmobil HIJAU berhenti',
      'konstruktor mobil null\nmobil null berhenti',
      'Compile error',
      'konstruktor mobil null\nmobil HIJAU berhenti',
    ],
    correct: 0,
    explanation: '📌 Variable Shadowing:\n• warna = warna; tanpa this → parameter menimpa dirinya sendiri, field instance warna TIDAK diisi → tetap null.\n• Saat konstruktor dipanggil, parameter warna masih "HIJAU" → println mencetak "konstruktor mobil HIJAU".\n• Saat berhenti() dipanggil, this.warna == null → "mobil null berhenti".\n\n🎯 Gunakan this.warna = warna; agar benar.\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_3',
    topic: 'OOP: Instance vs Static Variable (non-static)',
    question: 'Apa output kode berikut?',
    code: `class Lingkaran {
  private int jari2;
  private int total = 0;
  Lingkaran(int r) { jari2 = r; total++; }
  void cetak() { System.out.print(jari2 + " "); System.out.print(total + " "); }
}
// main:
Lingkaran c1 = new Lingkaran(5);
Lingkaran c2 = new Lingkaran(10);
c1.cetak();
c2.cetak();`,
    options: [
      '5 1 10 1',
      '5 2 10 2',
      '10 2 10 2',
      '5 1 10 2',
      '5 0 10 0',
    ],
    correct: 0,
    explanation: '📌 Instance variable: total dideklarasikan tanpa static.\n• c1 punya total sendiri: c1.total = 0 + 1 = 1\n• c2 punya total sendiri: c2.total = 0 + 1 = 1\n• c1.cetak() → "5 1 "\n• c2.cetak() → "10 1 "\n\n🎯 Jawaban: 5 1 10 1 (Opsi A).',
  },
  {
    id: 'uas_4',
    topic: 'OOP: Static Variable (shared counter)',
    question: 'Apa output kode berikut?',
    code: `class Lingkaran {
  private int jari2;
  private static int total = 0;
  Lingkaran(int r) { jari2 = r; total++; }
  void cetak() { System.out.print(jari2 + " "); System.out.print(total + " "); }
}
// main:
Lingkaran c1 = new Lingkaran(5);
Lingkaran c2 = new Lingkaran(10);
c1.cetak();
c2.cetak();`,
    options: [
      '5 2 10 2',
      '5 1 10 1',
      '5 1 10 2',
      '10 2 10 2',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Static variable dibagi antar semua objek:\n• c1 dibuat → total naik dari 0 ke 1\n• c2 dibuat → total naik dari 1 ke 2\n• c1.cetak() → jari2=5, total=2 → "5 2 "\n• c2.cetak() → jari2=10, total=2 → "10 2 "\n\n🎯 Jawaban: 5 2 10 2 (Opsi A).',
  },
  {
    id: 'uas_5',
    topic: 'OOP: Static Field & Static Jari (all static)',
    question: 'Apa output kode berikut?',
    code: `class Lingkaran {
  private static int jari2;
  private static int total = 0;
  Lingkaran(int r) { jari2 = r; total++; }
  void cetak() { System.out.print(jari2 + " "); System.out.print(total + " "); }
}
// main:
Lingkaran c1 = new Lingkaran(5);
Lingkaran c2 = new Lingkaran(10);
c1.cetak();
c2.cetak();`,
    options: [
      '10 2 10 2',
      '5 1 10 1',
      '5 2 10 2',
      '5 1 10 2',
      '10 1 10 2',
    ],
    correct: 0,
    explanation: '📌 Jika jari2 juga static:\n• c1 dibuat(5): jari2=5, total=1\n• c2 dibuat(10): jari2=10 (menimpa 5!), total=2\n• c1.cetak() → jari2=10 (shared!), total=2 → "10 2 "\n• c2.cetak() → jari2=10, total=2 → "10 2 "\n\n🎯 Jawaban: 10 2 10 2 (Opsi A).',
  },
  {
    id: 'uas_6',
    topic: 'Constructor: Sintaks Instansiasi yang Benar',
    question: 'Mana deklarasi yang benar untuk membuat objek dari kelas Kotak?',
    code: `// Kelas Kotak tidak memiliki konstruktor eksplisit
class Kotak {
  double sisi;
}`,
    options: [
      'Kotak obj = new Kotak();',
      'Kotak obj = new Kotak;',
      'new Kotak obj = Kotak();',
      'Kotak obj;',
      'Kotak obj = Kotak.new();',
    ],
    correct: 0,
    explanation: '📌 Sintaks instansiasi:\nTipeKelas namaVar = new TipeKelas();\n• "Kotak obj" → mendeklarasikan variabel referensi bertipe Kotak\n• "new Kotak()" → mengalokasikan memori dan memanggil default constructor\nJika tidak ada konstruktor eksplisit, compiler otomatis membuat default constructor kosong.\n\n🎯 Jawaban: Kotak obj = new Kotak(); (Opsi A).',
  },
  {
    id: 'uas_7',
    topic: 'Constructor: Instansiasi dengan Parameter',
    question: 'Mana pemanggilan konstruktor yang benar untuk PersegiPanjang(double panjang, double lebar)?',
    code: `class PersegiPanjang {
  double p, l;
  PersegiPanjang(double panjang, double lebar) {
    this.p = panjang; this.l = lebar;
  }
}`,
    options: [
      'PersegiPanjang pp = new PersegiPanjang(10.5, 6);',
      'PersegiPanjang pp = new PersegiPanjang();',
      'PersegiPanjang pp = PersegiPanjang(10.5, 6);',
      'PersegiPanjang pp = new PersegiPanjang(10.5);',
      'PersegiPanjang(10.5, 6) pp = new PersegiPanjang();',
    ],
    correct: 0,
    explanation: '📌 Konstruktor PersegiPanjang(double, double) butuh 2 argumen double:\n• new PersegiPanjang(10.5, 6) → valid: 10.5 (double) dan 6 (int widened ke double)\n• Opsi B: 0 argumen → compile error (no default constructor)\n• Opsi C: tanpa new → tidak valid\n• Opsi D: 1 argumen → compile error\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_8',
    topic: 'Constructor Overloading: Signature yang Tidak Valid',
    question: 'Pasangan overloading konstruktor mana yang TIDAK VALID (menyebabkan compile error)?',
    code: `class Demo {
  // Pilih pasangan yang salah:
}`,
    options: [
      'public Demo(int a) {} dan public Demo(int b) {}',
      'public Demo() {} dan public Demo(int a, int b) {}',
      'public Demo(double a) {} dan public Demo(int b) {}',
      'public Demo() {} dan public Demo(int a) {}',
      'public Demo(double a) {} dan public Demo(float b) {}',
    ],
    correct: 0,
    explanation: '📌 Overloading sah jika signature berbeda berdasarkan:\n1. Jumlah parameter\n2. Tipe data parameter\n3. Urutan tipe data parameter\n\n• Demo(int a) dan Demo(int b): nama parameter TIDAK mempengaruhi signature; keduanya sama-sama Demo(int) → COMPILE ERROR (duplicate method).\n• Opsi B, C, D, E: berbeda tipe atau jumlah → valid.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_9',
    topic: 'Enkapsulasi: Access Modifier & Private',
    question: 'Mana pernyataan yang BENAR tentang enkapsulasi?',
    code: `class Student {
  public int id;
  protected String name;
  private double gpa;
}`,
    options: [
      'Atribut id dan name harus diubah menjadi private untuk enkapsulasi penuh',
      'Enkapsulasi mewajibkan semua method menjadi private',
      'Field gpa sudah benar; id dan name tidak perlu diubah',
      'Access modifier public pada id adalah praktek enkapsulasi yang baik',
      'Enkapsulasi tidak berlaku untuk tipe data primitif',
    ],
    correct: 0,
    explanation: '📌 Enkapsulasi = data hiding:\n• Semua atribut (field) sebaiknya private agar tidak dapat diakses langsung dari luar kelas.\n• Akses dikontrol melalui method public getter dan setter.\n• id (public) dan name (protected) melanggar prinsip enkapsulasi.\n• Method justru harus public (getter/setter) agar dapat diakses.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_10',
    topic: 'Enkapsulasi: Getter & Setter yang Salah',
    question: 'Pernyataan mana yang SALAH tentang getter dan setter?',
    code: `class Produk {
  private String nama;
  private int harga;
  // getter & setter ...
}`,
    options: [
      'Method set biasanya visibility modifier-nya private',
      'Method set dapat memvalidasi data sebelum mengisi atribut',
      'Method get biasanya mengembalikan nilai atribut (return value)',
      'Method get biasanya menggunakan visibility public',
      'Method set biasanya tidak memiliki nilai balik (void)',
    ],
    correct: 0,
    explanation: '📌 Konvensi getter/setter:\n• setter HARUS public agar dapat dipanggil dari luar kelas → pernyataan "set biasanya private" adalah SALAH.\n• setter memang dapat memvalidasi data (benar).\n• getter mengembalikan nilai (benar).\n• getter public (benar).\n• setter void (benar).\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_11',
    topic: 'Static: Keyword untuk Shared Variable',
    question: 'Keyword apa yang digunakan agar variabel memberikan nilai yang sama saat diakses oleh semua objek dari kelas tersebut?',
    code: `class Counter {
  /*keyword*/ int hitungan = 0;
  void tambah() { hitungan++; }
}`,
    options: [
      'static',
      'final',
      'private',
      'public',
      'void',
    ],
    correct: 0,
    explanation: '📌 Static variable:\n• Melekat pada kelas, bukan pada instance objek.\n• Semua objek berbagi satu salinan yang sama.\n• Contoh: Counter.hitungan atau c1.hitungan mengakses data yang sama.\n• final: nilai konstan (read-only), bukan shared.\n\n🎯 Jawaban: static (Opsi A).',
  },
  {
    id: 'uas_12',
    topic: 'Static: Keyword untuk Read-Only / Konstanta',
    question: 'Keyword apa yang membuat variabel hanya dapat dibaca (read-only) oleh semua objek?',
    code: `class Lingkaran {
  /*keyword*/ double PI = 3.14;
}`,
    options: [
      'final',
      'static',
      'private',
      'const',
      'readonly',
    ],
    correct: 0,
    explanation: '📌 final:\n• Nilai variabel final tidak bisa diubah setelah diinisialisasi.\n• const tidak ada di Java (itu keyword reserved tapi tidak digunakan).\n• static membuat variabel dibagi bersama, tapi nilainya bisa diubah.\n• Kombinasi static final umum untuk konstanta kelas: static final double PI = 3.14;\n\n🎯 Jawaban: final (Opsi A).',
  },
  {
    id: 'uas_13',
    topic: 'Static: Method Static vs Non-Static',
    question: 'Apa output kode berikut?',
    code: `class MathUtil {
  static int kuadrat(int x) { return x * x; }
  int kubik(int x) { return x * x * x; }
}
// main:
System.out.println(MathUtil.kuadrat(4));
MathUtil m = new MathUtil();
System.out.println(m.kubik(3));`,
    options: [
      '16\n27',
      '16\n9',
      'Compile error: cannot call static method on class',
      '4\n27',
      'Compile error: kubik is not static',
    ],
    correct: 0,
    explanation: '📌 Static method:\n• Dipanggil via NamaKelas.method() TANPA perlu objek.\n• MathUtil.kuadrat(4) = 4*4 = 16\n• Non-static method: perlu objek → m.kubik(3) = 3*3*3 = 27\n\n🎯 Jawaban: 16\\n27 (Opsi A).',
  },
  {
    id: 'uas_14',
    topic: 'Static: Akses Non-Static dari Static Context',
    question: 'Kode berikut menyebabkan error. Apa jenis error-nya?',
    code: `class Demo {
  int nilai = 10;
  static void tampilkan() {
    System.out.println(nilai); // masalah?
  }
}`,
    options: [
      'Compile error: cannot make a static reference to the non-static field nilai',
      'Runtime error: NullPointerException',
      'Output: 10',
      'Compile error: method tampilkan must be non-static',
      'Compile error: nilai belum diinisialisasi',
    ],
    correct: 0,
    explanation: '📌 Static context:\n• Method static tampilkan() dipanggil sebelum ada objek.\n• nilai adalah instance variable (non-static) → terkait dengan objek tertentu.\n• Mengakses nilai dari static method tanpa objek = COMPILE ERROR.\n• Solusi: buat objek dulu (Demo d = new Demo();) atau jadikan nilai static.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_15',
    topic: 'Rekursi: Tracing Faktorial',
    question: 'Berapa nilai yang dicetak?',
    code: `static int faktorial(int n) {
  if (n == 0) return 1;
  return n * faktorial(n - 1);
}
// main:
System.out.println(faktorial(5));`,
    options: [
      '120',
      '24',
      '60',
      '5',
      'Stack overflow error',
    ],
    correct: 0,
    explanation: '📌 Tracing faktorial(5):\n• faktorial(5) = 5 × faktorial(4)\n• faktorial(4) = 4 × faktorial(3)\n• faktorial(3) = 3 × faktorial(2)\n• faktorial(2) = 2 × faktorial(1)\n• faktorial(1) = 1 × faktorial(0)\n• faktorial(0) = 1 (base case)\nMengembalikan: 1×1×2×3×4×5 = 120\n\n🎯 Jawaban: 120 (Opsi A).',
  },
  {
    id: 'uas_16',
    topic: 'Rekursi: Tracing Fibonacci',
    question: 'Berapa nilai yang dicetak?',
    code: `static int fib(int n) {
  if (n == 0) return 0;
  if (n == 1) return 1;
  return fib(n - 1) + fib(n - 2);
}
// main:
System.out.println(fib(6));`,
    options: [
      '8',
      '13',
      '5',
      '21',
      '6',
    ],
    correct: 0,
    explanation: '📌 Deret Fibonacci: 0,1,1,2,3,5,8,13,...\n• fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5, fib(6)=8\n• Tracing: fib(6) = fib(5)+fib(4) = 5+3 = 8\n\n🎯 Jawaban: 8 (Opsi A).',
  },
  {
    id: 'uas_17',
    topic: 'Rekursi: Identifikasi Metode Rekursif',
    question: 'Mana dari pilihan berikut yang paling tepat mendeskripsikan kode ini?',
    code: `static int hitung(int n) {
  if (n <= 0) return 0;
  return n + hitung(n - 1);
}`,
    options: [
      'recursive method yang menghitung jumlah 1+2+...+n',
      'iterative method dengan for loop',
      'static method yang error karena tidak ada base case',
      'method yang selalu return 0',
      'method overloading',
    ],
    correct: 0,
    explanation: '📌 Ciri rekursi:\n• Method hitung memanggil dirinya sendiri (hitung(n-1)) → recursive method.\n• Base case: n <= 0 → return 0 (mencegah infinite recursion).\n• Efek: hitung(3) = 3 + hitung(2) = 3 + 2 + hitung(1) = 3+2+1+hitung(0) = 6.\n• Menghitung jumlah 1+2+...+n.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_18',
    topic: 'Rekursi: Stack Overflow',
    question: 'Apa yang terjadi saat kode ini dieksekusi?',
    code: `static int tanpaBaseCase(int n) {
  return n + tanpaBaseCase(n - 1);
}
// main:
System.out.println(tanpaBaseCase(5));`,
    options: [
      'StackOverflowError saat runtime',
      'Output: 15',
      'Compile error: missing return statement',
      'Output: 5',
      'Output: 0',
    ],
    correct: 0,
    explanation: '📌 Rekursi tanpa base case:\n• tanpaBaseCase(5) → tanpaBaseCase(4) → ... → tanpaBaseCase(-∞)\n• Tidak ada kondisi penghenti → terus memanggil diri sendiri.\n• Stack frame terus menumpuk hingga memori stack habis.\n• Runtime error: java.lang.StackOverflowError\n\n🎯 Jawaban: StackOverflowError (Opsi A).',
  },
  {
    id: 'uas_19',
    topic: 'Method: Pass-by-Value Primitif',
    question: 'Apa output kode berikut?',
    code: `static void tambah(int x) {
  x = x + 10;
}
// main:
int a = 5;
tambah(a);
System.out.println(a);`,
    options: [
      '5',
      '15',
      '10',
      'Compile error',
      '0',
    ],
    correct: 0,
    explanation: '📌 Pass-by-value untuk tipe primitif:\n• a = 5 dipass ke tambah(int x) → x adalah SALINAN dari a.\n• x = x + 10 → x menjadi 15, tapi SALINAN, bukan a asli.\n• Nilai a di pemanggil tetap 5.\n\n🎯 Jawaban: 5 (Opsi A).',
  },
  {
    id: 'uas_20',
    topic: 'Method: Pass-by-Reference Array',
    question: 'Apa output kode berikut?',
    code: `static void ubah(int[] arr) {
  arr[0] = 99;
}
// main:
int[] data = {1, 2, 3};
ubah(data);
System.out.println(data[0]);`,
    options: [
      '99',
      '1',
      'Compile error',
      '0',
      '3',
    ],
    correct: 0,
    explanation: '📌 Array adalah referensi:\n• data adalah variabel referensi yang menunjuk ke array {1,2,3} di heap.\n• ubah(data) → arr dan data menunjuk ke array YANG SAMA di heap.\n• arr[0] = 99 → mengubah elemen pertama array yang sama.\n• data[0] setelah pemanggilan = 99.\n\n🎯 Jawaban: 99 (Opsi A).',
  },
  {
    id: 'uas_21',
    topic: 'Method: Method Overloading',
    question: 'Apa output kode berikut?',
    code: `static void cetak(int x) { System.out.println("int: " + x); }
static void cetak(double x) { System.out.println("double: " + x); }
static void cetak(String x) { System.out.println("String: " + x); }
// main:
cetak(5);
cetak(3.14);
cetak("halo");`,
    options: [
      'int: 5\ndouble: 3.14\nString: halo',
      'String: 5\nString: 3.14\nString: halo',
      'Compile error: duplicate method',
      'int: 5\nint: 3\nString: halo',
      'double: 5.0\ndouble: 3.14\nString: halo',
    ],
    correct: 0,
    explanation: '📌 Method Overloading:\n• Java memilih versi method berdasarkan tipe argumen saat kompilasi.\n• cetak(5) → cetak(int x) → "int: 5"\n• cetak(3.14) → cetak(double x) → "double: 3.14"\n• cetak("halo") → cetak(String x) → "String: halo"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_22',
    topic: 'OOP: Access Modifier Default',
    question: 'Atribut dengan access modifier default (tanpa keyword) dapat diakses oleh...',
    code: `class Produk {
  int harga; // default access modifier
}`,
    options: [
      'kelas lain yang berada dalam package yang sama',
      'hanya kelas Produk sendiri',
      'semua kelas di manapun',
      'kelas Produk dan semua subclass-nya',
      'tidak bisa diakses sama sekali',
    ],
    correct: 0,
    explanation: '📌 Access Modifier Default (package-private):\n• private: hanya kelas sendiri\n• default: kelas sendiri + kelas dalam package yang sama\n• protected: kelas sendiri + package + subclass\n• public: semua kelas\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_23',
    topic: 'OOP: NullPointerException',
    question: 'Apa yang terjadi saat kode berikut dieksekusi?',
    code: `class Mahasiswa {
  String nama;
  void sapa() { System.out.println("Halo, " + nama); }
}
// main:
Mahasiswa m = null;
m.sapa();`,
    options: [
      'NullPointerException saat runtime',
      'Output: Halo, null',
      'Compile error: m belum diinisialisasi',
      'Output: Halo,',
      'StackOverflowError',
    ],
    correct: 0,
    explanation: '📌 NullPointerException:\n• Mahasiswa m = null → m tidak menunjuk ke objek manapun.\n• m.sapa() → mencoba memanggil method pada referensi null.\n• Runtime error: java.lang.NullPointerException\n• Harus m = new Mahasiswa(); dulu sebelum memanggil method.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_24',
    topic: 'OOP: Constructor Default & Eksplisit',
    question: 'Apa yang terjadi pada kode berikut?',
    code: `class Kucing {
  String nama;
  Kucing(String n) { this.nama = n; }
}
// main:
Kucing k = new Kucing();`,
    options: [
      'Compile error: constructor Kucing() tidak ditemukan',
      'Output: null',
      'Runtime error: NullPointerException',
      'Berhasil membuat objek dengan nama = null',
      'Compile error: nama tidak diinisialisasi',
    ],
    correct: 0,
    explanation: '📌 Default Constructor:\n• Jika programmer menulis setidaknya SATU konstruktor eksplisit, compiler TIDAK membuat default constructor.\n• Kucing(String n) sudah ditulis → Kucing() tidak ada.\n• new Kucing() → COMPILE ERROR: no suitable constructor found.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_25',
    topic: 'OOP: this() Constructor Chaining',
    question: 'Apa output kode berikut?',
    code: `class Box {
  int w, h;
  Box() { this(1, 1); System.out.println("default box"); }
  Box(int w, int h) { this.w = w; this.h = h; System.out.println("box " + w + "x" + h); }
}
// main:
Box b = new Box();`,
    options: [
      'box 1x1\ndefault box',
      'default box\nbox 1x1',
      'box 1x1',
      'default box',
      'Compile error: recursive constructor call',
    ],
    correct: 0,
    explanation: '📌 Constructor Chaining dengan this(...):\n• new Box() → masuk Box()\n• this(1,1) HARUS jadi baris pertama → memanggil Box(int,int) dulu\n• Box(int,int) mencetak "box 1x1"\n• Kembali ke Box() → mencetak "default box"\n\n🎯 Jawaban: box 1x1 → default box (Opsi A).',
  },
  {
    id: 'uas_26',
    topic: 'Static: main Method',
    question: 'Mengapa method main di Java harus dideklarasikan sebagai static?',
    code: `public class Program {
  public static void main(String[] args) {
    // titik masuk program
  }
}`,
    options: [
      'Karena main dipanggil oleh JVM sebelum ada objek yang dibuat',
      'Karena main harus dapat mengembalikan nilai',
      'Karena main hanya bisa diakses dalam package yang sama',
      'Karena static mencegah override method main',
      'Karena main tidak memiliki parameter',
    ],
    correct: 0,
    explanation: '📌 Alasan main static:\n• JVM memulai eksekusi program dengan memanggil main() SEBELUM ada objek yang dibuat.\n• Tanpa instance, hanya method static yang bisa dipanggil langsung via kelas.\n• Jika main tidak static, JVM harus buat objek dulu → tapi siapa yang membuatnya?\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_27',
    topic: 'Enkapsulasi: Private Constructor',
    question: 'Apa efek dari constructor yang dideklarasikan private?',
    code: `class Singleton {
  private static Singleton instance = null;
  private Singleton() { }
  public static Singleton getInstance() {
    if (instance == null) instance = new Singleton();
    return instance;
  }
}`,
    options: [
      'Mencegah instansiasi objek dari kelas lain (hanya bisa dibuat dari dalam kelas)',
      'Membuat kelas tidak dapat diwariskan',
      'Menyebabkan compile error karena constructor tidak boleh private',
      'Membuat constructor dapat diakses dari semua kelas',
      'Membuat objek hanya bisa dibuat satu kali dari mana saja',
    ],
    correct: 0,
    explanation: '📌 Private Constructor:\n• Mencegah kode luar kelas menginstansiasi objek dengan new Singleton().\n• Ini pola Singleton: hanya satu objek yang dapat dibuat, dikontrol lewat static method.\n• Tidak ada larangan teknis constructor private.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_28',
    topic: 'OOP: instanceof Operator',
    question: 'Apa output kode berikut?',
    code: `class Hewan { }
class Kucing extends Hewan { }
// main:
Kucing k = new Kucing();
System.out.println(k instanceof Kucing);
System.out.println(k instanceof Hewan);`,
    options: [
      'true\ntrue',
      'true\nfalse',
      'false\ntrue',
      'false\nfalse',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 instanceof:\n• k instanceof Kucing → k adalah objek Kucing → true\n• k instanceof Hewan → Kucing extends Hewan, jadi Kucing IS-A Hewan → true\n• instanceof memeriksa rantai pewarisan (inheritance hierarchy).\n\n🎯 Jawaban: true\\ntrue (Opsi A).',
  },
  {
    id: 'uas_29',
    topic: 'Rekursi: Jumlah Panggilan',
    question: 'Berapa kali method pangkat dipanggil (termasuk pemanggilan pertama)?',
    code: `static int pangkat(int base, int exp) {
  if (exp == 0) return 1;
  return base * pangkat(base, exp - 1);
}
// main:
System.out.println(pangkat(2, 4));`,
    options: [
      '5',
      '4',
      '16',
      '2',
      '8',
    ],
    correct: 0,
    explanation: '📌 Tracing pangkat(2,4):\n1. pangkat(2,4) → 2 × pangkat(2,3)\n2. pangkat(2,3) → 2 × pangkat(2,2)\n3. pangkat(2,2) → 2 × pangkat(2,1)\n4. pangkat(2,1) → 2 × pangkat(2,0)\n5. pangkat(2,0) → return 1 (base case)\n\nTotal pemanggilan: 5 kali (exp+1 = 4+1 = 5)\nHasil: 2×2×2×2×1 = 16\n\n🎯 Jawaban: 5 (Opsi A).',
  },
  {
    id: 'uas_30',
    topic: 'Method: Return Value & Expression',
    question: 'Apa output kode berikut?',
    code: `static int max(int a, int b) {
  return (a > b) ? a : b;
}
// main:
int hasil = max(3, 7) + max(10, 4);
System.out.println(hasil);`,
    options: [
      '17',
      '14',
      '21',
      '10',
      '7',
    ],
    correct: 0,
    explanation: '📌 Method sebagai ekspresi:\n• max(3, 7) → 3 > 7 false → return 7\n• max(10, 4) → 10 > 4 true → return 10\n• hasil = 7 + 10 = 17\n\n🎯 Jawaban: 17 (Opsi A).',
  },
  {
    id: 'uas_31',
    topic: 'OOP: Perbedaan Prosedural vs OOP',
    question: 'Mana pernyataan yang PALING TEPAT membedakan paradigma prosedural dan OOP?',
    code: `// Prosedural:
void tambahSaldo(double[] rekening, double jumlah) { rekening[0] += jumlah; }
// OOP:
class Rekening { private double saldo; void tambah(double jml) { saldo += jml; } }`,
    options: [
      'OOP menyatukan data dan perilaku dalam satu unit (objek), prosedural memisahkannya',
      'OOP lebih cepat dieksekusi daripada prosedural',
      'Prosedural tidak dapat menggunakan array, OOP bisa',
      'OOP tidak memiliki fungsi, hanya method',
      'Prosedural lebih modern daripada OOP',
    ],
    correct: 0,
    explanation: '📌 Prosedural vs OOP:\n• Prosedural: data (variabel) dan proses (fungsi) terpisah. Fungsi menerima data sebagai parameter.\n• OOP: data (atribut) dan perilaku (method) digabung dalam objek. Fokus pada "apa saja objeknya?"\n• Contoh: rekening.tambah(100) vs tambahSaldo(rekening, 100)\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_32',
    topic: 'Constructor: Initializer Block',
    question: 'Apa output kode berikut?',
    code: `class Demo {
  int x;
  { x = 5; System.out.println("initializer: " + x); }
  Demo() { System.out.println("constructor: " + x); }
}
// main:
Demo d = new Demo();`,
    options: [
      'initializer: 5\nconstructor: 5',
      'constructor: 5\ninitializer: 5',
      'constructor: 0\ninitializer: 5',
      'initializer: 0\nconstructor: 5',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Initializer Block:\n• Blok { } tanpa nama di dalam kelas = instance initializer.\n• Dijalankan SEBELUM konstruktor setiap kali objek dibuat.\n• Urutan: initializer block → constructor\n• x = 5 di initializer → println "initializer: 5"\n• Lalu constructor → println "constructor: 5"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_33',
    topic: 'Static: Akses Static dari Instance',
    question: 'Apa output kode berikut?',
    code: `class Hitung {
  static int total = 0;
  Hitung() { total++; }
}
// main:
Hitung h1 = new Hitung();
Hitung h2 = new Hitung();
Hitung h3 = new Hitung();
System.out.println(Hitung.total);`,
    options: [
      '3',
      '1',
      '0',
      '2',
      'Compile error: cannot access static via instance',
    ],
    correct: 0,
    explanation: '📌 Static counter:\n• total adalah static → dibagi semua objek.\n• h1 dibuat → total++ → total = 1\n• h2 dibuat → total++ → total = 2\n• h3 dibuat → total++ → total = 3\n• Hitung.total → 3\n\n🎯 Jawaban: 3 (Opsi A).',
  },
  {
    id: 'uas_34',
    topic: 'Method: Multiple Return Statements',
    question: 'Apa output kode berikut?',
    code: `static String grade(int nilai) {
  if (nilai >= 90) return "A";
  if (nilai >= 80) return "B";
  if (nilai >= 70) return "C";
  return "D";
}
// main:
System.out.println(grade(85));
System.out.println(grade(65));`,
    options: [
      'B\nD',
      'B\nC',
      'A\nD',
      'C\nD',
      'Compile error: multiple return statements',
    ],
    correct: 0,
    explanation: '📌 Multiple return:\n• Java mengizinkan lebih dari satu return dalam satu method (legal).\n• grade(85): 85 >= 90? No. 85 >= 80? Yes → return "B"\n• grade(65): 65 >= 90? No. 65 >= 80? No. 65 >= 70? No → return "D"\n\n🎯 Jawaban: B\\nD (Opsi A).',
  },
  {
    id: 'uas_35',
    topic: 'Rekursi vs Iterasi: Perbandingan',
    question: 'Mana pernyataan yang BENAR tentang perbedaan rekursi dan iterasi?',
    code: `// Rekursi:
static int sumRec(int n) { return n<=0 ? 0 : n + sumRec(n-1); }
// Iterasi:
static int sumIter(int n) { int s=0; for(int i=1;i<=n;i++) s+=i; return s; }`,
    options: [
      'Rekursi menggunakan lebih banyak memori (stack frame) dibanding iterasi',
      'Rekursi selalu lebih cepat dari iterasi',
      'Iterasi tidak dapat menggantikan rekursi',
      'Rekursi tidak membutuhkan base case',
      'Iterasi menggunakan call stack yang lebih banyak',
    ],
    correct: 0,
    explanation: '📌 Rekursi vs Iterasi:\n• Rekursi: tiap pemanggilan membuat stack frame baru → lebih boros memori.\n• Iterasi: menggunakan loop dengan variabel tunggal → hemat memori.\n• Rekursi digunakan saat logika lebih jelas atau masalah secara alami rekursif.\n• Tanpa base case → StackOverflowError.\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_36',
    topic: 'OOP: Tracing Objek & Atribut',
    question: 'Apa output kode berikut?',
    code: `class Mahasiswa {
  String nama;
  int nilai;
  Mahasiswa(String n, int v) { nama = n; nilai = v; }
  void tampil() { System.out.println(nama + ": " + nilai); }
}
// main:
Mahasiswa m1 = new Mahasiswa("Budi", 80);
Mahasiswa m2 = new Mahasiswa("Sari", 90);
m1.nilai = m2.nilai;
m1.tampil();`,
    options: [
      'Budi: 90',
      'Budi: 80',
      'Sari: 90',
      'Budi: 0',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Tracing atribut:\n• m1 = Mahasiswa("Budi", 80) → m1.nama="Budi", m1.nilai=80\n• m2 = Mahasiswa("Sari", 90) → m2.nilai=90\n• m1.nilai = m2.nilai → m1.nilai = 90 (nilai m2 disalin ke m1)\n• m1.tampil() → "Budi: 90"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_37',
    topic: 'Method: Void vs Return',
    question: 'Mana pernyataan yang BENAR tentang kode berikut?',
    code: `static void prosedur(int x) { x *= 2; return; }
static int fungsi(int x) { return x * 2; }
// main:
int a = 5;
prosedur(a);
System.out.println(a);
System.out.println(fungsi(a));`,
    options: [
      '5\n10',
      '10\n10',
      '5\n5',
      '10\n5',
      'Compile error: return; not allowed in void method',
    ],
    correct: 0,
    explanation: '📌 Void vs Return:\n• prosedur(a): x adalah salinan, x*=2 tidak mempengaruhi a. a tetap 5.\n• fungsi(a): mengembalikan nilai 5*2=10, tidak mengubah a.\n• return; dalam void method adalah LEGAL (keluar awal dari method).\n• Output: a=5, fungsi(5)=10 → "5\\n10"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_38',
    topic: 'OOP: UML Class Diagram',
    question: 'Mana deklarasi kelas Java yang sesuai dengan notasi UML: Mahasiswa | -npm: String | -ipk: double | +getNpm(): String |?',
    code: `// Pilih implementasi yang sesuai:`,
    options: [
      'class Mahasiswa { private String npm; private double ipk; public String getNpm() { return npm; } }',
      'class Mahasiswa { public String npm; public double ipk; private String getNpm() { return npm; } }',
      'class Mahasiswa { String npm; double ipk; String getNpm() { return npm; } }',
      'class Mahasiswa { private String npm; public double ipk; private String getNpm() { return npm; } }',
      'class mahasiswa { private String npm; private double ipk; public String getNpm() { return npm; } }',
    ],
    correct: 0,
    explanation: '📌 Notasi UML:\n• "-" = private: npm dan ipk harus private.\n• "+" = public: getNpm() harus public.\n• Nama kelas dimulai kapital: Mahasiswa (bukan mahasiswa).\n• Opsi A memenuhi semua syarat.\n• Opsi E: "mahasiswa" lowercase → tidak konvensional (tapi sebenarnya compile; namun nama kelas harus sama dengan nama file).\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_39',
    topic: 'Static: Pemanggilan Method Static vs Non-Static',
    question: 'Mana pemanggilan yang BENAR untuk method static dan non-static?',
    code: `class Kalkulator {
  static int tambah(int a, int b) { return a + b; }
  int kali(int a, int b) { return a * b; }
}`,
    options: [
      'Kalkulator.tambah(3,4) dan new Kalkulator().kali(3,4)',
      'new Kalkulator().tambah(3,4) dan Kalkulator.kali(3,4)',
      'Kalkulator.tambah(3,4) dan Kalkulator.kali(3,4)',
      'new Kalkulator().tambah(3,4) dan new Kalkulator().kali(3,4)',
      'tambah(3,4) dan kali(3,4)',
    ],
    correct: 0,
    explanation: '📌 Aturan pemanggilan:\n• Method static → NamaKelas.method() (tidak perlu objek)\n• Method non-static → objek.method() (butuh instance)\n• Kalkulator.tambah(3,4): static → benar\n• new Kalkulator().kali(3,4): non-static → butuh objek → benar\n• Opsi B: kali dipanggil static → compile error\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_40',
    topic: 'OOP: Enkapsulasi & Setter Validation',
    question: 'Apa output kode berikut?',
    code: `class Produk {
  private int stok;
  void setStok(int s) { if (s >= 0) stok = s; }
  int getStok() { return stok; }
}
// main:
Produk p = new Produk();
p.setStok(-5);
System.out.println(p.getStok());
p.setStok(100);
System.out.println(p.getStok());`,
    options: [
      '0\n100',
      '-5\n100',
      '0\n0',
      'Compile error: stok is private',
      '-5\n-5',
    ],
    correct: 0,
    explanation: '📌 Setter dengan validasi:\n• stok awal = 0 (default int)\n• setStok(-5): -5 >= 0? false → stok TIDAK diubah → tetap 0\n• getStok() → 0\n• setStok(100): 100 >= 0? true → stok = 100\n• getStok() → 100\n\n🎯 Jawaban: 0\\n100 (Opsi A).',
  },
  {
    id: 'uas_41',
    topic: 'Rekursi: Tracing Step-by-Step',
    question: 'Apa output kode berikut?',
    code: `static void cetak(int n) {
  if (n == 0) return;
  System.out.print(n + " ");
  cetak(n - 1);
}
// main:
cetak(4);`,
    options: [
      '4 3 2 1',
      '1 2 3 4',
      '4 3 2 1 0',
      '0 1 2 3 4',
      'Stack overflow error',
    ],
    correct: 0,
    explanation: '📌 Tracing cetak(4):\n1. cetak(4): print "4 ", lalu cetak(3)\n2. cetak(3): print "3 ", lalu cetak(2)\n3. cetak(2): print "2 ", lalu cetak(1)\n4. cetak(1): print "1 ", lalu cetak(0)\n5. cetak(0): n==0 → return (tidak print)\n\nOutput: "4 3 2 1"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_42',
    topic: 'OOP: Two Objects & Independence',
    question: 'Apa output kode berikut?',
    code: `class Counter {
  int count = 0;
  void increment() { count++; }
}
// main:
Counter a = new Counter();
Counter b = new Counter();
a.increment(); a.increment();
b.increment();
System.out.println(a.count + " " + b.count);`,
    options: [
      '2 1',
      '3 3',
      '2 2',
      '1 1',
      '3 1',
    ],
    correct: 0,
    explanation: '📌 Independence Objek:\n• a dan b adalah dua objek terpisah, masing-masing punya count sendiri.\n• a.increment() 2x → a.count = 2\n• b.increment() 1x → b.count = 1\n• Output: "2 1"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_43',
    topic: 'Method: Stack Frame & Local Variable',
    question: 'Apa output kode berikut?',
    code: `static int hitung(int n) {
  int hasil = n * 2;
  if (n > 1) hasil += hitung(n - 1);
  return hasil;
}
// main:
System.out.println(hitung(3));`,
    options: [
      '12',
      '6',
      '10',
      '18',
      '8',
    ],
    correct: 0,
    explanation: '📌 Tracing dengan local variable:\n• hitung(1): hasil = 1*2 = 2, 1>1? No → return 2\n• hitung(2): hasil = 2*2 = 4, 2>1? Yes → hasil += hitung(1) = 4+2 = 6, return 6\n• hitung(3): hasil = 3*2 = 6, 3>1? Yes → hasil += hitung(2) = 6+6 = 12, return 12\n\n🎯 Jawaban: 12 (Opsi A).',
  },
  {
    id: 'uas_44',
    topic: 'OOP: Konstruktor & this() chaining output',
    question: 'Apa output kode berikut?',
    code: `class Motor {
  Motor() { this("Honda"); System.out.println("Motor default"); }
  Motor(String merk) { System.out.println("Motor " + merk); }
}
// main:
new Motor();`,
    options: [
      'Motor Honda\nMotor default',
      'Motor default\nMotor Honda',
      'Motor Honda',
      'Motor default',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Constructor Chaining:\n• new Motor() → masuk Motor()\n• this("Honda") pada baris pertama → delegasi ke Motor(String) DULU\n• Motor(String): cetak "Motor Honda"\n• Balik ke Motor() → cetak "Motor default"\n\nUrutan: "Motor Honda" → "Motor default"\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_45',
    topic: 'Enkapsulasi: Protected Access',
    question: 'Mana pernyataan yang BENAR tentang access modifier protected?',
    code: `// package A:
class Hewan { protected int nyawa = 3; }
// package A:
class Kucing extends Hewan { void tampil() { System.out.println(nyawa); } }
// package B:
class TestB { void uji(Hewan h) { System.out.println(h.nyawa); } }`,
    options: [
      'Kucing bisa akses nyawa (subclass), TestB tidak bisa akses nyawa (package berbeda & bukan subclass)',
      'Semua kelas bisa akses nyawa karena protected lebih terbuka dari default',
      'Hanya Hewan yang bisa akses nyawa',
      'TestB bisa akses nyawa melalui instance Hewan dari package lain',
      'Protected sama dengan public, semua bisa akses',
    ],
    correct: 0,
    explanation: '📌 Protected Access:\n• Dapat diakses oleh: kelas yang sama, kelas dalam package yang sama, dan subclass (meskipun beda package).\n• Kucing extends Hewan → dapat akses protected nyawa ✓\n• TestB di package B, bukan subclass → TIDAK bisa akses h.nyawa dari luar ✗\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_46',
    topic: 'OOP: Array of Objects',
    question: 'Apa output kode berikut?',
    code: `class Nilai {
  int angka;
  Nilai(int a) { angka = a; }
}
// main:
Nilai[] arr = new Nilai[3];
arr[0] = new Nilai(10);
arr[1] = new Nilai(20);
arr[2] = new Nilai(30);
int total = 0;
for (Nilai n : arr) total += n.angka;
System.out.println(total);`,
    options: [
      '60',
      '30',
      'NullPointerException',
      '0',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Array of Objects:\n• new Nilai[3] → array berisi 3 referensi null.\n• arr[0..2] diisi objek Nilai.\n• for-each loop menjumlahkan angka: 10 + 20 + 30 = 60.\n\n🎯 Jawaban: 60 (Opsi A).',
  },
  {
    id: 'uas_47',
    topic: 'Static: Static Method Restriction',
    question: 'Kode berikut bermasalah. Baris mana yang menyebabkan compile error?',
    code: `class Demo {
  int a = 10;             // baris 2
  static int b = 20;     // baris 3
  static void uji() {
    System.out.println(b);     // baris 5
    System.out.println(a);     // baris 6 - ?
    Demo d = new Demo();
    System.out.println(d.a);   // baris 8
  }
}`,
    options: [
      'Baris 6: cannot make a static reference to non-static field a',
      'Baris 5: b bukan static',
      'Baris 8: d.a tidak bisa diakses',
      'Baris 2: a harus static',
      'Tidak ada error',
    ],
    correct: 0,
    explanation: '📌 Static restriction:\n• Baris 5: b static → dapat diakses langsung di static method ✓\n• Baris 6: a non-static (instance variable) → TIDAK bisa diakses langsung dalam static context → COMPILE ERROR\n• Baris 8: melalui objek d (instance) → akses d.a valid ✓\n\n🎯 Jawaban: Baris 6 (Opsi A).',
  },
  {
    id: 'uas_48',
    topic: 'Rekursi: Fibonacci Output Chain',
    question: 'Apa output kode berikut?',
    code: `static int fib(int n) {
  if (n <= 1) return n;
  return fib(n-1) + fib(n-2);
}
// main:
for (int i = 0; i < 5; i++)
  System.out.print(fib(i) + " ");`,
    options: [
      '0 1 1 2 3',
      '1 1 2 3 5',
      '0 1 2 3 5',
      '1 2 3 5 8',
      '0 0 1 1 2',
    ],
    correct: 0,
    explanation: '📌 Deret Fibonacci dimulai dari fib(0):\n• fib(0) = 0\n• fib(1) = 1\n• fib(2) = fib(1)+fib(0) = 1+0 = 1\n• fib(3) = fib(2)+fib(1) = 1+1 = 2\n• fib(4) = fib(3)+fib(2) = 2+1 = 3\n\nOutput: "0 1 1 2 3 "\n\n🎯 Jawaban: Opsi A.',
  },
  {
    id: 'uas_49',
    topic: 'OOP: Object Equality (== vs equals)',
    question: 'Apa output kode berikut?',
    code: `class Poin {
  int x, y;
  Poin(int x, int y) { this.x = x; this.y = y; }
}
// main:
Poin p1 = new Poin(1, 2);
Poin p2 = new Poin(1, 2);
Poin p3 = p1;
System.out.println(p1 == p2);
System.out.println(p1 == p3);`,
    options: [
      'false\ntrue',
      'true\ntrue',
      'false\nfalse',
      'true\nfalse',
      'Compile error',
    ],
    correct: 0,
    explanation: '📌 Operator == pada objek membandingkan REFERENSI (alamat memori), bukan isi:\n• p1 = new Poin(1,2) → objek baru di alamat A\n• p2 = new Poin(1,2) → objek baru di alamat B (berbeda!)\n• p3 = p1 → p3 menunjuk ke alamat A yang SAMA dengan p1\n• p1 == p2 → A == B → false\n• p1 == p3 → A == A → true\n\n🎯 Jawaban: false\\ntrue (Opsi A).',
  },
  {
    id: 'uas_50',
    topic: 'Rekursi & OOP Kombinasi: Tracing Final',
    question: 'Apa output kode berikut?',
    code: `class Hitung {
  static int pangkat(int b, int e) {
    if (e == 0) return 1;
    return b * pangkat(b, e - 1);
  }
  int kuadrat(int x) { return pangkat(x, 2); }
}
// main:
Hitung h = new Hitung();
System.out.println(h.kuadrat(3));
System.out.println(Hitung.pangkat(2, 5));`,
    options: [
      '9\n32',
      '6\n32',
      '9\n10',
      '6\n10',
      'Compile error: cannot call static from instance',
    ],
    correct: 0,
    explanation: '📌 Kombinasi rekursi & OOP:\n• h.kuadrat(3) → pangkat(3, 2)\n  • pangkat(3,2) = 3 × pangkat(3,1) = 3 × 3 × pangkat(3,0) = 3 × 3 × 1 = 9\n• Hitung.pangkat(2, 5) → 2×2×2×2×2×1 = 32\n• Memanggil h.kuadrat (non-static dari instance) → valid\n• Hitung.pangkat (static dari kelas) → valid\n\n🎯 Jawaban: 9\\n32 (Opsi A).',
  },
];

// Inject as "uas" key into pemdas.js
const uasEntry = `\n  "uas": ${JSON.stringify(uasQuestions, null, 4)},\n`;

// Insert after the opening brace of BANK_SOAL
src = src.replace('export const BANK_SOAL = {', 'export const BANK_SOAL = {' + uasEntry);

fs.writeFileSync(path, src, 'utf8');
console.log('Done! Added', uasQuestions.length, 'UAS prediction questions to pemdas.js');
