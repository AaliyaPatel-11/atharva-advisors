import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Strategic Tax & Regulatory Advisory`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#04185A] antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
