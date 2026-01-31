import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  // MARCA TRADUCIDA A TURCO:
  // "Twin Talk" -> "İkiz Sohbet"
  title: "İkiz Sohbet™ | Fotoğraflarınızı Çekim Yapmadan İçeriğe Dönüştürün",
  
  description: "Yüzsüz içerik üreticileri için yapay zeka destekli içerik sistemi. Fotoğraflarınızı podcast tarzı konuşan içeriklere dönüştürün.",

  // LOGO
  icons: {
    icon: '/images/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}