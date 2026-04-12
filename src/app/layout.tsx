import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

// Assuming Fontshare Clash Display via localFont or just standard fallback if not present
// Can use a generic sans-serif for display if we can't load Clash Display locally,
// but we will use the Next.js localFont approach for a robust setup, or just add a link tag.
// For simplicity since I don't have local files for Clash Display, I will inject a <link> and use localFont fallback or just use standard classes.
// Actually, I can use an external stylesheet for Clash Display.

export const metadata: Metadata = {
  title: "Elegant Interior Works",
  description: "High-end interior architecture and spatial planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&amp;display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --font-display: 'Clash Display', sans-serif;
          }
        `}} />
      </head>
      <body className={`${dmSans.variable} font-body antialiased bg-background text-foreground`} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
