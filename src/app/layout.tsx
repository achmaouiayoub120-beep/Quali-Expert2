import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quali-Expert | Conseil Qualité, Sécurité Alimentaire & Certifications ISO au Maroc",
  description:
    "Cabinet de conseil en qualité, sécurité alimentaire et certifications internationales. Accompagnement ISO, ONSSA, BRCGS, FSSC 22000, SMETA, HACCP pour réussir au Maroc et à l'export.",
  keywords: [
    "ISO 9001 Maroc",
    "certification ISO",
    "HACCP Maroc",
    "ONSSA conformité",
    "BRCGS certification",
    "FSSC 22000",
    "SMETA audit",
    "sécurité alimentaire Maroc",
    "conseil qualité Maroc",
    "Quali-Expert",
  ],
  openGraph: {
    title: "Quali-Expert | Conseil Qualité & Certifications Internationales",
    description:
      "Accompagnement des entreprises vers la conformité ISO, ONSSA et normes internationales pour réussir au Maroc et à l'export.",
    type: "website",
    locale: "fr_MA",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
