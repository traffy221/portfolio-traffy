import type { Metadata, Viewport } from "next";
import { Cabin, Shrikhand } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: 'swap',
});

const cabin = Cabin({
  subsets: ["latin"],
  variable: "--font-body",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: "Papa Daouda NDIAYE — Développeur Full-Stack freelance · Sénégal",
  description: "Développeur Full-Stack freelance basé à Thiès, Sénégal. Sites rapides, plateformes SaaS, paiements Mobile Money et SEO technique avec Next.js, React, Node.js et Laravel.",
  keywords: ["Papa Daouda NDIAYE", "Développeur Full-Stack", "Freelance", "Sénégal", "Next.js", "React", "Node.js", "Laravel", "SaaS", "Mobile Money", "SEO"],
  authors: [{ name: "Papa Daouda NDIAYE" }],
  creator: "Papa Daouda NDIAYE",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Papa Daouda NDIAYE — Développeur Full-Stack freelance · Sénégal",
    description: "Sites rapides, plateformes SaaS, paiements Mobile Money et SEO technique. Next.js, React, Node.js, Laravel.",
    siteName: "Papa Daouda NDIAYE Portfolio",
    url: '/',
    images: [{ url: '/images/share/accueil.jpg', width: 1200, height: 630, alt: 'Papa Daouda Ndiaye, développeur full-stack au Sénégal' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#A81F33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${shrikhand.variable} ${cabin.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans">
        {/* Dans le body : Netlify insère un commentaire dans le head, ce qui casse l'hydratation si React le gère */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Papa Daouda NDIAYE',
              jobTitle: 'Développeur Full-Stack freelance',
              url: SITE_URL,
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
              knowsAbout: ['Next.js', 'React', 'Node.js', 'Laravel', 'TypeScript', 'PostgreSQL', 'SaaS', 'Mobile Money', 'SEO technique']
            })
          }}
        />
        {/* Hidden form for Netlify Forms detection */}
        <form name="contact" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="contact" />
          <input name="bot-field" />
          <input name="name" />
          <input name="email" />
          <input name="phone" />
          <input name="subject" />
          <textarea name="message"></textarea>
        </form>
        {children}
      </body>
    </html>
  );
}
