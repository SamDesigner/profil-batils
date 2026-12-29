import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: { default: "BATI PROFIL | Matériaux, Construction & Irrigation", template: "%s | BATI PROFIL" },
  description: "BATI PROFIL : produits de construction, construction résidentielle et industrielle, et solutions d’irrigation BATI IRRIG à Douala, Cameroun.",
  metadataBase: new URL("https://batiprofils.net"),
  openGraph: {
    title: "BATI PROFIL | Matériaux, Construction & Irrigation",
    description: "Trois pôles pour vos projets : produits de construction, construction résidentielle et industrielle, et BATI IRRIG.",
    siteName: "BATI PROFIL",
    images: [{ url: "/images/showcaseOne.png", alt: "BATI PROFIL" }],
    locale: "fr_FR", type: "website",
  },
  twitter: { card: "summary_large_image", title: "BATI PROFIL | Matériaux, Construction & Irrigation", images: ["/images/showcaseOne.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="relative h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
