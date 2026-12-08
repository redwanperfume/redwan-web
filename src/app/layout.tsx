import type { Metadata } from "next";
import { ToasterProvider } from "@/components/ui/ToasterProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "REDWAN Perfume — The Art of Fine Fragrance",
    template: "%s | REDWAN Perfume",
  },
  description:
    "A world of 1000+ fragrances crafted with international manufacturing expertise, rare botanical ingredients, and global distributor & franchise opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFD] text-[#0B1324] antialiased">
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
