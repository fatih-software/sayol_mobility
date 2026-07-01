import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Sayol Mobility Group | Lojistik, Otobüs & VIP Transfer",
  description:
    "Sayol Mobility Group — Kurumsal lojistik çözümleri, şehirlerarası otobüs taşımacılığı ve prestijli VIP Vito transfer hizmetleri. Güvenilir, hızlı, konforlu.",
  keywords: "lojistik, otobüs kiralama, VIP transfer, Vito transfer, şehirlerarası taşımacılık, kargo",
  openGraph: {
    title: "Sayol Mobility Group",
    description: "Geleceğin Ulaşım ve Lojistik Çözümleri",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${outfit.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
