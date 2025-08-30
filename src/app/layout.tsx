import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from '@/components/organisms/Header';
import Footer from '@/components/organisms/Footer';
import { StructuredData, organizationStructuredData } from '@/components/atoms/StructuredData';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pastelería Dulce - Pastelería Artesanal",
    description: "Descubre los pasteles más deliciosos hechos con ingredientes frescos y mucho amor. Pastelería Dulce, tu pastelería de confianza.",
  keywords: "pastelería, pasteles, postres, dulces, artesanal, fresco",
  authors: [{ name: "Pastelería Dulce" }],
  openGraph: {
    title: "Pastelería Dulce - Pastelería Artesanal",
    description: "Descubre los pasteles más deliciosos hechos con ingredientes frescos y mucho amor.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <StructuredData data={organizationStructuredData} />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
