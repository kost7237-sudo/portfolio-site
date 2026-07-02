import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ЛИГА Логистик — перевозка сложных и негабаритных грузов",
  description:
    "Современные логистические решения для негабаритных, тяжеловесных и проектных перевозок по России.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
