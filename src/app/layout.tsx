import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Club Social y Deportivo Santa Ana | Sitio Oficial (@csdsa.oficial)",
  description:
    "Sitio web oficial del Club Social y Deportivo Santa Ana (CSDSA) - El Aurinegro. Noticias del club, Liga de Fútbol de Chajarí, Estadio 30 de Septiembre, Plantel Superior, Socios y Tienda Oficial.",
  keywords: [
    "Club Social y Deportivo Santa Ana",
    "CSDSA",
    "El Aurinegro",
    "Estadio 30 de Septiembre",
    "Liga de Fútbol de Chajarí",
    "Santa Ana Entre Ríos",
    "Fútbol Argentino",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;0,900;1,700;1,800;1,900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-aurinegro-black text-white">
        {children}
      </body>
    </html>
  );
}
