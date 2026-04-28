import type { Metadata } from "next";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Elevate Portfolio",
  description:
    "Portfolio modern yang seluruh kontennya diambil dari spreadsheet."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
