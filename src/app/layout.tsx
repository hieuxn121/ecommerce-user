import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@/context/auth-context';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'E-Commerce App',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main className="p-4">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
