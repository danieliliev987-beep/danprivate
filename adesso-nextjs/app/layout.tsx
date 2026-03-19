import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "adesso.it | Il partner per la trasformazione digitale",
  description: "adesso.it è il partner ideale per affrontare le sfide più innovative della trasformazione digitale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased">{children}</body>
    </html>
  );
}
