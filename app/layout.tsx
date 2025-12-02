import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeurIPS 2025 Exhibitors",
  description: "Browse and review all NeurIPS 2025 exhibitors with personal note-taking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
