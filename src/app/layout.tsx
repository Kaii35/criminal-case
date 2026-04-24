import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Expediente Digital Forense | CTI',
  description: 'Sistema de gestión y visualización de expedientes criminales - Cuerpo Técnico de Investigación',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
