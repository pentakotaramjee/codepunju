import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodePunju - Professional Development Company | Web, Mobile, API Development",
  description: "Leading development company offering website development, mobile apps, software solutions, API integrations, and cloud hosting. End-to-end development services.",
  keywords: "web development, mobile app development, API development, cloud hosting, software development company",
  authors: [{ name: "CodePunju" }],
  openGraph: {
    title: "CodePunju - Professional Development Company",
    description: "Leading development company offering website development, mobile apps, software solutions, API integrations, and cloud hosting.",
    url: "https://codepunju.cloud",
    siteName: "CodePunju",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodePunju - Professional Development Company",
    description: "Leading development company offering website development, mobile apps, software solutions, API integrations, and cloud hosting.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
