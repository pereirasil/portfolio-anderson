import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Cursor from "../components/Cursor";
import BackgroundAnimated from "../components/BackgroundAnimated";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-pereira.vercel.app"),
  title: "Anderson Pereira da Silva | Desenvolvedor Full Stack",
  description: "Portfólio de Anderson Pereira da Silva, desenvolvedor Full Stack com experiência em aplicações web, mobile, APIs e soluções backend.",
  openGraph: {
    title: "Anderson Pereira da Silva | Desenvolvedor Full Stack",
    description: "Projetos, experiência profissional e trajetória em desenvolvimento de software.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.className}>
      <body className="antialiased relative">
        <BackgroundAnimated />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
