import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Script from "next/script";
import { ScrollTopButton } from "@/components/ScrollTopButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Landing One — Премиальный лендинг с админкой",
  description: "Готовый к продаже премиум-лендинг с админкой, API и анимацией.",
  keywords: ["лендинг", "nextjs", "премиум дизайн", "tailwind", "framer motion"],
  openGraph: {
    title: "Landing One — Премиальный лендинг",
    description: "Готовый к продаже лендинг с админкой, анимацией и SEO.",
    url: "https://landing.one",
    siteName: "Landing One",
    images: [
      {
        url: "/images/hero-illustration.svg",
        width: 1200,
        height: 630,
        alt: "Landing One Hero",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  metadataBase: new URL("https://landing.one"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
        {children}
          <ScrollTopButton />
        </ThemeProvider>
        <Script id="ld-json" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Landing One",
            description: "Премиальный лендинг с админкой и анимацией",
            brand: "Landing One",
            url: "https://landing.one",
          })}
        </Script>
        <Script id="breadcrumbs-json" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Главная", item: "https://landing.one" },
              { "@type": "ListItem", position: 2, name: "Портфолио", item: "https://landing.one/#gallery" },
              { "@type": "ListItem", position: 3, name: "Контакты", item: "https://landing.one/#contacts" },
            ],
          })}
        </Script>
      </body>
    </html>
  );
}
