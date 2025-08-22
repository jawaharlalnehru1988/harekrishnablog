import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO Metadata
export const metadata: Metadata = {
  title: {
    default: "My Blog – SEO Friendly Next.js",
    template: "%s | My Blog",
  },
  description: "A stunning blog built with Next.js and Tailwind CSS for SEO-friendly blogging.",
  keywords: ["Next.js", "Tailwind CSS", "SEO", "Blog", "React"],
  authors: [{ name: "Jawaharlal Nehru Elumalai" }],
  openGraph: {
    title: "My Blog – SEO Friendly Next.js",
    description: "A stunning blog built with Next.js and Tailwind CSS.",
    url: "https://yourdomain.com",
    siteName: "My Blog",
    locale: "en_US",
    type: "website",
  },
};




// Root Layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
