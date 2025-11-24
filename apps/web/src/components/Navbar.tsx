import Link from 'next/link';
import Button from '@/components/ui/button';
import { getCurrentUser } from '@/lib/current-user';
import LogoutButton from './ui/LogoutButton';

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-900/80 backdrop-blur-lg">
      <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center">
          <img src="/images/logo.png" alt="Varspace" className="h-12" />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-lg font-medium tracking-wide">
          <Link href="/" className="hover:text-primary transition">Home</Link>
          <Link href="/about" className="hover:text-primary transition">About</Link>
          <Link href="/rooms" className="font-bold">Spaces</Link>
          <Link href="/pricing" className="hover:text-primary transition">Pricing</Link>
          <Link href="/contact" className="hover:text-primary transition">Contact</Link>
        </nav>

        {user ? <LogoutButton /> : (
          <Link href="/auth/login">
            <Button variant="black">Login</Button>
          </Link>
        )}
      </div>
    </header>
  );
}
