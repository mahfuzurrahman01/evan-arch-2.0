import type { Metadata } from "next";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evangel Architects Ltd. | Designing Timeless Architecture",
  description:
    "Evangel Architects Ltd. is a leading architectural firm in Bangladesh with 15+ years of excellence in architectural design, interior design, exterior design, 3D visualization, and landscape design.",
  keywords: [
    "architecture",
    "architectural design",
    "interior design",
    "Bangladesh",
    "Dhaka",
    "Evangel Architects",
  ],
  authors: [{ name: "Evangel Architects Ltd." }],
  openGraph: {
    title: "Evangel Architects Ltd. | Designing Timeless Architecture",
    description:
      "15+ years of excellence in architectural, interior, and exterior design across Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="bg-chalk text-ink antialiased">{children}</body>
    </html>
  );
}
