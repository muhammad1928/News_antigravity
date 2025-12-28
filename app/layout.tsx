import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    template: '%s | NewsAnti',
    default: 'NewsAnti - The Future of News',
  },
  description: "AI-powered, censorship-free, multi-language news aggregation from global sources.",
  keywords: ["News", "AI", "Futuristic", "Uncensored", "Global", "Aggregator"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'NewsAnti - The Future of News',
    description: 'AI-powered, censorship-free, multi-language news aggregation.',
    siteName: 'NewsAnti',
    type: 'website',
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
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
