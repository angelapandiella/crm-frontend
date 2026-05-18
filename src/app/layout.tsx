import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgencyCRM",
  description: "CRM interno con módulo de automatización SEO",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}