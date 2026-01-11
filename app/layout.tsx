import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'BrandSprint AI - Instant Design System Generator',
  description: 'Generate complete design systems with fonts and colors based on your project title. Powered by AI.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 text-gray-900 font-sans antialiased">
        <main>{children}</main>
        <footer className="py-8 text-center text-sm text-gray-500">
          <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
          <p className="mt-1">BrandSprint AI - Generate design systems instantly</p>
        </footer>
      </body>
    </html>
  );
}