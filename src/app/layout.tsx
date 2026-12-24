import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cheesecake Cremoso com Calda de Morango | Chef Marcelo',
  description:
    'Receita editorial de Cheesecake Cremoso com Calda de Morango apresentada pelo Chef Marcelo, com checklist interativo, edição inline e download em PDF.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
