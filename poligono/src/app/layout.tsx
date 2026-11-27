import type { Metadata } from "next";
import { MockDataProvider } from "@/features/data/mock-data-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LITIMAG | Liga de Tiro del Magdalena",
  description:
    "Liga de Tiro del Magdalena: tiro deportivo, cursos y actividades recreativas en Santa Marta, Colombia.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <MockDataProvider>{children}</MockDataProvider>
      </body>
    </html>
  );
}
