'use client';

import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import ClientOnly from './ClientOnly';

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  
  const fallback = (
    <nav className="flex justify-between p-4 bg-gray-800 text-white">
      <Link href="/" className="font-bold">🛒 E-Commerce</Link>
      <div className="space-x-4">
        <span>Loading...</span>
      </div>
    </nav>
  );
  
  const navbarContent = (
    <nav className="flex justify-between p-4 bg-gray-800 text-white">
      <Link href="/" className="font-bold">🛒 E-Commerce</Link>
      <div className="space-x-4">
        {loading ? (
          <span>Loading...</span>
        ) : user ? (
          <>
            <span>👋 {user.name}</span>
            <button onClick={logout} className="underline">Logout</button>
          </>
        ) : (
          <>
            <Link href="/signin">Login</Link>
            <Link href="/signup">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
  
  return (
    <ClientOnly fallback={fallback}>
      {navbarContent}
    </ClientOnly>
  );
}
