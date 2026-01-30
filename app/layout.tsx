import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ICodeThis - Compartilhe Seus Projetos, Descubra Novos Lançamentos!",
  description: "Uma plataforma comunitária para criadores mostrarem seus aplicativos, ferramentas de IA, produtos SaaS e projetos criativos. Lançamentos autênticos, construtores reais, feedback genuíno.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${outfit.className} antialiased`}
      >
        <header className="text-center py-6">ICodeThis</header>
        {children}
        <footer>2026 ICodeThis</footer>
      </body>
    </html>
  );
}
