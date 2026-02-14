import type { Metadata } from "next";
import "./globals.css";
import { PolicyProvider } from "@/context/PolicyContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Free AI Policy Generator — Create Your AI Acceptable Use Policy",
  description:
    "Generate a customized AI Acceptable Use Policy for your organization in minutes. Free tool by Aona AI.",
  keywords:
    "AI policy template, AI acceptable use policy, AI governance policy generator, AI policy generator",
  openGraph: {
    title: "Free AI Policy Generator — Create Your AI Acceptable Use Policy",
    description:
      "Generate a customized AI Acceptable Use Policy for your organization in minutes. Free tool by Aona AI.",
    type: "website",
    url: "https://aipolicygenerator.com",
    siteName: "AI Policy Generator",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Policy Generator — Create Your AI Acceptable Use Policy",
    description:
      "Generate a customized AI Acceptable Use Policy for your organization in minutes.",
  },
  robots: "index, follow",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "AI Policy Generator",
              description:
                "Generate a customized AI Acceptable Use Policy for your organization in minutes.",
              url: "https://aipolicygenerator.com",
              applicationCategory: "BusinessApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              creator: {
                "@type": "Organization",
                name: "Aona AI",
                url: "https://aona.ai",
              },
            }),
          }}
        />
      </head>
      <body className="font-manrope antialiased min-h-screen flex flex-col">
        <PolicyProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </PolicyProvider>
      </body>
    </html>
  );
}
