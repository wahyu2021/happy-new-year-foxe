import type { Metadata } from "next";
import { Cinzel, Quicksand } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "700"],
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Happy New Year 2026 | A Special Wish For You",
  description: "Sebuah ucapan spesial untuk menyambut tahun baru 2026. Make a wish and let the magic happen.",
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: "Happy New Year 2026 - Special Wish",
    description: "Kirim harapan dan impianmu untuk tahun 2026 di sini.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${quicksand.className} ${cinzel.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
