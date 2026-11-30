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
    diktat: pemdas.DIKTAT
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
