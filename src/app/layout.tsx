import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-variable.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    } catch {
      // Fallback to default domain if NEXT_PUBLIC_SITE_URL is invalid
    }
  }
  return new URL("https://valentinohose.my.id");
}

const siteTitle = "Valentino Hose · Full-Stack Web Developer & Data Analyst";
const siteDescription =
  "Official portfolio of Valentino Hose, Informatics Engineering Undergraduate (4.00 SGPA Dean's List), President of HMIF Maranatha, Assistant Lecturer, and BRICS Industrial Innovation Contest Awardee.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Valentino Hose",
    "Full-Stack Web Developer",
    "Data Analyst",
    "Informatics Engineering",
    "Maranatha Christian University",
    "Portfolio",
    "Next.js",
    "Laravel",
    "Python",
  ],
  authors: [{ name: "Valentino Hose" }],
  creator: "Valentino Hose",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    siteName: "Valentino Hose Portfolio",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/Foto-Diri-Hose.jpg",
        width: 1335,
        height: 1600,
        alt: "Valentino Hose",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/Foto-Diri-Hose.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-fg font-sans selection:bg-accent selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
