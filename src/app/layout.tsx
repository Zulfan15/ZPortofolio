import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Zulfan Anggadhiputra - Software Developer Portfolio",
  description: "Software Developer & Technology Enthusiast passionate about creating innovative solutions. Experienced in Delphi, PHP, Java, MySQL, and IoT Security.",
  keywords: ["Software Developer", "Portfolio", "Delphi", "PHP", "Java", "MySQL", "IoT Security", "Web Development", "Bandung", "Indonesia"],
  authors: [{ name: "Muhammad Zulfan Anggadhiputra" }],
  creator: "Muhammad Zulfan Anggadhiputra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zulfan-portfolio.vercel.app",
    siteName: "Muhammad Zulfan Portfolio",
    title: "Muhammad Zulfan Anggadhiputra - Software Developer",
    description: "Software Developer & Technology Enthusiast passionate about creating innovative solutions",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Muhammad Zulfan Anggadhiputra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Zulfan Anggadhiputra - Software Developer",
    description: "Software Developer & Technology Enthusiast passionate about creating innovative solutions",
    images: ["/images/profile.jpg"],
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
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0e17]`}
      >
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
