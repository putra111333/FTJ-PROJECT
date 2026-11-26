import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mengenal Wonosobo: Negeri di Atas Awan",
  description:
    "Kabupaten di dataran tinggi Jawa Tengah yang memadukan panorama pegunungan Dieng, kekayaan kuliner hangat khas lereng gunung, serta tradisi seni budaya turun-temurun.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="relative min-h-screen overflow-x-hidden bg-[#fbf5f0] text-[#051f20] antialiased">
        {/* Lightweight GPU-composited moving Gradient 01 layer */}
        <div
          aria-hidden="true"
          className="bg-gradient-01-animated pointer-events-none fixed -inset-12 -z-10"
        />
        {children}
      </body>
    </html>
  );
}
