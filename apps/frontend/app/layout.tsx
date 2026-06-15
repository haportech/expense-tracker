import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/layout/Nav';

export const metadata: Metadata = {
  title: 'DevExpense Tracker',
  description: 'Advanced developer expense tracking dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Nav />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
