import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RMS Decor | Interior Design by Gabrielle Schwartz",
  description: "RMS Decor - Professional interior design services. Design. Build. Since 2015.",
  openGraph: {
    title: "RMS Decor | Interior Design by Gabrielle Schwartz",
    description: "RMS Decor - Professional interior design services. Design. Build. Since 2015.",
    type: "website",
    siteName: "RMS Decor",
  },
  twitter: {
    card: "summary_large_image",
    title: "RMS Decor | Interior Design by Gabrielle Schwartz",
    description: "RMS Decor - Professional interior design services. Design. Build. Since 2015.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
