import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Amiri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SchemaOrg from "@/components/SchemaOrg";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const BASE_URL = "https://www.lbmcbseschool.edu.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "LBM CBSE School for Girls | In the Light of Islam",
    template: "%s | LBM CBSE School for Girls",
  },
  description:
    "Latheefa Beevi Memorial CBSE School for Girls — LKG to Class 10, Ayathil, Kollam. Academic excellence rooted in Islamic values. Quran, Tajweed, Hifz & CBSE curriculum.",
  keywords: [
    "LBM CBSE School",
    "CBSE School Kollam",
    "Girls School Kerala",
    "Islamic School Kollam",
    "Latheefa Beevi Memorial School",
    "CBSE School Ayathil",
    "Muslim Girls School Kerala",
    "Hifz School Kollam",
    "Islamic Education Kerala",
    "Best School Kollam",
  ],
  authors: [{ name: "LBM CBSE School for Girls" }],
  creator: "LBM CBSE School for Girls",
  publisher: "LBM CBSE School for Girls",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "LBM CBSE School for Girls",
    title: "LBM CBSE School for Girls | In the Light of Islam",
    description:
      "Premier CBSE school for girls in Ayathil, Kollam — combining academic excellence with Islamic education. LKG to Class 10.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LBM CBSE School for Girls",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LBM CBSE School for Girls | In the Light of Islam",
    description: "Premier CBSE school for girls in Ayathil, Kollam.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: BASE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <SchemaOrg />
      </head>
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${amiri.variable} font-body bg-white text-gray-800 antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
