import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chellamtextile.com"),
  title: {
    default: "Chellam Textile - Premium Traditional Textiles",
    template: "%s | Chellam Textile",
  },
  description: "Discover timeless elegance with Chellam Textile's premium collection of traditional Indian textiles. Handcrafted sarees, kurtas, and ethnic wear for every occasion.",
  keywords: ["textiles", "sarees", "ethnic wear", "bridal wear", "cotton sarees", "silk sarees", "handloom", "Indian fashion"],
  authors: [{ name: "Chellam Textile" }],
  creator: "Chellam Textile",
  publisher: "Chellam Textile",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://chellamtextile.com",
    siteName: "Chellam Textile",
    title: "Chellam Textile - Premium Traditional Textiles",
    description: "Discover timeless elegance with Chellam Textile's premium collection of traditional Indian textiles.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chellam Textile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chellam Textile - Premium Traditional Textiles",
    description: "Discover timeless elegance with Chellam Textile's premium collection of traditional Indian textiles.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preload" as="image" href="https://images.unsplash.com/photo-1583394838336-acd977736f90" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}