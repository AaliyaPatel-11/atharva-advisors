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
      <body className="bg-white text-[#04185A] antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
