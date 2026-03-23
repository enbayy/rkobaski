import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "RKO Tasarım | Oyun Kartı ve Ambalaj Kutu Tasarımı",
  description:
    "RKO Tasarım ile oyun kartı ve ambalaj kutu tasarımı taleplerinizi ölçü ve baskı detaylarıyla profesyonel şekilde iletin.",
  icons: {
    icon: "/rkologo.png",
    apple: "/rkologo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        {children}
        <Footer />
      </body>
    </html>
  );
}
