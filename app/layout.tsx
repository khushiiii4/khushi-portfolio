import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Khushi Singh | Portfolio",
  description: "Computer Science & Engineering Student | Future Software Engineer specializing in AI, P2P systems, and infrastructure projects",
  keywords: ["Khushi Singh", "Portfolio", "Software Engineer", "Computer Science", "Developer", "Bengaluru"],
  authors: [{ name: "Khushi Singh" }],
  openGraph: {
    title: "Khushi Singh | Portfolio",
    description: "Computer Science & Engineering Student | Future Software Engineer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khushi Singh | Portfolio",
    description: "Computer Science & Engineering Student | Future Software Engineer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
