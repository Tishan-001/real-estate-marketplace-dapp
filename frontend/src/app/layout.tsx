import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Web3Provider } from "@/context/Web3Context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RealPro - Find Your Perfect Property",
  description: "Discover your dream home with RealPro. Browse thousands of properties for rent and sale.",
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <Web3Provider>
          <Toaster position="top-right" reverseOrder={false} />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Web3Provider>
      </body>
    </html>
  );
}
