import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Lato } from "next/font/google";



export const metadata: Metadata = {
  title: 'Apex Roofing | Superior Roofing Solutions for Your Home',
  description: 'Apex Roofing provides top-quality roof repair, installation, and replacement services. Trust our expert team for durable, beautiful, and long-lasting roofing solutions.',
  keywords: ["roofing company, roof repair, roof installation, roof replacement, residential roofing, roofing contractor, local roofer, storm damage repair, roof maintenance"],
  openGraph: {
    "title": "Apex Roofing | Superior Roofing Solutions for Your Home",
    "description": "Apex Roofing provides top-quality roof repair, installation, and replacement services. Trust our expert team for durable, beautiful, and long-lasting roofing solutions.",
    "url": "https://www.apexroofing.com",
    "siteName": "Apex Roofing",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/lviv-from-bird-s-eye-view-city-from-lviv-view-city-from-tower-colored-roofs_1321-4656.jpg",
        "alt": "Modern house with a newly installed roof at sunset"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Apex Roofing | Superior Roofing Solutions for Your Home",
    "description": "Apex Roofing provides top-quality roof repair, installation, and replacement services. Trust our expert team for durable, beautiful, and long-lasting roofing solutions.",
    "images": [
      "http://img.b2bpic.net/free-photo/lviv-from-bird-s-eye-view-city-from-lviv-view-city-from-tower-colored-roofs_1321-4656.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${lato.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
