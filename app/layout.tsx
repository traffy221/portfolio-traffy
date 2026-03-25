import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: 'swap',
  adjustFontFallback: false,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: 'swap',
  adjustFontFallback: false,
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Papa Daouda NDIAYE - Architecte Logiciel Premium",
  description: "Consultant Ingénieur Digital. Je construis des architectures numériques scalables et transforme la logique en performance.",
  keywords: ["Papa Daouda NDIAYE", "Architecte Logiciel", "Développeur Full Stack", "Next.js", "Consultant Digital"],
  authors: [{ name: "Papa Daouda NDIAYE" }],
  creator: "Papa Daouda NDIAYE",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Papa Daouda NDIAYE - Architecte Logiciel Premium",
    description: "Je construis des architectures numériques scalables. De l'API Bëgg Lire au SEO de Ghost Production.",
    siteName: "Papa Daouda NDIAYE Portfolio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${plusJakartaSans.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <body className="bg-stone-50 text-zinc-800 antialiased font-body selection:bg-rose-200/50 selection:text-zinc-900 cursor-none">
        {/* Hidden form for Netlify Forms detection (bot can't see React-rendered forms) */}
        <form name="contact" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="contact" />
          <input name="bot-field" />
          <input name="name" />
          <input name="email" />
          <input name="subject" />
          <textarea name="message"></textarea>
        </form>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
