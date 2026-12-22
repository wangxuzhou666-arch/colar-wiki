import "./globals.css";
import { Archivo, Bangers, Shantell_Sans } from "next/font/google";

// 构建时下载并自托管，访问时不依赖 Google Fonts（国内也能正常加载）。
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers", display: "swap" });
const shantell = Shantell_Sans({ subsets: ["latin"], weight: "500", variable: "--font-shantell", display: "swap" });

export const metadata = {
  title: "Colar Wang",
  description:
    "Colar Wang builds AI products. Co-founder of Tela and graduate student in Systems Engineering at the University of Pennsylvania.",
  metadataBase: new URL("https://colar.workplay.pro"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${bangers.variable} ${shantell.variable}`}>
      <head>
        <meta name="color-scheme" content="light only" />
      </head>
      <body>{children}</body>
    </html>
  );
}
