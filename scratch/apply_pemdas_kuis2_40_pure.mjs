import fs from "fs";

export const pemdas40Questions = [
  {
    id: "k2_1",
    topic: "Operator: Pre-increment vs Post-increment",
    question: "Apa output kode berikut?",
    code: "int x = 5;\nint y = ++x + x++ + ++x;\nSystem.out.println(x + \" \" + y);",
    options: ["8 20", "8 19", "7 20", "8 21", "7 19"],
    correct: 0,
    explanation: "📌 Tracing Langkah Demi Langkah:\n1. ++x: nilai x dinaikkan menjadi 6, suku bernilai 6.\n2. x++: suku menggunakan nilai saat ini (6), lalu x dinaikkan menjadi 7.\n3. ++x: nilai x dinaikkan menjadi 8, suku bernilai 8.\n4. y = 6 + 6 + 8 = 20.\n5. Nilai akhir x = 8.\n\n🎯 Jawaban: 8 20 (Opsi A)."
  },
  {
    id: "k2_2",
    topic: "Operator Logika: Short-Circuit Evaluation (|| dan &&)",
    question: "Apa output kode berikut?",
    code: "int a = 10, b = 20;\nif (a > 5 || ++b > 20) {\n    a += 2;\n}\nif (a < 10 && ++b > 20) {\n    a += 3;\n}\nSystem.out.println(a + \" \" + b);",
    options: ["12 20", "12 21", "12 22", "14 21", "10 20"],
    correct: 0,
    explanation: "📌 Konsep Short-Circuit:\n1. Pada if pertama: kondisi kiri (a > 5 yaitu 10 > 5) bernilai true. Karena operator || (OR), kondisi kanan (++b > 20) TIDAK PERNAH dievaluasi! Nilai b tetap 20, dan a menjadi 10 + 2 = 12.\n2. Pada if kedua: kondisi kiri (a < 10 yaitu 12 < 10) bernilai false. Karena operator && (AND), kondisi kanan (++b > 20) juga TIDAK dievaluasi.\nNilai akhir: a = 12, b = 20.\n\n🎯 Jawaban: 12 20 (Opsi A)."
  },
  {
    id: "k2_3",
    topic: "Operator Aritmatika: Modulo Bilangan Negatif",
    question: "Berapa nilai yang dicetak oleh kode berikut?",
    code: "int a = -14 % 4;\nint b = 14 % -4;\nSystem.out.println(a + \" \" + b);",
    options: ["-2 2", "2 -2", "-2 -2", "2 2", "0 0"],
    correct: 0,
    explanation: "📌 Aturan Modulo di Java:\nTanda hasil operasi modulo (%) di Java selalu mengikuti tanda dari bilangan yang dibagi (operan kiri / dividend), bukan pembagi (operan kanan).\n• -14 % 4 = -2 (karena -14 negatif)\n• 14 % -4 = 2 (karena 14 positif)\n\n🎯 Jawaban: -2 2 (Opsi A)."
  },
  {
    id: "k2_4",
    topic: "Tipe Data: Integer Division & Widening Conversion",
    question: "Apa output kode berikut?",
    code: "double hasil = 5 / 2 * 2.0;\nSystem.out.println(hasil);",
    options: ["4.0", "5.0", "4", "5", "2.5"],
    correct: 0,
    explanation: "📌 Tracing Evaluasi Operator:\n1. 5 / 2: kedua operan adalah integer, sehingga dilakukan pembagian bulat (integer division) yang membuang pecahan → menghasilkan 2 (bukan 2.5).\n2. 2 * 2.0: integer 2 dikalikan dengan double 2.0 menghasilkan double 4.0.\n\n🎯 Jawaban: 4.0 (Opsi A)."
  },
  {
    id: "k2_5",
    topic: "Tipe Data: Compound Assignment & Overflow Byte",
    question: "Apa output kode berikut?",
    code: "byte b = 120;\nb += 10;\nSystem.out.println(b);",
    options: ["-126", "130", "Compile error: possible loss of precision", "-128", "127"],
    correct: 0,
    explanation: "📌 Konsep Compound Assignment:\nEkspresi b += 10 secara otomatis menyisipkan casting implisit: b = (byte)(b + 10). Karena rentang byte adalah -128 s.d. 127, nilai 130 mengalami integer overflow: 130 - 256 = -126.\n\n🎯 Jawaban: -126 (Opsi A)."
  },
  {
    id: "k2_6",
    topic: "Seleksi: Switch Fall-Through (Titik Dua)",
    question: "Berapa nilai total yang dicetak oleh kode berikut?",
    code: "int angka = 2;\nint total = 0;\nswitch (angka) {\n    case 1: total += 10;\n    case 2: total += 20;\n    case 3: total += 30;\n        break;\n    case 4: total += 40;\n    default: total += 50;\n}\nSystem.out.println(total);",
    options: ["50", "20", "140", "30", "100"],
    correct: 0,
    explanation: "📌 Tracing Switch Fall-Through:\n1. Eksekusi melompat ke case 2: total = 0 + 20 = 20.\n2. Karena tidak ada break di case 2, eksekusi merembes (fall-through) ke case 3: total = 20 + 30 = 50.\n3. Pada case 3 terdapat break, sehingga eksekusi keluar dari switch.\n\n🎯 Jawaban: 50 (Opsi A)."
  },
  {
    id: "k2_7",
    topic: "Seleksi: Switch Expression Modern (Arrow Syntax)",
    question: "Apa output kode berikut?",
    code: "int nilai = 85;\nString predikat = switch (nilai / 10) {\n    case 10, 9, 8 -> \"A\";\n    case 7 -> \"B\";\n    case 6 -> \"C\";\n    default -> \"D\";\n};\nSystem.out.println(predikat);",
    options: ["A", "B", "C", "D", "Compile Error"],
    correct: 0,
    explanation: "📌 Switch Expression (Java Modern):\nNilai 85 / 10 menghasilkan integer 8. Case 10, 9, 8 -> \"A\" mencocokkan nilai 8 dan langsung mengembalikan String \"A\" tanpa fall-through.\n\n🎯 Jawaban: A (Opsi A)."
  },
  {
    id: "k2_8",
    topic: "Seleksi: Nested Ternary Operator",
    question: "Apa output yang dihasilkan dari evaluasi kode berikut?",
    code: "int x = 15;\nString hasil = x > 20 ? \"Besar\" : x > 10 ? x % 2 == 0 ? \"Genap\" : \"Ganjil\" : \"Kecil\";\nSystem.out.println(hasil);",
    options: ["Ganjil", "Genap", "Besar", "Kecil", "Compile Error"],
    correct: 0,
    explanation: "📌 Tracing Operator Ternary Bersarang:\n1. x > 20 (15 > 20) bernilai false → masuk ke bagian false.\n2. x > 10 (15 > 10) bernilai true → masuk ke bagian true.\n3. x % 2 == 0 (15 % 2 == 0) bernilai false → mengembalikan \"Ganjil\".\n\n🎯 Jawaban: Ganjil (Opsi A)."
  },
  {
    id: "k2_9",
    topic: "Perulangan: Nilai Variabel Counter Setelah Loop For Berhenti",
    question: "Berapa nilai i yang dicetak setelah perulangan berikut selesai?",
    code: "int i;\nfor (i = 0; i < 5; i += 2) {\n    // tanpa statement\n}\nSystem.out.println(i);",
    options: ["6", "4", "5", "8", "Compile Error"],
    correct: 0,
    explanation: "📌 Tracing Iterasi Loop:\n• Awal: i = 0 (0 < 5: jalan), update i += 2 → i = 2\n• Iterasi 2: i = 2 (2 < 5: jalan), update i += 2 → i = 4\n• Iterasi 3: i = 4 (4 < 5: jalan), update i += 2 → i = 6\n• Cek kondisi: i = 6 (6 < 5: false) → loop berhenti!\nNilai akhir i saat keluar loop adalah 6.\n\n🎯 Jawaban: 6 (Opsi A)."
  },
  {
    id: "k2_10",
    topic: "Perulangan: Tracing While Loop dengan Post-Decrement",
    question: "Apa output kode berikut?",
    code: "int x = 3;\nint hitung = 0;\nwhile (x-- > 0) {\n    hitung += x;\n}\nSystem.out.println(x + \" \" + hitung);",
    options: ["-1 3", "0 3", "0 6", "-1 6", "0 0"],
    correct: 0,
    explanation: "📌 Tracing Kondisi Post-decrement:\n1. Cek x=3 (3 > 0 true), x jadi 2: hitung = 0 + 2 = 2\n2. Cek x=2 (2 > 0 true), x jadi 1: hitung = 2 + 1 = 3\n3. Cek x=1 (1 > 0 true), x jadi 0: hitung = 3 + 0 = 3\n4. Cek x=0 (0 > 0 false), x jadi -1 → loop berhenti.\nNilai akhir: x = -1, hitung = 3.\n\n🎯 Jawaban: -1 3 (Opsi A)."
  },
  {
    id: "k2_11",
    topic: "Perulangan: Karakteristik Do-While Loop (Post-Condition)",
    question: "Apa output kode berikut?",
    code: "int n = 10;\ndo {\n    n += 5;\n} while (n < 10);\nSystem.out.println(n);",
    options: ["15", "10", "Compile error", "Infinite loop", "20"],
    correct: 0,
    explanation: "📌 Sifat Do-While:\nBadan perulangan do-while DIJAMIN selalu dieksekusi minimal satu kali sebelum kondisi diuji. n ditambah 5 menjadi 15. Lalu kondisi n < 10 (15 < 10) diuji dan bernilai false, sehingga loop berhenti. n bernilai 15.\n\n🎯 Jawaban: 15 (Opsi A)."
  },
  {
    id: "k2_12",
    topic: "Perulangan: Nested Loop Iteration Count",
    question: "Berapa nilai variabel count yang dicetak oleh kode berikut?",
    code: "int count = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = i; j <= 3; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);",
    options: ["6", "9", "3", "5", "7"],
    correct: 0,
    explanation: "📌 Tracing Loop Bersarang:\n• i = 1: j berjalan dari 1 s.d. 3 (3 kali)\n• i = 2: j berjalan dari 2 s.d. 3 (2 kali)\n• i = 3: j berjalan dari 3 s.d. 3 (1 kali)\nTotal eksekusi = 3 + 2 + 1 = 6 kali.\n\n🎯 Jawaban: 6 (Opsi A)."
  },
  {
    id: "k2_13",
    topic: "Perulangan: Kontrol Continue dalam Loop",
    question: "Berapa nilai total yang dihasilkan dari kode berikut?",
    code: "int total = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    total += i;\n}\nSystem.out.println(total);",
    options: ["9", "15", "6", "10", "8"],
    correct: 0,
    explanation: "📌 Pengaruh Statement Continue:\nStatement continue langsung melompat ke iterasi berikutnya, melewati baris total += i saat i genap (2 dan 4). Yang dijumlahkan hanya bilangan ganjil: 1 + 3 + 5 = 9.\n\n🎯 Jawaban: 9 (Opsi A)."
  },
  {
    id: "k2_14",
    topic: "Perulangan: Labeled Break pada Nested Loop",
    question: "Apa output kode berikut?",
    code: "int val = 0;\nluar:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (i == 1 && j == 1) break luar;\n        val++;\n    }\n}\nSystem.out.println(val);",
    options: ["4", "9", "8", "5", "3"],
    correct: 0,
    explanation: "📌 Tracing Labeled Break:\n• i = 0: j = 0, 1, 2 → val bertambah 3 kali (val = 3).\n• i = 1:\n  - j = 0: val bertambah (val = 4).\n  - j = 1: kondisi i == 1 && j == 1 terpenuhi → break luar menghentikan seluruh loop luar!\nNilai akhir val = 4.\n\n🎯 Jawaban: 4 (Opsi A)."
  },
  {
    id: "k2_15",
    topic: "Array: Batas Indeks & ArrayIndexOutOfBoundsException",
    question: "Apa yang terjadi saat baris kode berikut dijalankan?",
    code: "int[] data = {10, 20, 30, 40};\nSystem.out.println(data[data.length]);",
    options: [
      "Runtime Exception: java.lang.ArrayIndexOutOfBoundsException",
      "40",
      "0",
      "null",
      "Compile Error"
    ],
    correct: 0,
    explanation: "📌 Indeks Array Java:\nArray data memiliki panjang (length) = 4. Indeks valid adalah 0 s.d. 3. Mengakses data[4] (yaitu data[data.length]) akan melempar ArrayIndexOutOfBoundsException saat runtime.\n\n🎯 Jawaban: Runtime Exception: java.lang.ArrayIndexOutOfBoundsException (Opsi A)."
  },
  {
    id: "k2_16",
    topic: "Array: Nilai Default Elemen Array Saat Instansiasi",
    question: "Apa output kode berikut saat dijalankan?",
    code: "int[] angka = new int[2];\nboolean[] status = new boolean[2];\nString[] nama = new String[2];\nSystem.out.println(angka[0] + \" \" + status[0] + \" \" + nama[0]);",
    options: ["0 false null", "0 false \"\"", "null null null", "0 true null", "Compile Error"],
    correct: 0,
    explanation: "📌 Nilai Default Array Java:\nSaat array dibuat dengan operator new, setiap elemen otomatis diisi nilai default:\n• Numerik (int): 0\n• Boolean: false\n• Objek referensi (String): null\n\n🎯 Jawaban: 0 false null (Opsi A)."
  },
  {
    id: "k2_17",
    topic: "Array: Penugasan Referensi Array (Aliasing)",
    question: "Apa output kode berikut?",
    code: "int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 99;\nSystem.out.println(a[1] + \" \" + b[1]);",
    options: ["99 99", "2 99", "2 2", "99 2", "Compile Error"],
    correct: 0,
    explanation: "📌 Referensi Array:\nBaris int[] b = a; menyalin alamat referensi memori, bukan menduplikasi isi array. Variabel a dan b menunjuk ke objek array yang sama persis di memori Heap. Mengubah b[1] = 99 otomatis mengubah a[1].\n\n🎯 Jawaban: 99 99 (Opsi A)."
  },
  {
    id: "k2_18",
    topic: "Array: Properti .length pada Array 2D (Ragged Array)",
    question: "Apa output kode berikut?",
    code: "int[][] grid = {\n    {1, 2, 3, 4},\n    {5, 6},\n    {7, 8, 9}\n};\nSystem.out.println(grid.length + \" \" + grid[1].length);",
    options: ["3 2", "3 4", "9 2", "4 2", "3 3"],
    correct: 0,
    explanation: "📌 Panjang Array 2D:\n• grid.length mengembalikan jumlah baris = 3.\n• grid[1].length mengembalikan jumlah elemen pada baris indeks 1 ({5, 6}) = 2.\n\n🎯 Jawaban: 3 2 (Opsi A)."
  },
  {
    id: "k2_19",
    topic: "Array: Penjumlahan Elemen Diagonal Sekunder Matriks",
    question: "Berapa nilai variabel sum yang dicetak oleh kode berikut?",
    code: "int[][] m = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nint sum = 0;\nint n = m.length;\nfor (int i = 0; i < n; i++) {\n    sum += m[i][n - 1 - i];\n}\nSystem.out.println(sum);",
    options: ["15", "14", "12", "18", "9"],
    correct: 0,
    explanation: "📌 Tracing Diagonal Sekunder:\n• i = 0: m[0][3 - 1 - 0] = m[0][2] = 3\n• i = 1: m[1][3 - 1 - 1] = m[1][1] = 5\n• i = 2: m[2][3 - 1 - 2] = m[2][0] = 7\nsum = 3 + 5 + 7 = 15.\n\n🎯 Jawaban: 15 (Opsi A)."
  },
  {
    id: "k2_20",
    topic: "Array: Penukaran Dua Elemen Array (Swap)",
    question: "Apa output kode berikut setelah proses pertukaran selesai?",
    code: "int[] arr = {10, 20};\nint temp = arr[0];\narr[0] = arr[1];\narr[1] = temp;\nSystem.out.println(arr[0] + \" \" + arr[1]);",
    options: ["20 10", "10 20", "20 20", "10 10", "Compile Error"],
    correct: 0,
    explanation: "📌 Logika Swap Klasik:\n1. temp = arr[0] (temp = 10)\n2. arr[0] = arr[1] (arr[0] = 20)\n3. arr[1] = temp (arr[1] = 10)\nIsi array bertukar posisi menjadi {20, 10}.\n\n🎯 Jawaban: 20 10 (Opsi A)."
  },
  {
    id: "k2_21",
    topic: "Method: Parameter Primitif Bersifat Pass-by-Value",
    question: "Berapa nilai x yang dicetak pada method main berikut?",
    code: "public static void kuadratkan(int n) {\n    n = n * n;\n}\npublic static void main(String[] args) {\n    int x = 4;\n    kuadratkan(x);\n    System.out.println(x);\n}",
    options: ["4", "16", "0", "1", "Compile Error"],
    correct: 0,
    explanation: "📌 Pass-by-Value Primitif:\nSaat method kuadratkan(x) dipanggil, nilai 4 disalin ke parameter n. Perubahan n = n * n di dalam method hanya memodifikasi variabel lokal n. Variabel x di main tidak terpengaruh dan tetap bernilai 4.\n\n🎯 Jawaban: 4 (Opsi A)."
  },
  {
    id: "k2_22",
    topic: "Method: Mutasi Array vs Re-assignment Referensi",
    question: "Apa output kode berikut?",
    code: "public static void ubah(int[] arr) {\n    arr[0] = 50;\n    arr = new int[]{100, 200};\n}\npublic static void main(String[] args) {\n    int[] data = {1, 2};\n    ubah(data);\n    System.out.println(data[0]);\n}",
    options: ["50", "100", "1", "200", "Compile Error"],
    correct: 0,
    explanation: "📌 Tracing Mutasi vs Reassignment:\n1. arr[0] = 50: Mengubah elemen array di Heap yang ditunjuk bersama oleh data dan arr. Maka data[0] berubah menjadi 50.\n2. arr = new int[]{100, 200}: Hanya mengarahkan referensi lokal arr ke objek baru. Objek data di method main tidak ikut berpindah dan data[0] tetap 50.\n\n🎯 Jawaban: 50 (Opsi A)."
  },
  {
    id: "k2_23",
    topic: "Method: Resolusi Overloading & Widening Conversion",
    question: "Apa output yang dihasilkan dari pemanggilan method overloading berikut?",
    code: "public static void info(int x) { System.out.print(\"Int \"); }\npublic static void info(double x) { System.out.print(\"Double \"); }\npublic static void main(String[] args) {\n    info('Z');\n    info(5.5f);\n}",
    options: ["Int Double ", "Double Double ", "Int Int ", "Compile Error: Ambiguous call", "Char Float "],
    correct: 0,
    explanation: "📌 Aturan Overloading & Widening:\n• info('Z'): Tipe char (16-bit) dilebarkan (widening) ke tipe int (32-bit) sebelum double → memanggil info(int) mencetak \"Int \".\n• info(5.5f): Tipe float (32-bit) dilebarkan ke double (64-bit) → memanggil info(double) mencetak \"Double \".\n\n🎯 Jawaban: Int Double (Opsi A)."
  },
  {
    id: "k2_24",
    topic: "Method: Tracing Fungsi Rekursif Faktorial",
    question: "Berapa nilai kembalian dari pemanggilan faktorial(4)?",
    code: "public static int faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}\npublic static void main(String[] args) {\n    System.out.println(faktorial(4));\n}",
    options: ["24", "12", "6", "120", "16"],
    correct: 0,
    explanation: "📌 Tracing Call Stack Rekursi:\nfaktorial(4) = 4 * faktorial(3)\n            = 4 * (3 * faktorial(2))\n            = 4 * (3 * (2 * faktorial(1)))\n            = 4 * 3 * 2 * 1 = 24.\n\n🎯 Jawaban: 24 (Opsi A)."
  },
  {
    id: "k2_25",
    topic: "Method: Rekursi Tanpa Base Case (StackOverflowError)",
    question: "Apa yang terjadi saat method rekursif berikut dieksekusi?",
    code: "public static int rekursif(int n) {\n    return n + rekursif(n - 1);\n}\npublic static void main(String[] args) {\n    System.out.println(rekursif(3));\n}",
    options: [
      "Runtime Error: java.lang.StackOverflowError",
      "6",
      "0",
      "Compile Error: Missing return statement",
      "3"
    ],
    correct: 0,
    explanation: "📌 Jebakan Base Case Rekursi:\nMethod tidak memiliki kondisi berhenti (base case). Pemanggilan rekursif akan terus berjalan tanpa henti hingga memori Call Stack JVM penuh dan melempar java.lang.StackOverflowError.\n\n🎯 Jawaban: Runtime Error: java.lang.StackOverflowError (Opsi A)."
  },
  {
    id: "k2_26",
    topic: "String: Perbandingan Alamat (==) vs Nilai (.equals)",
    question: "Apa output kode perbandingan String berikut?",
    code: "String a = \"Hello\";\nString b = \"Hello\";\nString c = new String(\"Hello\");\nSystem.out.println((a == b) + \" \" + (a == c) + \" \" + a.equals(c));",
    options: ["true false true", "true true true", "false false true", "true false false", "false true true"],
    correct: 0,
    explanation: "📌 String Constant Pool vs Heap:\n• a == b: Keduanya merujuk ke objek literal yang sama di String Pool → true.\n• a == c: c dialokasikan secara eksplisit di memori Heap baru, alamat memori berbeda → false.\n• a.equals(c): Membandingkan konten karakter per karakter yang identik → true.\n\n🎯 Jawaban: true false true (Opsi A)."
  },
  {
    id: "k2_27",
    topic: "String: Sifat Immutability & Hasil Method String",
    question: "Apa output kode berikut?",
    code: "String s = \"kucing\";\ns.toUpperCase();\ns.concat(\" oren\");\nSystem.out.println(s);",
    options: ["kucing", "KUCING", "kucing oren", "KUCING OREN", "Compile Error"],
    correct: 0,
    explanation: "📌 String Bersifat Immutable:\nObjek String di Java tidak bisa dimutasi. Method .toUpperCase() dan .concat() mengembalikan objek String baru. Karena hasilnya tidak disimpan kembali ke variabel (misal s = s.toUpperCase()), maka variabel s tetap berisi \"kucing\".\n\n🎯 Jawaban: kucing (Opsi A)."
  },
  {
    id: "k2_28",
    topic: "String: Indeks Method .substring(begin, end)",
    question: "Apa output yang dihasilkan dari potongan kode berikut?",
    code: "String str = \"INFORMATIKA\";\nSystem.out.println(str.substring(2, 6));",
    options: ["FORM", "FORMA", "INFO", "FORMAT", "ORMA"],
    correct: 0,
    explanation: "📌 Karakteristik .substring(start, end):\nIndeks awal inklusif dan indeks akhir eksklusif.\nKarakter pada indeks 2, 3, 4, 5 dari \"INFORMATIKA\" adalah 'F', 'O', 'R', 'M' → \"FORM\".\n\n🎯 Jawaban: FORM (Opsi A)."
  },
  {
    id: "k2_29",
    topic: "Dasar OOP: Nilai Default Atribut Instance Kelas",
    question: "Apa output kode berikut saat dijalankan?",
    code: "class Mobil {\n    int kecepatan;\n    boolean jalan;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Mobil m = new Mobil();\n        System.out.println(m.kecepatan + \" \" + m.jalan);\n    }\n}",
    options: ["0 false", "0 true", "null null", "Compile Error: Variables not initialized", "1 false"],
    correct: 0,
    explanation: "📌 Nilai Default Atribut Objek:\nBerbeda dengan variabel lokal method yang wajib diinisialisasi, atribut instans kelas secara otomatis diinisialisasi nilai default saat new dipanggil: int bernilai 0 dan boolean bernilai false.\n\n🎯 Jawaban: 0 false (Opsi A)."
  },
  {
    id: "k2_30",
    topic: "Dasar OOP: Kata Kunci 'this' Mengatasi Variable Shadowing",
    question: "Apa output kode berikut?",
    code: "class Buku {\n    int halaman;\n    Buku(int halaman) {\n        this.halaman = halaman;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Buku b = new Buku(150);\n        System.out.println(b.halaman);\n    }\n}",
    options: ["150", "0", "null", "Compile Error", "Runtime Exception"],
    correct: 0,
    explanation: "📌 Peran Keyword this:\nKata kunci this merujuk ke objek saat ini (current instance). this.halaman = halaman; menugaskan nilai parameter ke atribut objek, sehingga b.halaman bernilai 150.\n\n🎯 Jawaban: 150 (Opsi A)."
  },
  {
    id: "k2_31",
    topic: "Dasar OOP: Jebakan Shadowing Tanpa 'this'",
    question: "Perhatikan konstruktor berikut tanpa keyword this. Berapa nilai t.x yang dicetak?",
    code: "class Titik {\n    int x = 5;\n    Titik(int x) {\n        x = x;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Titik t = new Titik(20);\n        System.out.println(t.x);\n    }\n}",
    options: ["5", "20", "0", "Compile Error", "null"],
    correct: 0,
    explanation: "📌 Variable Shadowing:\nParameter x membayangi atribut x. Baris x = x hanya menugaskan parameter lokal ke dirinya sendiri dan TIDAK pernah mengubah atribut objek t.x. Nilai t.x tetap nilai awalnya yaitu 5.\n\n🎯 Jawaban: 5 (Opsi A)."
  },
  {
    id: "k2_32",
    topic: "Dasar OOP: Hilangnya Default Constructor Saat Ada Custom Constructor",
    question: "Apa yang terjadi ketika kode berikut dikompilasi?",
    code: "class Produk {\n    Produk(int harga) {}\n}\npublic class Main {\n    public static void main(String[] args) {\n        Produk p = new Produk();\n    }\n}",
    options: [
      "Compile Error: constructor Produk in class Produk cannot be applied to given types",
      "Program berjalan normal tanpa output",
      "Runtime Exception: NoSuchMethodError",
      "Objek dibuat dengan harga = 0",
      "null"
    ],
    correct: 0,
    explanation: "📌 Aturan Default Constructor Java:\nJava hanya menyediakan default constructor tanpa parameter Produk() JIKA programmer TIDAK mendefinisikan konstruktor sama sekali. Karena sudah ada Produk(int harga), maka Produk() tidak dibuatkan lagi oleh compiler → Compile Error.\n\n🎯 Jawaban: Compile Error (Opsi A)."
  },
  {
    id: "k2_33",
    topic: "Dasar OOP: Variabel Statis (Shared State Antar Objek)",
    question: "Apa output kode berikut?",
    code: "class Siswa {\n    static int total = 0;\n    Siswa() { total++; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Siswa s1 = new Siswa();\n        Siswa s2 = new Siswa();\n        System.out.println(Siswa.total + \" \" + s1.total);\n    }\n}",
    options: ["2 2", "2 1", "1 1", "0 0", "Compile Error"],
    correct: 0,
    explanation: "📌 Variabel Statis Kelas:\nVariabel static total adalah variabel milik kelas yang dibagi bersama oleh seluruh instans. Konstruktor dipanggil 2 kali, sehingga total bernilai 2. Baik Siswa.total maupun s1.total merujuk ke variabel yang sama.\n\n🎯 Jawaban: 2 2 (Opsi A)."
  },
  {
    id: "k2_34",
    topic: "Dasar OOP: Method Statis Mengakses Variabel Non-Statis",
    question: "Apa yang terjadi saat class berikut dikompilasi?",
    code: "class Kotak {\n    int volume = 100;\n    static void tampil() {\n        System.out.println(volume);\n    }\n}",
    options: [
      "Compile Error: non-static variable volume cannot be referenced from a static context",
      "100",
      "0",
      "null",
      "Runtime Exception"
    ],
    correct: 0,
    explanation: "📌 Konteks Statis vs Non-Statis:\nMethod static tidak terikat pada instansi objek tertentu dan tidak memiliki referensi this. Oleh karena itu, method static DILARANG mengakses atribut atau method non-static secara langsung tanpa instansiasi objek.\n\n🎯 Jawaban: Compile Error (Opsi A)."
  },
  {
    id: "k2_35",
    topic: "Dasar OOP: NullPointerException pada Referensi Objek Null",
    question: "Apa yang terjadi saat baris kedua pada method main dijalankan?",
    code: "class Mahasiswa {\n    String nama = \"Andi\";\n}\npublic class Main {\n    public static void main(String[] args) {\n        Mahasiswa m = null;\n        System.out.println(m.nama);\n    }\n}",
    options: [
      "Runtime Exception: java.lang.NullPointerException",
      "null",
      "Andi",
      "Compile Error",
      "0"
    ],
    correct: 0,
    explanation: "📌 NullPointerException:\nVariabel m bernilai null (tidak menunjuk objek apa pun di Heap). Mencoba mengakses atribut m.nama dari penunjuk null akan memicu java.lang.NullPointerException saat runtime.\n\n🎯 Jawaban: Runtime Exception: java.lang.NullPointerException (Opsi A)."
  },
  {
    id: "k2_36",
    topic: "Dasar OOP: Slot Elemen Array Objek Belum Diinstansiasi",
    question: "Apa output kode berikut?",
    code: "class Barang {\n    int harga = 5000;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Barang[] daftar = new Barang[2];\n        daftar[0] = new Barang();\n        System.out.println(daftar[0].harga + \" \" + (daftar[1] == null));\n    }\n}",
    options: ["5000 true", "5000 false", "5000 5000", "NullPointerException", "Compile Error"],
    correct: 0,
    explanation: "📌 Array of Objects:\nInstansiasi array objek Barang[2] hanya menyediakan 2 slot referensi yang awalnya bernilai null. Slot daftar[0] telah diisi objek Barang baru (harga = 5000), sedangkan daftar[1] masih null.\n\n🎯 Jawaban: 5000 true (Opsi A)."
  },
  {
    id: "k2_37",
    topic: "Dasar OOP: Enkapsulasi & Validasi pada Setter",
    question: "Berapa nilai saldo yang dicetak oleh kode berikut?",
    code: "class Akun {\n    private int saldo = 1000;\n    public void setor(int uang) {\n        if (uang > 0) saldo += uang;\n    }\n    public int getSaldo() { return saldo; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Akun a = new Akun();\n        a.setor(-500);\n        System.out.println(a.getSaldo());\n    }\n}",
    options: ["1000", "500", "1500", "-500", "Compile Error: private field"],
    correct: 0,
    explanation: "📌 Enkapsulasi Data:\nAtribut saldo dilindungi modifier private. Method setor memiliki filter validasi uang > 0. Karena nilai yang disetor negatif (-500), transaksi ditolak dan saldo tetap 1000.\n\n🎯 Jawaban: 1000 (Opsi A)."
  },
  {
    id: "k2_38",
    topic: "Dasar OOP: Hak Akses Private Membatasi Akses Langsung Luar Kelas",
    question: "Apa yang terjadi saat baris kedua pada method main dijalankan?",
    code: "class Rahasia {\n    private int kunci = 1234;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Rahasia r = new Rahasia();\n        System.out.println(r.kunci);\n    }\n}",
    options: [
      "Compile Error: kunci has private access in Rahasia",
      "1234",
      "0",
      "null",
      "Runtime Exception: SecurityException"
    ],
    correct: 0,
    explanation: "📌 Modifier Private:\nAtribut private HANYA dapat diakses dari dalam badan kelas yang sama (Rahasia). Mengakses r.kunci langsung dari class Main ditolak secara tegas oleh compiler (Compile Error).\n\n🎯 Jawaban: Compile Error (Opsi A)."
  },
  {
    id: "k2_39",
    topic: "Algoritma Dasar: Linear Search pada Array",
    question: "Berapa nilai indeks yang dicetak setelah pencarian linear berikut selesai?",
    code: "int[] arr = {12, 45, 23, 78, 56};\nint cari = 23;\nint indeks = -1;\nfor (int i = 0; i < arr.length; i++) {\n    if (arr[i] == cari) {\n        indeks = i;\n        break;\n    }\n}\nSystem.out.println(indeks);",
    options: ["2", "3", "1", "-1", "23"],
    correct: 0,
    explanation: "📌 Tracing Linear Search:\nPerulangan memeriksa elemen array satu per satu:\n• i = 0: arr[0] = 12 ≠ 23\n• i = 1: arr[1] = 45 ≠ 23\n• i = 2: arr[2] = 23 == 23 → indeks = 2, lalu break menghentikan loop.\n\n🎯 Jawaban: 2 (Opsi A)."
  },
  {
    id: "k2_40",
    topic: "Method: Array Sebagai Return Value",
    question: "Apa output kode berikut?",
    code: "public static int[] buatArray(int n) {\n    int[] res = new int[n];\n    for (int i = 0; i < n; i++) res[i] = i * 2;\n    return res;\n}\npublic static void main(String[] args) {\n    int[] d = buatArray(3);\n    System.out.println(d[0] + \" \" + d[1] + \" \" + d[2]);\n}",
    options: ["0 2 4", "2 4 6", "0 1 2", "1 2 3", "Compile Error"],
    correct: 0,
    explanation: "📌 Array Return Value:\nMethod buatArray(3) mengalokasikan array 3 elemen:\n• i = 0: res[0] = 0 * 2 = 0\n• i = 1: res[1] = 1 * 2 = 2\n• i = 2: res[2] = 2 * 2 = 4\nArray {0, 2, 4} dikembalikan ke main dan dicetak.\n\n🎯 Jawaban: 0 2 4 (Opsi A)."
  }
];

let pemdas = fs.readFileSync("data/matkul/pemdas.js", "utf8");

// Replace the entire kuis2 in BANK_SOAL
const questionsJson = JSON.stringify(pemdas40Questions, null, 4).slice(1, -1);
pemdas = pemdas.replace(
  /"kuis2":\s*\[[\s\S]*?\n  \],/,
  `"kuis2": [\n${questionsJson}\n  ],`
);

fs.writeFileSync("data/matkul/pemdas.js", pemdas, "utf8");
console.log("Successfully updated pemdas.js with 40 purely syllabus-accurate Kuis 2 questions!");
