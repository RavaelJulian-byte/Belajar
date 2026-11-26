import "./globals.css";

export const metadata = {
  title: "Bank Soal Kuliah - Platform Latihan Ujian & Diktat Akademik",
  description: "Platform Latihan Ujian Terpadu & Diktat Akademik Multi-Mata Kuliah dengan Pembahasan Mendalam",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0d0e12",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
