import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import { LenisProvider } from "@/components/ui/lenis-provider";
import { CookieConsent } from "@/components/hk-training/cookie-consent";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hk-academy.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HK Academy | Académie football en ligne premium",
    template: "%s | HK Academy",
  },
  description:
    "Découvrez HK Academy, un accompagnement football premium et 100 % personnalisé pour les joueurs ambitieux qui veulent progresser avec méthode, structure et exigence.",
  applicationName: "HK Academy",
  keywords: [
    "HK Academy",
    "HK Training",
    "Coach Hakim",
    "académie football en ligne",
    "coaching football francophone",
    "entraînement football personnalisé",
    "accompagnement joueur football",
    "préparation football Montréal",
    "football Rive-Sud",
  ],
  authors: [{ name: "HK Academy" }],
  creator: "HK Academy",
  publisher: "HK Academy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: SITE_URL,
    siteName: "HK Academy",
    title: "HK Academy | Académie football en ligne premium",
    description:
      "Accompagnement football premium et 100 % personnalisé pour les joueurs ambitieux.",
    images: [
      {
        url: "/media/team.png",
        width: 1200,
        height: 630,
        alt: "L'équipe HK Academy autour de Coach Hakim",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HK Academy",
    description:
      "Accompagnement football premium et 100 % personnalisé pour les joueurs ambitieux.",
    images: ["/media/team.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#a62c2b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LenisProvider>{children}</LenisProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
