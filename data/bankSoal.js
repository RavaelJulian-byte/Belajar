export const BANK_SOAL = {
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
  ]
};

export const MODULE_NAMES = {
  "modul1": "1. Variabel & Tipe Data",
  "modul2": "2. Operator & Evaluasi",
  "modul3": "3. Struktur Seleksi",
  "modul4": "4. Struktur Perulangan",
  "modul5": "5. Array & Model Memori",
  "modul6": "6. Method & Call Stack",
  "modul7": "7. OOP & Polimorfisme",
  "kuis1": "🎯 Kuis 1 Kampus (25 Soal Asli)",
  "uts": "🏆 UTS Kampus (40 Soal Asli)"
};
