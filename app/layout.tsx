import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GiziWise AI",
  description: "Asisten gizi berbasis AI untuk makanan sehari-hari Indonesia: foto makanan, hitung kalori, rencana makan hemat.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.png", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "GiziWise" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FFF4E4" };

// pasang tema sebelum render agar tidak berkedip
const THEME = `try{var z=JSON.parse(localStorage.getItem("gw_scale")||"100");document.documentElement.style.fontSize=z+"%";var t=localStorage.getItem("gw_theme")||"light",h=document.documentElement;if(t==="glass")h.classList.add("glass");if(t==="dark"||t==="glass"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches))h.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
