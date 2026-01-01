import type { Metadata } from "next";
import { Manrope, Playfair_Display, Italianno } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";


const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-playfair",
  display: "swap",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italianno",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TFM — ThoughtFlowMedia",
  description: "Crafting spatial narratives for modern living",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} ${italianno.variable}`}>
      <head>
        <link
          rel="preload"
          href="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop"
          as="image"
        />
      </head>
      <body className="cursor-none">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
