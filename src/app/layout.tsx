import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CONTACT_DETAILS } from "@/data/contacts";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = "https://nexhome.studio";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "NexHome — ремонт квартир в Алании и Анталии под ключ",
  description:
    "Студия NexHome выполняет капитальный и косметический ремонт в Алании и Анталии: приточка, инженерия, паркет, покраска, комплектация и сдача объекта под ключ.",
  keywords: [
    "ремонт в Алании",
    "ремонт в Анталии",
    "отделка квартир Турция",
    "капитальный ремонт Алания",
    "чистовая отделка Анталия",
    "NexHome",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NexHome — ремонт квартир в Алании и Анталии под ключ",
    description:
      "Берём на себя весь цикл ремонта апартаментов в Турции: от инженерных систем до чистовой отделки и комплектации.",
    url: baseUrl,
    siteName: "NexHome",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexHome — ремонт квартир в Алании и Анталии",
    description:
      "Капитальный ремонт и отделка апартаментов на Средиземноморском побережье Турции.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "NexHome",
  url: baseUrl,
  areaServed: [
    { "@type": "City", name: "Алания" },
    { "@type": "City", name: "Анталия" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Турция",
    addressRegion: "Средиземноморский регион",
  },
  telephone: CONTACT_DETAILS.phone.value,
  email: CONTACT_DETAILS.email.value,
  sameAs: ["https://instagram.com"],
  serviceType: [
    "ремонт квартир в Алании",
    "ремонт квартир в Анталии",
    "капитальный ремонт апартаментов в Турции",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
