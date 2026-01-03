import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@saas-template/ui/src/styles/globals.css";
import { FeaturebaseWidget } from "@/components/featurebase-widget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SaaS Template",
  description: "Production-grade SaaS boilerplate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        {children}
        <FeaturebaseWidget />
      </body>
    </html>
  );
}

