import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "../content/civil-judge";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const anton = localFont({
  src: "../../public/fonts/anton-latin.woff2",
  variable: "--font-anton",
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  other: {
    "og:image": "/images/gallery/classroom-7.webp",
    "og:image:alt": "Classroom teaching at VLS Law Academy",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable + " " + anton.variable}>
      <body>{children}</body>
    </html>
  );
}
