import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/ui/navbar";

export const metadata: Metadata = {
  title: "Portofolio Michael",
  description: "Portofolio sederhana dengan Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6">{children}</div>
      </body>
    </html>
  );
}
