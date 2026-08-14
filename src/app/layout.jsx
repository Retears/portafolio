import { Inter, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata = {
  title: "Linda Pelech | Desarrolladora Web",
  description: "Portfolio profesional de Linda Pelech, desarrolladora de aplicaciones web.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSerif.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        
          {children}
        

      </body>
    </html>
  );
}
