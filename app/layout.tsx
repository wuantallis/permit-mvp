import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Zero-Kickback Permit",
  description: "Guided permit packages with jurisdiction intelligence"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased bg-slate-50 text-slate-900">
        <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
