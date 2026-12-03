export function evaluateUapSubmission(problem, code) {
  const src = String(code || "").trim();
  if (!src) {
    return {
      score: 0,
      results: problem.rubric.map(r => ({ label: r.label, weight: r.weight, passed: false, tip: r.tip })),
      summary: "Belum ada kode yang diunggah atau ditulis. Upload file (.java / .txt) atau tempel kode Anda di editor."
    };
  }

  let totalScore = 0;
  const results = problem.rubric.map(r => {
    const checkList = r.rules || [];
    const passed = checkList.every(group =>
      group.some(([pattern, flags]) => new RegExp(pattern, flags || "").test(src))
    );
    if (passed) totalScore += r.weight;
    return { label: r.label, weight: r.weight, passed, tip: r.tip };
  });

  // Bonus / structural sanity checks (balanced braces & main entry)
  const openBraces = (src.match(/\{/g) || []).length;
  const closeBraces = (src.match(/\}/g) || []).length;
  const braceBalanced = openBraces > 0 && openBraces === closeBraces;
  if (!braceBalanced && totalScore > 10) {
    totalScore = Math.max(0, totalScore - 10);
  }

  const summary = !braceBalanced
    ? "Perhatian: Jumlah kurung kurawal '{' dan '}' tidak seimbang (potensi error kompilasi, penalti -10)."
    : totalScore >= 85
      ? "Sangat baik! Struktur logika, aturan soal, dan format output sudah sesuai kriteria utama."
      : totalScore >= 60
        ? "Cukup baik, namun masih ada beberapa syarat/aturan soal yang perlu dilengkapi di bawah."
        : "Perlu perbaikan signifikan. Periksa poin evaluasi yang bertanda silang dan bandingkan dengan kode referensi.";

  return { score: Math.min(100, totalScore), results, summary, braceBalanced };
}

export const UAP_SOAL = [
  // ==================== EASY (1 - 7) ====================
  {
    id: "uap_easy_1",
    level: "Easy",
    number: 1,
    title: "The Magical Number Test (Chaos-Blessed Number)",
    summary: "Hitung jumlah digit ganjil vs genap dari bilangan N, lalu cek apakah selisihnya prima dan ganjil > genap.",
    description: "Wanda Maximoff menciptakan ritual \"The Magical Number Test\" dengan memilih sebuah angka N. Suatu angka disebut Chaos-Blessed Number jika:\n1) Jumlah digit ganjil pada angka tersebut lebih banyak daripada jumlah digit genap.\n2) Selisih antara jumlah digit ganjil dan digit genap merupakan bilangan prima (hanya habis dibagi 1 dan dirinya sendiri).",
    inputFormat: "N -> Suatu bilangan (N)",
    outputFormat: "Jika memenuhi kedua syarat: Chaos-Blessed Number\nJika tidak: Normal Number",
    constraints: "Gunakan tipe String untuk membaca digit angka agar aman untuk bilangan besar.",
    examples: [
      { input: "75382", output: "Normal Number", explanation: "Digit ganjil = 3 (7,5,3), genap = 2 (8,2). Selisih = 1 (bukan prima) → gagal." },
      { input: "731", output: "Chaos-Blessed Number", explanation: "Digit ganjil = 3 (7,3,1), genap = 0. Selisih = 3 (prima) dan 3 > 0 → berhasil." }
    ],
    rubric: [
      { label: "Membaca input angka (Scanner / String)", weight: 15, rules: [[["Scanner|BufferedReader|input\\s*\\(", ""]]], tip: "Baca input N (disarankan sc.next() sebagai String agar mudah iterasi tiap digit)." },
      { label: "Iterasi tiap digit & memisahkan ganjil vs genap", weight: 25, rules: [[["%\\s*2", ""]], [["charAt|toCharArray|%\\s*10", ""]]], tip: "Loop per digit menggunakan charAt(i) atau % 10 lalu cek (digit % 2 != 0)." },
      { label: "Perbandingan jumlah ganjil > genap", weight: 20, rules: [[["\\>", ""]], [["ganjil|odd", "i"]]], tip: "Pastikan ada pengecekan jumlah digit ganjil > genap." },
      { label: "Logika cek bilangan prima pada selisih", weight: 25, rules: [[["prima|prime|%\\s*i|Math\\.sqrt", "i"]]], tip: "Tambahkan pengecekan prima (diff >= 2, cek pembagi 2..akar diff)." },
      { label: "Output tepat (Chaos-Blessed Number / Normal Number)", weight: 15, rules: [[["Chaos-Blessed Number", ""]], [["Normal Number", ""]]], tip: "Cetak persis 'Chaos-Blessed Number' atau 'Normal Number'." }
    ],
    solutionJava: `import java.util.Scanner;

public class ChaosBlessedNumber {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String n = sc.next();

        int odd = 0, even = 0;
        for (int i = 0; i < n.length(); i++) {
            char ch = n.charAt(i);
            if (!Character.isDigit(ch)) continue;
            int digit = ch - '0';
            if (digit % 2 != 0) odd++;
            else even++;
        }

        int diff = odd - even;
        if (odd > even && isPrime(diff)) {
            System.out.println("Chaos-Blessed Number");
        } else {
            System.out.println("Normal Number");
        }
    }
}`
  },
  {
    id: "uap_easy_2",
    level: "Easy",
    number: 2,
    title: "Let's Get Escape!",
    summary: "Jumlahkan angka 1..diceNumber sesuai aturan netral, lakukan penguatan (genap +10, ganjil ×3), lalu bandingkan dengan depth.",
    description: "Kamu terjebak di labirin purba dengan kedalaman depth. Diberikan diceNumber, efek netral (\"ganjil\", \"genap\", \"null\"), dan depth:\n1) Penjumlahan Dadu (1..diceNumber): jika netral=\"ganjil\" jumlahkan hanya genap; jika \"genap\" jumlahkan hanya ganjil; jika \"null\" jumlahkan semua.\n2) Penguatan Langkah: jika sum genap → sum + 10; jika sum ganjil → sum × 3.\n3) Cek Pelarian: jika sum ≥ depth berhasil lolos; jika sum < depth terjebak.",
    inputFormat: "diceNumber (int), netral (\"ganjil\" / \"genap\" / \"null\"), depth (int)",
    outputFormat: "Lolos: You have successfully escaped <depth>-depth labyrinth in <sum> steps !\nGagal: You have been trapped !, need <depth - sum> more step to escape !",
    constraints: "Perhatikan spasi dan tanda baca pada format output.",
    examples: [
      { input: "5\nganjil\n20", output: "You have been trapped !, need 4 more step to escape !", explanation: "Netral ganjil → 2 + 4 = 6 (genap) → 6 + 10 = 16 < 20 (kurang 4)." },
      { input: "6\ngenap\n20", output: "You have successfully escaped 20-depth labyrinth in 27 steps !", explanation: "Netral genap → 1 + 3 + 5 = 9 (ganjil) → 9 × 3 = 27 ≥ 20." }
    ],
    rubric: [
      { label: "Membaca 3 input (diceNumber, netral, depth)", weight: 15, rules: [[["Scanner|BufferedReader", ""]], [["nextInt|parseInt", ""]]], tip: "Baca diceNumber (int), netral (String), dan depth (int)." },
      { label: "Looping 1..diceNumber dengan filter netral (ganjil/genap/null)", weight: 30, rules: [[["for\\s*\\(|while\\s*\\(", ""]], [["ganjil", "i"]], [["genap", "i"]]], tip: "Gunakan loop 1..diceNumber dan .equals(\"ganjil\") / .equals(\"genap\") untuk filter i % 2." },
      { label: "Aturan penguatan sum (genap +10, ganjil * 3)", weight: 25, rules: [[["\\+=?\\s*10", ""]], [["\\*=?\\s*3", ""]]], tip: "Cek (sum % 2 == 0) ? sum += 10 : sum *= 3." },
      { label: "Perbandingan sum >= depth & selisih (depth - sum)", weight: 15, rules: [[["\\>=", ""]], [["depth\\s*-\\s*sum|sisa", "i"]]], tip: "Bandingkan sum >= depth dan hitung depth - sum jika kurang." },
      { label: "Format string output lolos & terjebak tepat", weight: 15, rules: [[["successfully escaped", ""]], [["trapped", ""]]], tip: "Pastikan teks output persis sesuai format soal." }
    ],
    solutionJava: `import java.util.Scanner;

public class LetsGetEscape {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int diceNumber = sc.nextInt();
        String netral = sc.next();
        int depth = sc.nextInt();

        int sum = 0;
        for (int i = 1; i <= diceNumber; i++) {
            if (netral.equals("ganjil") && i % 2 == 0) sum += i;
            else if (netral.equals("genap") && i % 2 != 0) sum += i;
            else if (netral.equals("null")) sum += i;
        }

        if (sum % 2 == 0) sum += 10;
        else sum *= 3;

        if (sum >= depth) {
            System.out.println("You have successfully escaped " + depth + "-depth labyrinth in " + sum + " steps !");
        } else {
            System.out.println("You have been trapped !, need " + (depth - sum) + " more step to escape !");
        }
    }
}`
  },
  {
    id: "uap_easy_3",
    level: "Easy",
    number: 3,
    title: "Latihan Pendekar Dengklek",
    summary: "Simulasi pertarungan turn-based dengan HP Boneka dan Stamina menggunakan loop while dan validasi 3 jurus (0, 1, 2).",
    description: "Pak Dengklek melatih jurus untuk menghancurkan Boneka Latihan sebelum stamina habis:\n- Jurus 0 (Pukulan Ringan): 30 damage, stamina -1\n- Jurus 1 (Pukulan Berat): 50 damage, stamina -1\n- Jurus 2 (Sentilan Jari): 15 damage, stamina -1\n- Pilihan di luar 0–2 dianggap meleset (HP tidak berkurang, stamina tidak berkurang).\nLoop berjalan selama hpBoss > 0 && stamina > 0.",
    inputFormat: "Baris 1: hpBoss (int)\nBaris 2: stamina (int)\nBerikutnya: pilihan jurus (0, 1, atau 2) tiap ronde",
    outputFormat: "Status awal, menu & hasil per ronde, lalu pesan akhir SUKSES (jika hpBoss <= 0) atau GAGAL.",
    constraints: "Validasi else: pilihan salah tidak mengurangi HP maupun stamina.",
    examples: [
      { input: "100\n3\n1\n0\n2", output: "HASIL: GAGAL! Kamu kelelahan. (Sisa HP Boneka: 5, Stamina: 0)", explanation: "Ronde 1 (-50 -> 50), Ronde 2 (-30 -> 20), Ronde 3 (-15 -> 5, Stamina 0)." }
    ],
    rubric: [
      { label: "Inisialisasi hpBoss & stamina dari input", weight: 15, rules: [[["Scanner", ""]], [["nextInt", ""]]], tip: "Baca hpBoss dan stamina sebelum loop." },
      { label: "Kondisi loop while (hpBoss > 0 && stamina > 0)", weight: 25, rules: [[["while\\s*\\(.*>.*0.*&&.*>.*0", ""]]], tip: "Gunakan kondisi while (hpBoss > 0 && stamina > 0)." },
      { label: "Logika 3 jurus (30, 50, 15 damage) & kurangi stamina", weight: 30, rules: [[["30", ""]], [["50", ""]], [["15", ""]], [["--|-=\\s*1", ""]]], tip: "Implementasikan damage 30, 50, 15 serta pengurangan stamina." },
      { label: "Cabang else untuk jurus tidak valid", weight: 15, rules: [[["else", ""]]], tip: "Tambahkan blok else jika input bukan 0, 1, 2 (stamina tidak berkurang)." },
      { label: "Cek hasil akhir SUKSES vs GAGAL", weight: 15, rules: [[["SUKSES", "i"]], [["GAGAL", "i"]]], tip: "Setelah loop, cek hpBoss <= 0 untuk SUKSES atau GAGAL." }
    ],
    solutionJava: `import java.util.Scanner;

public class PendekarDengklek {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int hpBoss = sc.nextInt();
        int stamina = sc.nextInt();

        System.out.println("Status: Boneka Latihan (" + hpBoss + " HP)");
        System.out.println("Kamu punya " + stamina + " Stamina untuk menghancurkannya!");

        while (hpBoss > 0 && stamina > 0) {
            System.out.println("=================================");
            System.out.println("Pilih Serangan:");
            System.out.println("0. Pukulan Ringan (Dmg: 30)");
            System.out.println("1. Pukulan Berat  (Dmg: 50)");
            System.out.println("2. Sentilan Jari  (Dmg: 15)");

            int choice = sc.nextInt();
            if (choice == 0) {
                hpBoss -= 30; stamina--;
                System.out.println(">> DUAR! Boneka terkena 30 damage.");
            } else if (choice == 1) {
                hpBoss -= 50; stamina--;
                System.out.println(">> DUAR! Boneka terkena 50 damage.");
            } else if (choice == 2) {
                hpBoss -= 15; stamina--;
                System.out.println(">> DUAR! Boneka terkena 15 damage.");
            } else {
                System.out.println(">> Serangan meleset!");
            }
            System.out.println(">> Sisa HP Boneka: " + Math.max(0, hpBoss));
            System.out.println(">> Sisa Stamina: " + stamina);
        }

        System.out.println("=================================");
        if (hpBoss <= 0) System.out.println("HASIL: SUKSES! Boneka Latihan hancur.");
        else System.out.println("HASIL: GAGAL! Kamu kelelahan.");
    }
}`
  },
  {
    id: "uap_easy_4",
    level: "Easy",
    number: 4,
    title: "Aksara Kuno & Sandi Keseimbangan (Palindrom)",
    summary: "Hitung permutasi dengan unsur sama n!/(a1!a2!...) dan cek apakah huruf dapat disusun menjadi palindrom.",
    description: "Diberikan teks 1 kata huruf kecil pada lempengan makam kuno:\n1) Hitung total kemungkinan susunan unik (permutasi unsur sama): n! / (a₁! × a₂! × ... × aₖ!).\n2) Tentukan apakah aksara berpotensi disusun menjadi Palindrom (syarat: maksimal hanya ada 1 huruf dengan frekuensi ganjil).",
    inputFormat: "Satu kata huruf kecil alfabet (contoh: abcab)",
    outputFormat: "Jumlah Kombinasi Unik: <nilai>\nSandi keseimbangan ditemukan! Pintu bisa dibuka\n(atau Tidak ditemukan sandi keseimbangan! Segera evakuasi dan segel makam!)",
    constraints: "Hanya huruf kecil a-z. Gunakan long atau BigInteger untuk faktorial.",
    examples: [
      { input: "abcab", output: "Jumlah Kombinasi Unik: 30\nSandi keseimbangan ditemukan! Pintu bisa dibuka", explanation: "5! / (2! 2! 1!) = 30. Frekuensi ganjil hanya 'c' (1 kali) → bisa jadi palindrom (abcba)." },
      { input: "becak", output: "Jumlah Kombinasi Unik: 120\nTidak ditemukan sandi keseimbangan! Segera evakuasi dan segel makam!", explanation: "5! = 120. Semua 5 huruf muncul 1 kali → tidak bisa jadi palindrom." }
    ],
    rubric: [
      { label: "Menghitung frekuensi masing-masing huruf (int[26] / Map)", weight: 25, rules: [[["26|HashMap|charAt", ""]]], tip: "Gunakan array int[26] untuk menghitung frekuensi tiap huruf a-z." },
      { label: "Menghitung faktorial & membagi faktorial frekuensi", weight: 30, rules: [[["fact|BigInteger|\\*\\s*=", ""]], [["\\/|\\.divide", ""]]], tip: "Hitung n! lalu bagi dengan (freq[i]!) untuk tiap huruf." },
      { label: "Cek potensi palindrom (frekuensi ganjil <= 1)", weight: 30, rules: [[["%\\s*2", ""]], [["<=\\s*1|==\\s*0|\\>\\s*1", ""]]], tip: "Palindrom mungkin dibentuk jika jumlah huruf berfrekuensi ganjil <= 1." },
      { label: "Format output Jumlah Kombinasi Unik & pesan sandi", weight: 15, rules: [[["Jumlah Kombinasi Unik", ""]], [["Sandi keseimbangan", ""]]], tip: "Cetak 'Jumlah Kombinasi Unik: ...' dan status sandi." }
    ],
    solutionJava: `import java.math.BigInteger;
import java.util.Scanner;

public class AksaraKuno {
    static BigInteger factorial(int n) {
        BigInteger res = BigInteger.ONE;
        for (int i = 2; i <= n; i++) res = res.multiply(BigInteger.valueOf(i));
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next().trim();

        int[] freq = new int[26];
        for (int i = 0; i < text.length(); i++) freq[text.charAt(i) - 'a']++;

        BigInteger total = factorial(text.length());
        int oddCount = 0;
        for (int f : freq) {
            if (f > 1) total = total.divide(factorial(f));
            if (f % 2 != 0) oddCount++;
        }

        System.out.println("Jumlah Kombinasi Unik: " + total);
        if (oddCount <= 1) System.out.println("Sandi keseimbangan ditemukan! Pintu bisa dibuka");
        else System.out.println("Tidak ditemukan sandi keseimbangan! Segera evakuasi dan segel makam!");
    }
}`
  },
  {
    id: "uap_easy_5",
    level: "Easy",
    number: 5,
    title: "Challenge Tabel Kata Berhadiah (4 Arah)",
    summary: "Cari kemunculan kata pada matriks m×n ke 4 arah (kiri-kanan 1pt, kanan-kiri 2pt, atas-bawah 3pt, bawah-atas 4pt) × Rp10.000.",
    description: "Diberikan matriks huruf berukuran m × n dan sebuah kata target (panjang ≥ 2, bukan palindrom). Hitung total kata ditemukan & total poin berdasarkan arah:\n- Horizontal kiri → kanan: 1 poin\n- Horizontal kanan → kiri: 2 poin\n- Vertikal atas → bawah: 3 poin\n- Vertikal bawah → atas: 4 poin\nSetiap poin bernilai Rp10.000.",
    inputFormat: "Baris 1: m n\nm baris berikutnya: n karakter dipisah spasi\nBaris terakhir: kata target",
    outputFormat: "Total Kata: <total_kata>\nTotal Poin: <total_poin>\nSelamat! Kamu mendapatkan hadiah sebesar Rp<total_hadiah>.",
    constraints: "Panjang kata ≥ 2. Pola seperti HALOLAH dihitung 2 kali (kanan dan kiri).",
    examples: [
      { input: "5 5\nH A L O N\nA J I K O\nL Y U M L\nO P S K A\nO L A H H\nHALO", output: "Total Kata: 4\nTotal Poin: 10\nSelamat! Kamu mendapatkan hadiah sebesar Rp100000.", explanation: "Ditemukan ke kanan (1), kiri (2), bawah (3), atas (4) → total poin = 10 → Rp100000." }
    ],
    rubric: [
      { label: "Membaca matriks 2D char[m][n] & kata target", weight: 20, rules: [[["\\[\\]\\[\\]", ""]], [["Scanner", ""]]], tip: "Simpan tabel huruf ke array 2D char[m][n]." },
      { label: "Pencarian 4 arah dengan pengecekan batas indeks", weight: 40, rules: [[["for\\s*\\(", ""]], [["2", ""]], [["3", ""]], [["4", ""]]], tip: "Cek kecocokan kata ke 4 arah (L->R, R->L, T->B, B->T) dengan bounds check." },
      { label: "Perhitungan totalPoin & hadiah × 10000", weight: 25, rules: [[["10000", ""]]], tip: "Kalikan totalPoin dengan 10000 untuk hadiah." },
      { label: "Format output Total Kata, Total Poin, dan Rp...", weight: 15, rules: [[["Total Kata:", ""]], [["Total Poin:", ""]], [["Rp", ""]]], tip: "Cetak 3 baris output persis sesuai format soal." }
    ],
    solutionJava: `import java.util.Scanner;

public class TabelKataBerhadiah {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();

        char[][] grid = new char[m][n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                grid[i][j] = sc.next().charAt(0);
        String word = sc.next();
        int len = word.length();

        int[] dr = {0, 0, 1, -1}, dc = {1, -1, 0, 0}, pts = {1, 2, 3, 4};
        int totalKata = 0;
        long totalPoin = 0;

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                for (int d = 0; d < 4; d++) {
                    int er = r + dr[d] * (len - 1), ec = c + dc[d] * (len - 1);
                    if (er < 0 || er >= m || ec < 0 || ec >= n) continue;
                    boolean ok = true;
                    for (int k = 0; k < len; k++) {
                        if (grid[r + dr[d] * k][c + dc[d] * k] != word.charAt(k)) { ok = false; break; }
                    }
                    if (ok) { totalKata++; totalPoin += pts[d]; }
                }
            }
        }

        System.out.println("Total Kata: " + totalKata);
        System.out.println("Total Poin: " + totalPoin);
        System.out.println("Selamat! Kamu mendapatkan hadiah sebesar Rp" + (totalPoin * 10000) + ".");
    }
}`
  },
  {
    id: "uap_easy_6",
    level: "Easy",
    number: 6,
    title: "Muel Suka ASD (HashMap & Enkripsi)",
    summary: "Implementasi HashMap kapasitas n dengan hash (jumlah ASCII % n), enkripsi geser +1, dekripsi -1, dan perintah put/get/read/index.",
    description: "Buat HashMap berkapasitas n yang menyimpan pasangan username & password:\n- Hash: jumlah nilai ASCII seluruh karakter username % n.\n- Enkripsi password: geser tiap karakter +1 (decrypt: -1).\n- put <u> <p>: simpan jika index belum terisi dan Map belum penuh; jika tabrakan/penuh, abaikan.\n- get <u>: tampilkan password terenkripsi (\"null\" jika tidak ada).\n- read <u>: tampilkan password asli terdekripsi (\"null\" jika tidak ada).\n- index <u>: tampilkan index hash tersimpan (-1 jika tidak ditemukan).",
    inputFormat: "Baris 1: n (kapasitas HashMap)\nBaris 2: t (jumlah operasi)\nt baris perintah: put/get/read/index",
    outputFormat: "Output sesuai perintah get, read, dan index.",
    constraints: "Jika collision atau Map penuh, abaikan tanpa output.",
    examples: [
      { input: "3\n4\nput muel besokajalah\nget muel\nindex muel\nread muel", output: "cftplbkbmbj\n0\nbesokajalah", explanation: "ASCII(\"muel\") = 435 → 435 % 3 = 0. Disimpan terenkripsi +1 per karakter." }
    ],
    rubric: [
      { label: "Fungsi hash jumlah ASCII karakter % kapasitas n", weight: 25, rules: [[["charAt", ""]], [["%\\s*n|%\\s*cap|%\\s*size|%\\s*keys\\.length", "i"]]], tip: "Jumlahkan seluruh nilai (int) charAt(i) pada username, lalu % n." },
      { label: "Method encrypt (+1) dan decrypt (-1)", weight: 20, rules: [[["encrypt", ""]], [["decrypt", ""]]], tip: "Implementasikan method encrypt (char + 1) dan decrypt (char - 1)." },
      { label: "Penanganan collision / Map penuh pada put", weight: 25, rules: [[["!=\\s*null|==\\s*null", ""]], [["put", ""]]], tip: "Saat put, hanya simpan jika slot index masih null (kosong)." },
      { label: "Operasi get, read, index dengan fallback null / -1", weight: 30, rules: [[["\"null\"", ""]], [["-1", ""]], [["read", ""]], [["index", ""]]], tip: "Cetak 'null' untuk get/read dan -1 untuk index jika key tidak ditemukan." }
    ],
    solutionJava: `import java.util.Scanner;

public class MuelHashMap {
    static String encrypt(String val) {
        StringBuilder enc = new StringBuilder();
        for (int i = 0; i < val.length(); i++) enc.append((char) (val.charAt(i) + 1));
        return enc.toString();
    }

    static String decrypt(String val) {
        StringBuilder dec = new StringBuilder();
        for (int i = 0; i < val.length(); i++) dec.append((char) (val.charAt(i) - 1));
        return dec.toString();
    }

    static int hash(String key, int cap) {
        int sum = 0;
        for (int i = 0; i < key.length(); i++) sum += (int) key.charAt(i);
        return sum % cap;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), t = sc.nextInt(), count = 0;
        String[] keys = new String[n], vals = new String[n];

        for (int i = 0; i < t; i++) {
            String cmd = sc.next();
            if (cmd.equals("put")) {
                String u = sc.next(), p = sc.next();
                int idx = hash(u, n);
                if (count < n && keys[idx] == null) { keys[idx] = u; vals[idx] = encrypt(p); count++; }
            } else if (cmd.equals("get")) {
                String u = sc.next();
                int idx = hash(u, n);
                System.out.println(u.equals(keys[idx]) ? vals[idx] : "null");
            } else if (cmd.equals("read")) {
                String u = sc.next();
                int idx = hash(u, n);
                System.out.println(u.equals(keys[idx]) ? decrypt(vals[idx]) : "null");
            } else if (cmd.equals("index")) {
                String u = sc.next();
                int idx = hash(u, n);
                System.out.println(u.equals(keys[idx]) ? idx : -1);
            }
        }
    }
}`
  },
  {
    id: "uap_easy_7",
    level: "Easy",
    number: 7,
    title: "The Shadow's Edge",
    summary: "Gunakan Class & Object serta jarak Euclidean (Math.sqrt) untuk mengecek polisi mana yang tiba ke koordinat Shadow dalam waktu ≤ T.",
    description: "Shadow berada di koordinat (X, Y) selama T detik. Terdapat N polisi masing-masing dengan nama, koordinat (Xi, Yi), dan kecepatan Vi m/s. Gunakan Class & Object dan rumus jarak Euclidean d = √((x₂-x₁)² + (y₂-y₁)²) untuk menentukan polisi yang berhasil tiba (waktu tempuh = d / Vi ≤ T).",
    inputFormat: "Baris 1: X Y\nBaris 2: T\nBaris 3: N\nN baris: <nama> Xi Yi Vi",
    outputFormat: "Berhasil: <nama> berhasil mencapai Shadow dalam waktu <2 desimal> detik.\nGagal total: Misi gagal, tim kehilangan jejak Shadow.",
    constraints: "Wajib menggunakan Class & Object, Math.sqrt, dan 2 angka di belakang koma.",
    examples: [
      { input: "75 50\n40\n3\nWong 35 20 2\nGuo 15 10 2\nMeng -125 50 4", output: "Wong berhasil mencapai Shadow dalam waktu 25.00 detik.\nGuo berhasil mencapai Shadow dalam waktu 36.06 detik.", explanation: "Wong: t=25.00 ≤ 40; Guo: t=36.06 ≤ 40; Meng: t=50 > 40." }
    ],
    rubric: [
      { label: "Menerapkan Class dan Object (misal class Polisi)", weight: 25, rules: [[["class\\s+\\w+", ""]], [["new\\s+\\w+\\s*\\(", ""]]], tip: "Buat class khusus (misal class Polisi) dan instansiasi dengan 'new'." },
      { label: "Perhitungan jarak Euclidean menggunakan Math.sqrt", weight: 25, rules: [[["Math\\.sqrt", ""]]], tip: "Gunakan Math.sqrt(dx*dx + dy*dy)." },
      { label: "Pengecekan waktu tempuh <= T", weight: 20, rules: [[["<=", ""]]], tip: "Cek apakah (jarak / kecepatan) <= T." },
      { label: "Format desimal 2 angka di belakang koma (%.2f)", weight: 15, rules: [[["%\\.2f|printf|String\\.format", ""]]], tip: "Gunakan printf / String.format(\"%.2f\", waktu)." },
      { label: "Penanganan kasus gagal total ('Misi gagal...')", weight: 15, rules: [[["Misi gagal", ""]]], tip: "Cetak 'Misi gagal, tim kehilangan jejak Shadow.' jika tidak ada yang berhasil." }
    ],
    solutionJava: `import java.util.Locale;
import java.util.Scanner;

class Polisi {
    String nama;
    int x, y, v;
    Polisi(String nama, int x, int y, int v) { this.nama = nama; this.x = x; this.y = y; this.v = v; }
    double waktuTempuh(int tx, int ty) {
        double dx = tx - x, dy = ty - y;
        return Math.sqrt(dx * dx + dy * dy) / v;
    }
}

public class ShadowsEdge {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt(), y = sc.nextInt(), t = sc.nextInt(), n = sc.nextInt();
        boolean ok = false;
        for (int i = 0; i < n; i++) {
            Polisi p = new Polisi(sc.next(), sc.nextInt(), sc.nextInt(), sc.nextInt());
            double w = p.waktuTempuh(x, y);
            if (w <= t) {
                ok = true;
                System.out.printf(Locale.US, "%s berhasil mencapai Shadow dalam waktu %.2f detik.%n", p.nama, w);
            }
        }
        if (!ok) System.out.println("Misi gagal, tim kehilangan jejak Shadow.");
    }
}`
  },

  // ==================== MEDIUM (8 - 13) ====================
  {
    id: "uap_med_1",
    level: "Medium",
    number: 8,
    title: "Medium 1 · Simulasi Pertarungan Pokemon Kota Kalos",
    summary: "OOP Hero & Arena: buff elemen (case-insensitive), turn-based attack, Critical Hit kelipatan turn 3 (Atk×1.5 - Def), dan cek kematian langsung.",
    description: "Buat sistem simulasi pertarungan dua Pokemon (Hero) pada sebuah Arena:\n- Arena Buff: jika Element Hero sama dengan ElementBuff Arena (case-insensitive), Atk += BonusAtk & Def += BonusDef.\n- Turn-based: Pokemon 1 serang → cek HP Pokemon 2 (jika <= 0 langsung STOP!) → Pokemon 2 balas → cek HP Pokemon 1.\n- Basic Attack: max(0, Atk - DefMusuh).\n- Critical Hit (tiap turn kelipatan 3): max(0, (Atk × 1.5) - DefMusuh).",
    inputFormat: "Baris 1: <Nama1> <HP1> <Atk1> <Def1> <Elemen1>\nBaris 2: <Nama2> <HP2> <Atk2> <Def2> <Elemen2>\nBaris 3: <NamaArena> <ElemenBuff> <BonusAtk> <BonusDef>",
    outputFormat: "BATTLE START, pengumuman buff, log Turn & CRITICAL HIT, hingga Pemenang: <Nama>.",
    constraints: "Output damage dalam double. Jika damage negatif, anggap 0.",
    examples: [
      { input: "Charizard 500 50 10 Api\nBlastoise 500 40 40 Air\nKawah Api 20 10", output: "BATTLE START\nCharizard diperkuat Arena! (+20 Atk, +10 Def)\n... Pemenang: Charizard", explanation: "Charizard mendapat buff (+20 Atk, +10 Def) sehingga menang pada Turn 12." }
    ],
    rubric: [
      { label: "Desain Class Hero & Arena (OOP)", weight: 25, rules: [[["class\\s+Hero|class\\s+Pokemon", "i"]], [["class\\s+Arena", "i"]]], tip: "Pisahkan entitas menjadi class Hero/Pokemon dan class Arena." },
      { label: "Buff Arena (equalsIgnoreCase)", weight: 20, rules: [[["equalsIgnoreCase", "i"]]], tip: "Gunakan equalsIgnoreCase untuk mencocokkan Element dengan ElementBuff Arena." },
      { label: "Critical Hit setiap kelipatan 3 (turn % 3 == 0) × 1.5", weight: 25, rules: [[["%\\s*3\\s*==\\s*0", ""]], [["1\\.5", ""]]], tip: "Cek (turn % 3 == 0) untuk Critical Hit dengan pengali 1.5." },
      { label: "Clamp damage >= 0 dan cek HP <= 0 di tengah turn", weight: 15, rules: [[["Math\\.max|<=\\s*0", ""]]], tip: "Pastikan damage minimal 0 dan langsung stop jika Pokemon 2 mati sebelum membalas." },
      { label: "Format output BATTLE START, CRITICAL HIT!, Pemenang", weight: 15, rules: [[["BATTLE START", ""]], [["CRITICAL HIT", ""]], [["Pemenang", ""]]], tip: "Cetak BATTLE START, CRITICAL HIT!, dan Pemenang: <Nama>." }
    ],
    solutionJava: `import java.util.Scanner;

class Hero {
    String name, element;
    double hp, atk, def;
    Hero(String name, double hp, double atk, double def, String element) {
        this.name = name; this.hp = hp; this.atk = atk; this.def = def; this.element = element;
    }
    double attack(Hero target, boolean crit) {
        double dmg = Math.max(0.0, (crit ? atk * 1.5 : atk) - target.def);
        target.hp = Math.max(0.0, target.hp - dmg);
        return dmg;
    }
}

class Arena {
    String name, elementBuff;
    double bonusAtk, bonusDef;
    Arena(String name, String elementBuff, double bonusAtk, double bonusDef) {
        this.name = name; this.elementBuff = elementBuff; this.bonusAtk = bonusAtk; this.bonusDef = bonusDef;
    }
    void applyBuff(Hero h) {
        if (h.element.equalsIgnoreCase(elementBuff)) {
            h.atk += bonusAtk; h.def += bonusDef;
            System.out.println(h.name + " diperkuat Arena! (+" + (int) bonusAtk + " Atk, +" + (int) bonusDef + " Def)");
        }
    }
}

public class KotaKalos {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hero p1 = new Hero(sc.next(), sc.nextDouble(), sc.nextDouble(), sc.nextDouble(), sc.next());
        Hero p2 = new Hero(sc.next(), sc.nextDouble(), sc.nextDouble(), sc.nextDouble(), sc.next());
        Arena arena = new Arena(sc.next(), sc.next(), sc.nextDouble(), sc.nextDouble());

        System.out.println("BATTLE START");
        arena.applyBuff(p1);
        arena.applyBuff(p2);

        int turn = 1;
        while (p1.hp > 0 && p2.hp > 0) {
            System.out.println("Turn " + turn + ":");
            boolean crit = (turn % 3 == 0);
            if (crit) System.out.println(">>> " + p1.name + " mengeluarkan CRITICAL HIT!");
            double d1 = p1.attack(p2, crit);
            System.out.println(p1.name + " menyerang " + p2.name + " dengan damage: " + d1 + " dan sisa HP " + p2.name + ": " + (int) p2.hp);
            if (p2.hp <= 0) break;

            if (crit) System.out.println(">>> " + p2.name + " mengeluarkan CRITICAL HIT!");
            double d2 = p2.attack(p1, crit);
            System.out.println(p2.name + " menyerang " + p1.name + " dengan damage: " + d2 + " dan sisa HP " + p1.name + ": " + (int) p1.hp);
            turn++;
        }
        System.out.println("Pemenang: " + (p1.hp > 0 ? p1.name : p2.name));
    }
}`
  },
  {
    id: "uap_med_2",
    level: "Medium",
    number: 9,
    title: "Medium 2 · The Final Brewing Trial (Potion)",
    summary: "Encapsulation class Potion: 3 atribut private, 5 ritual (addCrystal bonus tiap kelipatan 3), clamp 0–100 tiap ritual, dan final penalty toxicity > 80.",
    description: "Buat kelas Potion dengan 3 atribut private: powerLevel (0), toxicity (0), crystalCount (0). Jalankan N instruksi:\n- addHerb: power +5, toxicity +1\n- addCrystal: power +10, toxicity +3; setiap crystalCount kelipatan 3 → bonus power +5, toxicity +2\n- purify: toxicity -5\n- catalyze: power +20, toxicity +10\n- distill: power -10, toxicity -10\nSetiap selesai 1 ritual, clamp powerLevel & toxicity ke [0, 100]. Di akhir, jika toxicity > 80 → powerLevel /= 2.",
    inputFormat: "Baris 1: N\nN baris berikutnya: nama instruksi",
    outputFormat: "Final Power: <nilai>\nFinal Toxicity: <nilai>",
    constraints: "Semua atribut WAJIB private dan dimodifikasi melalui method (encapsulation).",
    examples: [
      { input: "5\naddHerb\naddCrystal\naddCrystal\naddCrystal\npurify", output: "Final Power: 40\nFinal Toxicity: 7", explanation: "addCrystal ke-3 memicu bonus +5 power & +2 toxicity, lalu purify -5 toxicity." }
    ],
    rubric: [
      { label: "Class Potion dengan atribut private", weight: 25, rules: [[["class\\s+Potion", ""]], [["private\\s+int", ""]]], tip: "Deklarasikan powerLevel, toxicity, crystalCount sebagai private." },
      { label: "5 method ritual & bonus addCrystal kelipatan 3", weight: 30, rules: [[["addHerb", ""]], [["addCrystal", ""]], [["purify", ""]], [["catalyze", ""]], [["distill", ""]], [["%\\s*3\\s*==\\s*0", ""]]], tip: "Implementasikan ke-5 ritual dan cek crystalCount % 3 == 0." },
      { label: "Clamping nilai ke rentang [0, 100]", weight: 20, rules: [[["100", ""]], [["<\\s*0|Math\\.max", ""]]], tip: "Clamp nilai antara 0 dan 100 setelah setiap ritual." },
      { label: "Penalti akhir jika toxicity > 80 (powerLevel / 2)", weight: 15, rules: [[["\\>\\s*80", ""]], [["\\/\\s*=?\\s*2", ""]]], tip: "Cek if (toxicity > 80) powerLevel /= 2 di akhir." },
      { label: "Format output Final Power & Final Toxicity", weight: 10, rules: [[["Final Power:", ""]], [["Final Toxicity:", ""]]], tip: "Cetak 'Final Power: ...' dan 'Final Toxicity: ...'." }
    ],
    solutionJava: `import java.util.Scanner;

class Potion {
    private int powerLevel = 0, toxicity = 0, crystalCount = 0;

    private void clamp() {
        powerLevel = Math.max(0, Math.min(100, powerLevel));
        toxicity = Math.max(0, Math.min(100, toxicity));
    }

    public void addHerb() { powerLevel += 5; toxicity += 1; clamp(); }
    public void addCrystal() {
        powerLevel += 10; toxicity += 3; crystalCount++;
        if (crystalCount % 3 == 0) { powerLevel += 5; toxicity += 2; }
        clamp();
    }
    public void purify() { toxicity -= 5; clamp(); }
    public void catalyze() { powerLevel += 20; toxicity += 10; clamp(); }
    public void distill() { powerLevel -= 10; toxicity -= 10; clamp(); }
    public void finalizeTrial() { if (toxicity > 80) powerLevel /= 2; }
    public int getPowerLevel() { return powerLevel; }
    public int getToxicity() { return toxicity; }
}

public class BrewingTrial {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Potion p = new Potion();
        for (int i = 0; i < n; i++) {
            String cmd = sc.next();
            if (cmd.equals("addHerb")) p.addHerb();
            else if (cmd.equals("addCrystal")) p.addCrystal();
            else if (cmd.equals("purify")) p.purify();
            else if (cmd.equals("catalyze")) p.catalyze();
            else if (cmd.equals("distill")) p.distill();
        }
        p.finalizeTrial();
        System.out.println("Final Power: " + p.getPowerLevel());
        System.out.println("Final Toxicity: " + p.getToxicity());
    }
}`
  },
  {
    id: "uap_med_3",
    level: "Medium",
    number: 10,
    title: "Medium 3 · Sistem Tumbler KRL PT KIA",
    summary: "Evaluasi petugas dengan 3 hari kerja, laporan tumbler Tipe A (genap), B (ganjil), C (tepat 1 petugas), dan pemecatan langsung jika warning > 2.",
    description: "Setiap petugas memiliki 3 hari bertugas. Saat laporan kehilangan tumbler diproses pada suatu hari, hitung jumlah petugas AKTIF (belum dipecat) yang bertugas di hari itu:\n- Tipe A: semua petugas aktif hari itu kena warning jika jumlahnya GENAP.\n- Tipe B: kena warning jika jumlahnya GANJIL.\n- Tipe C: jika tepat 1 petugas aktif hari itu, ia kena warning.\nJika warning > 2 → dipecat seketika dan tidak dihitung di laporan berikutnya.",
    inputFormat: "Baris 1: banyak karyawan\nData tiap karyawan: <Nama> <h1 h2 h3>\nLalu banyak tumbler M, diikuti M baris: <NamaTumbler> <Tipe A/B/C> <Hari 1-7>",
    outputFormat: "=== Karyawan Bertahan ===\n=== Karyawan Dipecat ===",
    constraints: "Pemecatan berlaku seketika untuk laporan berikutnya.",
    examples: [
      { input: "3\nAndi 1 2 3\nBudi 1 2 4\nCaca 1 5 6\n5\nTumbler1 A 1\nTumbler2 A 2\nTumbler3 B 2\nTumbler4 C 3\nTumbler5 C 3", output: "=== Karyawan Bertahan ===\nBudi (warning: 1)\nCaca (warning: 0)\n=== Karyawan Dipecat ===\nAndi (warning: 3)", explanation: "Andi terkena 3 warning (> 2) sehingga dipecat." }
    ],
    rubric: [
      { label: "Struktur data Petugas (3 hari kerja, warning, status dipecat)", weight: 25, rules: [[["class\\s+\\w+", ""]], [["warning", "i"]]], tip: "Buat class Petugas menyimpan 3 hari kerja, warning, dan status dipecat." },
      { label: "Hitung petugas aktif yang bertugas pada hari laporan", weight: 25, rules: [[["!.*fired|!.*dipecat|aktif", "i"]]], tip: "Hanya hitung petugas yang belum dipecat pada hari laporan." },
      { label: "Aturan Tipe A (genap), Tipe B (ganjil), Tipe C (== 1)", weight: 25, rules: [[["%\\s*2\\s*==\\s*0", ""]], [["%\\s*2\\s*!=\\s*0|%\\s*2\\s*==\\s*1", ""]], [["==\\s*1", ""]]], tip: "Terapkan aturan genap (A), ganjil (B), dan == 1 (C)." },
      { label: "Pemecatan seketika saat warning > 2", weight: 15, rules: [[["\\>\\s*2|\\>=\\s*3", ""]]], tip: "Tandai dipecat segera setelah warning > 2." },
      { label: "Format output Karyawan Bertahan & Dipecat", weight: 10, rules: [[["Karyawan Bertahan", ""]], [["Karyawan Dipecat", ""]]], tip: "Cetak bagian Karyawan Bertahan dan Karyawan Dipecat." }
    ],
    solutionJava: `import java.util.*;

class Petugas {
    String nama;
    int[] hari = new int[3];
    int warning = 0;
    boolean dipecat = false;
    Petugas(String nama, int h1, int h2, int h3) { this.nama = nama; hari[0]=h1; hari[1]=h2; hari[2]=h3; }
    boolean bekerjaPada(int h) { return !dipecat && (hari[0]==h || hari[1]==h || hari[2]==h); }
}

public class TumblerKRL {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Petugas> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(new Petugas(sc.next(), sc.nextInt(), sc.nextInt(), sc.nextInt()));

        int m = sc.nextInt();
        for (int i = 0; i < m; i++) {
            sc.next();
            String tipe = sc.next();
            int hari = sc.nextInt();

            List<Petugas> aktif = new ArrayList<>();
            for (Petugas p : list) if (p.bekerjaPada(hari)) aktif.add(p);

            int j = aktif.size();
            boolean kena = (tipe.equals("A") && j > 0 && j % 2 == 0) || (tipe.equals("B") && j % 2 != 0) || (tipe.equals("C") && j == 1);
            if (kena) {
                for (Petugas p : aktif) {
                    p.warning++;
                    if (p.warning > 2) p.dipecat = true;
                }
            }
        }

        System.out.println("=== Karyawan Bertahan ===");
        for (Petugas p : list) if (!p.dipecat) System.out.println(p.nama + " (warning: " + p.warning + ")");
        System.out.println("=== Karyawan Dipecat ===");
        for (Petugas p : list) if (p.dipecat) System.out.println(p.nama + " (warning: " + p.warning + ")");
    }
}`
  },
  {
    id: "uap_med_4",
    level: "Medium",
    number: 11,
    title: "Medium 4 · Weird Plant Growth Simulator",
    summary: "OOP Mood, WeirdPlant, Main: exposeToSun (+5/jam, clamp 0-100), grow (sunlightLoss = 3×growthAmount), dan updateMood otomatis.",
    description: "Buat program simulasi tanaman WeirdPlant dengan class Mood, WeirdPlant, dan Main:\n- Awal: sunlight=0, growth=0, mood=Droopy.\n- Menu 1 (hours): sunlight += hours×5 (clamp 0–100) + updateMood().\n- Menu 2: grow() menambah growth sesuai mood (Droopy=1, Okay=3, Thriving=5) dan mengurangi sunlight sebesar 3×growthAmount (min 0) + updateMood().\n- Menu 3: status(). Menu 4: keluar.\nRentang Mood: 0–49 Droopy, 50–79 Okay, 80–100 Thriving.",
    inputFormat: "Baris 1: <nama tanaman>\nDiikuti pilihan menu 1–4 (menu 1 diikuti jam)",
    outputFormat: "Pesan aksi Expose/Grow/Status sesuai format hingga input 4.",
    constraints: "Wajib menggunakan class Mood, WeirdPlant, Main dan method exposeToSun, grow, status, updateMood.",
    examples: [
      { input: "BungaKosmik\n1 10\n1 10\n2\n2\n3\n4", output: "Growth: 10, Sunlight: 70, Mood: Okay", explanation: "Sunlight 0→50(Okay)→100(Thriving). Grow 2x (-15 sunlight/grow) → 70 (Okay)." }
    ],
    rubric: [
      { label: "Membuat class Mood, WeirdPlant, dan Main", weight: 25, rules: [[["class\\s+Mood", ""]], [["class\\s+WeirdPlant", ""]], [["class\\s+Main", ""]]], tip: "Buat 3 class: Mood, WeirdPlant, dan Main." },
      { label: "Method exposeToSun, grow, status, dan updateMood", weight: 30, rules: [[["exposeToSun", ""]], [["grow", ""]], [["status", ""]], [["updateMood", ""]]], tip: "Gunakan nama method persis: exposeToSun, grow, status, updateMood." },
      { label: "Rentang Mood (Droopy, Okay, Thriving)", weight: 25, rules: [[["Droopy", ""]], [["Okay", ""]], [["Thriving", ""]]], tip: "Atur Droopy (0-49), Okay (50-79), Thriving (80-100)." },
      { label: "Loop menu 1-4 berhenti saat input 4", weight: 20, rules: [[["while", ""]], [["4", ""]]], tip: "Baca menu 1-4 dalam loop dan keluar saat input == 4." }
    ],
    solutionJava: `import java.util.Scanner;

class Mood {
    String name;
    int growthAmount;
    Mood(String name, int growthAmount) { this.name = name; this.growthAmount = growthAmount; }
}

class WeirdPlant {
    String name;
    int growth = 0, sunlight = 0;
    Mood mood;

    WeirdPlant(String name) { this.name = name; updateMood(); }

    void updateMood() {
        if (sunlight >= 80) mood = new Mood("Thriving", 5);
        else if (sunlight >= 50) mood = new Mood("Okay", 3);
        else mood = new Mood("Droopy", 1);
    }

    void exposeToSun(int hours) {
        sunlight = Math.max(0, Math.min(100, sunlight + hours * 5));
        updateMood();
        System.out.println("Tanaman terkena sinar matahari selama " + hours + " jam.");
    }

    void grow() {
        int amt = mood.growthAmount, loss = 3 * amt;
        growth += amt;
        sunlight = Math.max(0, sunlight - loss);
        updateMood();
        System.out.println("Tanaman tumbuh sebanyak " + amt + " poin!");
        System.out.println("Cahaya matahari berkurang sebanyak " + loss + " poin.");
    }

    void status() {
        System.out.println("=================================");
        System.out.println("Nama Tanaman   : " + name);
        System.out.println("Pertumbuhan    : " + growth);
        System.out.println("Cahaya Matahari: " + sunlight);
        System.out.println("Mood Tanaman   : " + mood.name);
        System.out.println("=================================");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        WeirdPlant plant = new WeirdPlant(sc.next());
        while (true) {
            int menu = sc.nextInt();
            if (menu == 1) plant.exposeToSun(sc.nextInt());
            else if (menu == 2) plant.grow();
            else if (menu == 3) plant.status();
            else if (menu == 4) break;
        }
    }
}`
  },
  {
    id: "uap_med_5",
    level: "Medium",
    number: 12,
    title: "Medium 5 · Manajemen Pasien Dr. Gregory House",
    summary: "Encapsulation class Patient & Hospital: array of objects, addPatient, sort(criteria) (1:ID, 2:Age, 3:Priority Ascending), dan printPatients.",
    description: "Buat program manajemen rumah sakit dengan OOP & Encapsulation:\n- Class Patient: atribut private id, name, age, priority dengan Setter & Getter.\n- Class Hospital: atribut private Patient[] patients dan count, constructor(capacity), addPatient(Patient p), sort(int criteria) (1:ID, 2:Age, 3:Priority ascending), compare(a, b, criteria), dan printPatients().",
    inputFormat: "Baris 1: N (kapasitas)\nBaris 2: C (kriteria 1/2/3)\nN baris berikutnya: ID Nama Umur Prioritas",
    outputFormat: "N baris data pasien terurut: ID Nama Umur Prioritas",
    constraints: "Semua atribut WAJIB private + Getter/Setter & sorting.",
    examples: [
      { input: "3\n3\n201 Zaki 50 5\n202 Rina 22 1\n203 Doni 35 3", output: "202 Rina 22 1\n203 Doni 35 3\n201 Zaki 50 5", explanation: "Kriteria 3 mengurutkan Priority Ascending (1, 3, 5)." }
    ],
    rubric: [
      { label: "Class Patient dengan atribut private & Getter/Setter", weight: 30, rules: [[["class\\s+Patient|class\\s+Pasien", "i"]], [["private\\s+", ""]], [["get", "i"]]], tip: "Jadikan atribut Patient private dan akses lewat getter/setter." },
      { label: "Class Hospital (addPatient, sort, compare, printPatients)", weight: 35, rules: [[["class\\s+Hospital", ""]], [["addPatient", ""]], [["sort", ""]], [["compare", ""]], [["printPatients", ""]]], tip: "Implementasikan addPatient, sort, compare, dan printPatients di class Hospital." },
      { label: "Logika sorting ascending untuk 3 kriteria (1, 2, 3)", weight: 25, rules: [[["criteria\\s*==\\s*1|case\\s+1", ""]], [["criteria\\s*==\\s*2|case\\s+2", ""]], [["criteria\\s*==\\s*3|case\\s+3|getPriority", ""]]], tip: "Dukung kriteria 1 (ID), 2 (Age), dan 3 (Priority) pada method compare()." },
      { label: "Cek kapasitas array saat addPatient", weight: 10, rules: [[["length|capacity", ""]]], tip: "Pastikan addPatient mengecek count < patients.length." }
    ],
    solutionJava: `import java.util.Scanner;

class Patient {
    private int id, age, priority;
    private String name;

    public Patient(int id, String name, int age, int priority) {
        this.id = id; this.name = name; this.age = age; this.priority = priority;
    }
    public int getId() { return id; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public int getPriority() { return priority; }
    public void setId(int id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setAge(int age) { this.age = age; }
    public void setPriority(int priority) { this.priority = priority; }
}

class Hospital {
    private Patient[] patients;
    private int count = 0;

    public Hospital(int capacity) { this.patients = new Patient[capacity]; }
    public void addPatient(Patient p) { if (count < patients.length) patients[count++] = p; }

    private int compare(Patient a, Patient b, int criteria) {
        if (criteria == 1) return Integer.compare(a.getId(), b.getId());
        if (criteria == 2) return Integer.compare(a.getAge(), b.getAge());
        return Integer.compare(a.getPriority(), b.getPriority());
    }

    public void sort(int criteria) {
        for (int i = 0; i < count - 1; i++) {
            for (int j = 0; j < count - 1 - i; j++) {
                if (compare(patients[j], patients[j + 1], criteria) > 0) {
                    Patient tmp = patients[j]; patients[j] = patients[j + 1]; patients[j + 1] = tmp;
                }
            }
        }
    }

    public void printPatients() {
        for (int i = 0; i < count; i++) {
            Patient p = patients[i];
            System.out.println(p.getId() + " " + p.getName() + " " + p.getAge() + " " + p.getPriority());
        }
    }
}

public class DrHouseHospital {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), c = sc.nextInt();
        Hospital h = new Hospital(n);
        for (int i = 0; i < n; i++) h.addPatient(new Patient(sc.nextInt(), sc.next(), sc.nextInt(), sc.nextInt()));
        h.sort(c);
        h.printPatients();
    }
}`
  },
  {
    id: "uap_med_6",
    level: "Medium",
    number: 13,
    title: "Medium 6 · Doki Doki Daigaku Life (DDDL)",
    summary: "Encapsulation class Karakter (5 atribut private), aksi work/date/apologize/sleep/gift (bonus kelipatan 3), clamp 0–100, stress > 85 → affection/2.",
    description: "Buat kelas Karakter dengan 5 atribut private (awal: affection=0, stress=0, energy=100, money=50, giftCount=0):\n- work (energy≥10): energy-10, money+20, stress+2\n- date (energy≥15): energy-15, affection+20, stress+15\n- apologize (energy≥5): energy-5, stress-10, affection+1\n- sleep: energy+50, stress-2\n- gift <small/medium/premium> (energy≥5 & money≥harga): small(10,+5,+2), medium(30,+15,+2), premium(60,+30,+2), giftCount++, kelipatan 3 bonus affection+10 & stress-10.\nClamp semua status 0–100 (money >= 0). Akhir: jika stress > 85 → affection /= 2. Ending: ≥85 True Romance, ≥50 Close Friends, lainnya Forever Single.",
    inputFormat: "Baris 1: N\nN baris instruksi (work, date, apologize, sleep, gift <tipe>)",
    outputFormat: "Final Affection, Final Stress, Final Money, Final Energy, Ending: <Ending Name>",
    constraints: "Semua atribut WAJIB private dan dimodifikasi melalui method.",
    examples: [
      { input: "5\nwork\ngift small\ngift small\ngift small\nsleep", output: "Final Affection: 25\nFinal Stress: 0\nFinal Money: 40\nFinal Energy: 100\nEnding: Forever Single Ending", explanation: "gift ke-3 memicu bonus +10 affection & -10 stress, total affection=25." }
    ],
    rubric: [
      { label: "Class Karakter dengan 5 atribut private & status awal", weight: 25, rules: [[["class\\s+Karakter", ""]], [["private\\s+int", ""]], [["100", ""]], [["50", ""]]], tip: "Set status awal di Karakter: affection=0, stress=0, energy=100, money=50, giftCount=0." },
      { label: "Implementasi 5 aksi (work, date, apologize, sleep, gift)", weight: 30, rules: [[["work", ""]], [["date", ""]], [["apologize", ""]], [["sleep", ""]], [["gift", ""]]], tip: "Cek minimal energy & money sebelum mengeksekusi work/date/apologize/gift." },
      { label: "Bonus gift kelipatan 3 & tipe small/medium/premium", weight: 20, rules: [[["%\\s*3\\s*==\\s*0", ""]], [["small", ""]], [["medium", ""]], [["premium", ""]]], tip: "Tambahkan bonus affection+10, stress-10 pada giftCount % 3 == 0." },
      { label: "Final check stress > 85 & penentuan 3 Ending", weight: 25, rules: [[["\\>\\s*85", ""]], [["True Romance Ending", ""]], [["Close Friends Ending", ""]], [["Forever Single Ending", ""]]], tip: "Cek if (stress > 85) affection /= 2 sebelum menentukan Ending." }
    ],
    solutionJava: `import java.util.Scanner;

class Karakter {
    private int affection = 0, stress = 0, energy = 100, money = 50, giftCount = 0;

    private int clamp100(int v) { return Math.max(0, Math.min(100, v)); }
    private void clampAll() {
        affection = clamp100(affection);
        stress = clamp100(stress);
        energy = clamp100(energy);
        if (money < 0) money = 0;
    }

    public void work() { if (energy >= 10) { energy -= 10; money += 20; stress += 2; clampAll(); } }
    public void date() { if (energy >= 15) { energy -= 15; affection += 20; stress += 15; clampAll(); } }
    public void apologize() { if (energy >= 5) { energy -= 5; stress -= 10; affection += 1; clampAll(); } }
    public void sleep() { energy += 50; stress -= 2; clampAll(); }

    public void gift(String type) {
        int price = 0, addAff = 0;
        if (type.equals("small")) { price = 10; addAff = 5; }
        else if (type.equals("medium")) { price = 30; addAff = 15; }
        else if (type.equals("premium")) { price = 60; addAff = 30; }
        else return;

        if (energy >= 5 && money >= price) {
            energy -= 5; money -= price; affection += addAff; stress += 2; giftCount++;
            if (giftCount % 3 == 0) { affection += 10; stress -= 10; }
            clampAll();
        }
    }

    public void finalizeEnding() { if (stress > 85) affection /= 2; }
    public String getEnding() {
        if (affection >= 85) return "True Romance Ending";
        if (affection >= 50) return "Close Friends Ending";
        return "Forever Single Ending";
    }
    public void printStatus() {
        System.out.println("Final Affection: " + affection);
        System.out.println("Final Stress: " + stress);
        System.out.println("Final Money: " + money);
        System.out.println("Final Energy: " + energy);
        System.out.println("Ending: " + getEnding());
    }
}

public class DokiDokiLife {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Karakter k = new Karakter();
        for (int i = 0; i < n; i++) {
            String cmd = sc.next();
            if (cmd.equals("work")) k.work();
            else if (cmd.equals("date")) k.date();
            else if (cmd.equals("apologize")) k.apologize();
            else if (cmd.equals("sleep")) k.sleep();
            else if (cmd.equals("gift")) k.gift(sc.next());
        }
        k.finalizeEnding();
        k.printStatus();
    }
}`
  }
];
