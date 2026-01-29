import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Importing the new font
import "./globals.css";

// Configure the font
const outfit = Outfit({ 
  subsets: ["latin"],
  weight: ['300', '400', '600', '700'] 
});

export const metadata: Metadata = {
  title: "CodeNest by Marjuk",
  description: "Next-gen software tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.className} bg-zinc-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}