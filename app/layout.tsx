import type { Metadata } from "next";
import { Inter, Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/CursorGlow";
import { SocialDock } from "@/components/SocialDock";
import { Navbar } from "@/components/Navbar";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });
// Display + mono faces for the hero and navbar
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  keywords: [
    "AI content engineer",
    "short-form video",
    "AI video production",
    "Higgsfield",
    "HeyGen",
    "UGC videos",
    "Instagram reels",
    "Damalla Yathin",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${anton.variable} ${jetbrainsMono.variable} bg-[#121212] text-[#FFFCF2] antialiased`}>
        <div className="noise-bg" />
        <Navbar />
        <CursorGlow />
        <SocialDock />
        {children}
      </body>
    </html>
  );
}
