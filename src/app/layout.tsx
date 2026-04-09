import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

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
      <body className="flex bg-gray-950">
        <Sidebar />
        <main className="flex-1 bg-gray-950 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}