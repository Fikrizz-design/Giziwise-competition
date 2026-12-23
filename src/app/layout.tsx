import "./globals.css";
import type { Metadata, Viewport } from "next";
import Shell from "../components/shell";

export const metadata: Metadata = {
  title: "GiziWise AI",
  description: "Asisten gizi untuk makanan sehari-hari Indonesia",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.png", apple: "/icons/apple-touch-icon.png" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FFF4E4" };

const themeScript = '// pasang tema sebelum render supaya tidak berkedip\n      try{var t=localStorage.getItem("gw_theme")||"light";if(t==="glass")document.documentElement.classList.add("glass");var d=t==="dark"||t==="glass"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark")}catch(e){}';
const bootStyle = '#boot{position:fixed;inset:0;z-index:99;background:#FF6448}\n      html.dark #boot{background:#160F25}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: bootStyle }} />
      </head>
      <body>
        <div id="boot" />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
