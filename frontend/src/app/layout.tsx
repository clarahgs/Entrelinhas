import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import Header from "@/componentes/Header/Header";
import Footer from "@/componentes/Footer/Footer";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Entrelinhas",
  description: "Seu diário pessoal de leitura.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={serif.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
