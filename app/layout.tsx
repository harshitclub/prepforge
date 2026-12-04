import type { Metadata, Viewport } from "next";
import { PrepProvider } from "@/components/PrepContext";
import { PwaRegister } from "@/components/PwaRegister";
import "./globals.css";

export const metadata: Metadata = {
  title: "Backend Prep Hub — Complete Interview & Study Portal",
  description:
    "2,210+ story-driven theoretical Q&As, 8 engineering study guides, and 24 SVG visualizations with offline PWA & audio mode.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PrepHub"
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#f8fafc"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <PwaRegister />
        <PrepProvider>{children}</PrepProvider>
      </body>
    </html>
  );
}
