import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIRA - Real Estate Internal System",
  description: "Internal management system for real estate operations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
