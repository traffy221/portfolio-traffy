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
  title: "Papa Daouda NDIAYE — Développeur Full-Stack · Next.js · Node.js · SaaS",
  description: "Développeur Full-Stack spécialisé en Next.js, React, Node.js, TypeScript et PostgreSQL. Conception de plateformes SaaS multi-tenant, API REST et systèmes temps réel. Basé à Thiès, Sénégal.",
  keywords: ["Papa Daouda NDIAYE", "Développeur Full-Stack", "Next.js", "Node.js", "SaaS", "Multi-tenant", "React", "TypeScript", "PostgreSQL", "Supabase", "Sénégal"],
  authors: [{ name: "Papa Daouda NDIAYE" }],
  creator: "Papa Daouda NDIAYE",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Papa Daouda NDIAYE — Développeur Full-Stack · Next.js · Node.js · SaaS",
    description: "Développeur Full-Stack spécialisé en conception de plateformes SaaS multi-tenant, API REST et systèmes temps réel. Next.js, Node.js, TypeScript, PostgreSQL.",
    siteName: "Papa Daouda NDIAYE Portfolio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050508",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${plusJakartaSans.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Papa Daouda NDIAYE',
              jobTitle: 'Développeur Full-Stack',
              url: 'https://traffy-portfolio.netlify.app',
              email: 'daouda.papan@gmail.com',
              telephone: '+221777443392',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Thiès',
                addressCountry: 'SN'
              },
              sameAs: [
                'https://github.com/traffy221',
                'https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/'
              ],
              knowsAbout: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'SaaS', 'Multi-tenant Architecture']
            })
          }}
        />
      </head>
      <body className="bg-[#050508] text-[#F0F0F5] antialiased font-body cursor-none">
        {/* Hidden form for Netlify Forms detection */}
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
