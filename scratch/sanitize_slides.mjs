import fs from 'fs';

function cleanFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  const replacements = [
    [/Sesuai materi perkuliahan slide Hal\. 42, manakah/g, 'Manakah'],
    [/Pada slide kuliah Hal\. 51-52 dijelaskan masalah pertukaran isi dua cangkir \(Tea & Coffee\)\. Mengapa algoritma penukaran langsung tanpa variabel temporer \(tea = coffee; coffee = tea;\)/g, 'Pada permasalahan pertukaran isi dua variabel tanpa penampung temporer (a = b; b = a;), mengapa penukaran langsung tersebut'],
    [/Slide Hal\. 60-61 mengingatkan: Hati-hati/g, '📌 Konsep Kilat:\nHati-hati'],
    [/Analisis urutan evaluasi ekspresi aritmatika berikut sesuai slide Hal\. 17-18\./g, 'Analisis urutan evaluasi ekspresi aritmatika berikut.'],
    [/Perhatikan slide Hal\. 18-19\. Mengapa/g, 'Mengapa'],
    [/Slide Hal\. 15-19: Operator &&/g, '📌 Konsep Kilat:\nOperator &&'],
    [/Berdasarkan slide kuliah Hal\. 5, berapakah/g, 'Berapakah'],
    [/Slide Hal\. 5: Hasil modulo negatif/g, '📌 Konsep Kilat:\nHasil modulo negatif'],
    [/Pada slide Hal\. 39-40, dosen memberikan latihan menghitung a % b tanpa menggunakan operator %\. Mengapa rumus a - b \* \(a \/ b\) tepat secara matematis di Java\?/g, 'Untuk menghitung operasi modulo a % b tanpa operator %, mengapa rumus a - b * (a / b) tepat secara matematis di Java?'],
    [/Slide Hal\. 40: Pembagian integer/g, '📌 Konsep Kilat:\nPembagian integer'],
    [/Perhatikan slide Hal\. 9-10\. Diberikan/g, 'Diberikan'],
    [/Pada slide Hal\. 24 ditanyakan: 'Apa yang salah pada kode berikut\?'\. Jika score = 95, grade apakah yang dicetak oleh program yang cacat logika ini\?/g, 'Jika score = 95, grade apakah yang dicetak oleh program pengkondisian berikut?'],
    [/Slide Hal\. 24: Karena kondisi/g, '📌 Konsep Kilat:\nKarena kondisi'],
    [/Sesuai materi slide Hal\. 30-32 tentang Switch Modern\. Manakah/g, 'Pada sintaks Switch Modern (Java 14+), manakah'],
    [/Diberikan kode slide Hal\. 34: double area = radius > 0 \? 3\.14 \* radius \* radius : 0;\. Apa tipe data/g, 'Diberikan kode ternary: double area = radius > 0 ? 3.14 * radius * radius : 0;. Apa tipe data'],
    [/Pada slide Hal\. 26-27 dibahas logika tahun kabisat: tahun habis dibagi 400 ATAU \(habis dibagi 4 dan TIDAK habis dibagi 100\)\. Manakah ekspresi boolean satu baris yang paling tepat dan efisien\?/g, 'Dalam evaluasi tahun kabisat: tahun habis dibagi 400 ATAU (habis dibagi 4 dan TIDAK habis dibagi 100). Manakah ekspresi boolean satu baris yang paling tepat dan efisien?'],
    [/\/\/ Slide Hal\. 26:\\n\/\/ if \(\.\.\.\) System\.out\.println\(\\"Leap year\\"\);/g, '// Evaluasi Tahun Kabisat:\\n// if (...) System.out.println(\\"Leap year\\");'],
    [/Slide Hal\. 26: Definisi kalender/g, '📌 Konsep Kilat:\nDefinisi kalender'],
    [/Sesuai slide Hal\. 18: 'Perbedaan utama antara perulangan while dan perulangan do-while adalah pernyataan dalam do-while akan dieksekusi sedikitnya satu kali'\. Mengapa hal ini dijamin oleh arsitektur eksekusi JVM\?/g, 'Mengapa pada perulangan do-while pernyataan dalam bloknya dijamin dieksekusi sedikitnya satu kali oleh JVM?'],
    [/Berdasarkan slide Hal\. 25 & 27, apakah output dari perulangan for berikut\?/g, 'Apakah output dari perulangan for berikut?'],
    [/Pada slide Hal\. 29-31 ditegaskan bahwa: 'perulangan foreach hanya bisa digunakan untuk mengambil elemen array, bukan untuk mengubahnya'\. Mengapa modifikasi berikut gagal mengubah array asli di memori\?/g, 'Mengapa perulangan foreach di Java hanya bisa membaca elemen array dan gagal mengubah array asli di memori?'],
    [/Slide Hal\. 30: Perulangan foreach/g, '📌 Konsep Kilat:\nPerulangan foreach'],
    [/Perhatikan slide Hal\. 12 & 27\. Manakah/g, 'Manakah'],
    [/Perhatikan slide Hal\. 19-21\. Dua variabel array/g, 'Dua variabel array'],
    [/Slide Hal\. 17-21: Array di Java/g, '📌 Konsep Kilat:\nArray di Java'],
    [/Berdasarkan slide kuliah Hal\. 24-25, manakah/g, 'Manakah'],
    [/Slide Hal\. 23-25: int\[\] b = a;/g, '📌 Konsep Kilat:\nint[] b = a;'],
    [/Slide Hal\. 59-64 mendemonstrasikan Jagged Array \(array tak simetris\)\. Berapakah/g, 'Diberikan Jagged Array (array tak simetris). Berapakah'],
    [/Slide Hal\. 60-64: Java mengimplementasikan/g, '📌 Konsep Kilat:\nJava mengimplementasikan'],
    [/Mengapa jika kita menulis System\.out\.println\(scores\); pada array primitif, konsol mencetak teks misterius seperti \[I@19e1023e, seperti di slide Hal\. 18\?/g, 'Mengapa jika kita menulis System.out.println(scores); pada array primitif, konsol mencetak representasi hashcode seperti [I@19e1023e?'],
    [/Slide Hal\. 18: Array tidak meng-override/g, '📌 Konsep Kilat:\nArray tidak meng-override'],
    [/Perhatikan slide Hal\. 43-49\. Jika program dijalankan/g, 'Jika program dijalankan'],
    [/Slide Hal\. 48-49: Di Java/g, '📌 Konsep Kilat:\nDi Java']
  ];

  for (const [pattern, repl] of replacements) {
    content = content.replace(pattern, repl);
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully cleaned:', filePath);
}

cleanFile('data/matkul/pemdas.js');
cleanFile('data/bankSoal.js');
