import * as pemdas from "./matkul/pemdas.js";
import * as aok from "./matkul/aok.js";
import * as kalkulus from "./matkul/kalkulus.js";
import * as pkk from "./matkul/pkk.js";
import * as rpl from "./matkul/rpl.js";
import * as statprob from "./matkul/statprob.js";
import * as agama from "./matkul/agama.js";

export const MATA_KULIAH = [
  {
    id: "pemdas",
    name: "Pemrograman Dasar",
    alias: "Pemdas (Java)",
    icon: "💻",
    color: "#00A9B5",
    desc: "Java Dasar, Struktur Kontrol, Array, Method, hingga Paradigma OOP",
    bankSoal: pemdas.BANK_SOAL,
    moduleNames: pemdas.MODULE_NAMES,
    diktat: [
      {
        title: "Kuis 2 Cheat Sheet: Method, Rekursi, Array 2D & OOP",
        points: [
          "Strictly Pass-by-Value: Variabel primitif menyalin nilai (mutasi di method tidak merubah variabel pemanggil). Variabel referensi array/objek menyalin alamat pointer (elemen Heap bisa termutasi, namun penugasan baru 'arr = new int[]' tidak merubah objek pemanggil).",
          "String Constant Pool vs Heap: Literal 'Java' disimpan di String Pool (s1 == s2 adalah true). Pemanggilan 'new String()' memaksa alokasi objek baru di Heap (s1 == s3 adalah false). Selalu gunakan .equals() untuk membandingkan konten.",
          "Dynamic Dispatch vs Field Hiding: Pemanggilan method bersifat polimorfik (bergantung pada objek nyata di Heap saat runtime). Akses atribut/variabel TIDAK polimorfik (diselesaikan saat compile-time berdasarkan tipe deklarasi referensi).",
          "Static vs Instance: Variabel static hanya ada 1 salinan per class dan dibagi bersama semua objek. Variabel instance unik untuk setiap objek yang diinstansiasi.",
          "Constructor Chaining: this() memanggil konstruktor lain di class yang sama; super() memanggil konstruktor class induk. Keduanya WAJIB menjadi statement pertama dalam konstruktor.",
          "Blok finally: Selalu dijamin dieksekusi sebelum method return. Jika blok finally memuat instruksi 'return', nilainya menimpa return value dari try dan catch."
        ]
      },
      {
        title: "Memori Stack vs Heap & Primitif vs Objek",
        points: [
          "Stack Memory: Menyimpan variabel lokal dan stack frame method. Dialokasikan cepat LIFO, otomatis dibersihkan saat method return. Menyimpan 8 tipe primitif (byte, short, int, long, float, double, char, boolean).",
          "Heap Memory: Menyimpan seluruh objek dan array hasil alokasi 'new'. Variabel di Stack hanya memegang pointer alamat heksadesimal ke Heap.",
          "Garbage Collection: Objek di Heap yang sudah tidak memiliki penunjuk referensi aktif akan dibersihkan otomatis oleh JVM."
        ]
      },
      {
        title: "Call Stack & Strictly Pass-by-Value",
        points: [
          "Java 100% strictly Pass-by-Value! Tidak pernah pass-by-reference.",
          "Primitif: Nilai numerik disalin. Mengubah parameter di dalam method tidak berpengaruh pada variabel luar.",
          "Objek/Array: Yang disalin adalah nilai alamat penunjuknya. Melalui alamat salinan ini, isi elemen di Heap bisa dimutasi, tapi re-assignment objek baru (obj = new ...) tidak mengubah objek luar."
        ]
      },
      {
        title: "Empat Pilar Paradigma OOP",
        points: [
          "Enkapsulasi: Menyembunyikan data internal dengan modifier private dan menyediakan getter/setter tervalidasi.",
          "Pewarisan (Inheritance): Menggunakan keyword extends; Java menganut Single Class Inheritance untuk mencegah Diamond Problem.",
          "Polimorfisme: Kemampuan objek merespons method secara dinamis sesuai tipe instansiasi di Heap (Dynamic Dispatch via vtable).",
          "Abstraksi: Memisahkan kontrak antarmuka (Interface) dan kerangka dasar (Abstract Class) dari implementasi konkret."
        ]
      }
    ]
  },
  {
    id: "aok",
    name: "Arsitektur dan Organisasi Komputer",
    alias: "AOK / Orkom",
    icon: "🖥️",
    color: "#3B82F6",
    desc: "Gerbang Logika, Aljabar Boolean, ALU, Register, Cache, Pipeline, ISA",
    bankSoal: aok.BANK_SOAL,
    moduleNames: aok.MODULE_NAMES,
    diktat: aok.DIKTAT
  },
  {
    id: "kalkulus",
    name: "Kalkulus",
    alias: "Kalkulus I",
    icon: "📐",
    color: "#EC4899",
    desc: "Limit, Kontinuitas, Turunan, Aturan Rantai, Nilai Ekstrim, Integral Tentu",
    bankSoal: kalkulus.BANK_SOAL,
    moduleNames: kalkulus.MODULE_NAMES,
    diktat: kalkulus.DIKTAT
  },
  {
    id: "pkk",
    name: "Pengantar Keilmuan Komputer",
    alias: "PKK",
    icon: "🚀",
    color: "#8B5CF6",
    desc: "Sejarah Komputasi, OSI 7 Layer, Kriptografi, Cloud Computing, Etika IT",
    bankSoal: pkk.BANK_SOAL,
    moduleNames: pkk.MODULE_NAMES,
    diktat: pkk.DIKTAT
  },
  {
    id: "rpl",
    name: "Rekayasa Perangkat Lunak",
    alias: "RPL (Software Eng.)",
    icon: "⚙️",
    color: "#F59E0B",
    desc: "SDLC Waterfall & Agile Scrum, SRS, UML Use Case, Cohesion & Coupling, Testing",
    bankSoal: rpl.BANK_SOAL,
    moduleNames: rpl.MODULE_NAMES,
    diktat: rpl.DIKTAT
  },
  {
    id: "statprob",
    name: "Statistika dan Teori Peluang",
    alias: "Statprob",
    icon: "📊",
    color: "#10B981",
    desc: "Statistika Deskriptif, Permutasi, Kombinasi, Peluang Gabungan, Z-Score",
    bankSoal: statprob.BANK_SOAL,
    moduleNames: statprob.MODULE_NAMES,
    diktat: statprob.DIKTAT
  },
  {
    id: "agama",
    name: "Agama Islam",
    alias: "Pendidikan Agama Islam",
    icon: "📖",
    color: "#059669",
    desc: "Tauhid, Maqashid Syariah, Akhlak Akademik, Integrasi Islam & Iptek",
    bankSoal: agama.BANK_SOAL,
    moduleNames: agama.MODULE_NAMES,
    diktat: agama.DIKTAT
  }
];
