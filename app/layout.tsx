import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: {
    default: "Tri Vision Engineering & Construction LLC",
    template: "%s | Tri Vision Engineering & Construction LLC",
  },
  description:
    "Tri Vision Engineering & Construction LLC is a specialist electrical contractor delivering reliable, safe, and compliant installation and upgrade works for commercial, industrial, and government projects across the UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-midnight text-cloud antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
