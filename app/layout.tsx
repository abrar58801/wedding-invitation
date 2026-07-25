import type { Metadata } from "next";
import {
  Playfair_Display,
  Poppins,
  Great_Vibes,
  Allura,
} from "next/font/google";

import "./globals.css";

const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

// const script = Great_Vibes({
//   subsets: ["latin"],
//   weight: "400",
//   variable: "--font-script",
// });

const script = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Atif ❤️ Dolly",
  description: "Luxury Wedding Invitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${script.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}