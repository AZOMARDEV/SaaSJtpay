import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { signOut, useSession } from 'next-auth/react';

export default function Header() {
  const { data: session } = useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const navigation = [
    { name: 'Accueil', href: '/#hero' },
    { name: 'Caractéristiques', href: '/#features' },
    { name: 'Cours', href: '/#classes' },
    { name: 'Abonnements', href: '/#memberships' },
    { name: 'Témoignages', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="bg-white shadow-sm">
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-red-600">AtlasFit</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-base font-medium ${router.pathname === item.href
                  ? 'text-red-600'
                  : 'text-gray-500 hover:text-gray-900'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {session ? (
              <Button
                onClick={() => signOut()}
                variant="outline"
                size="sm"
              >
                Se déconnecter
              </Button>
            ) : (
              <>
                <Button href="/login" variant="outline" size="sm">
                  Se connecter
                </Button>
                <Button href="/register" size="sm">
                  S'inscrire
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block rounded-md px-3 py-2 text-base font-medium ${router.pathname === item.href
                  ? 'bg-red-50 text-red-600'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col space-y-2 px-3">
              {session ? (
                <Button
                  onClick={() => signOut()}
                  variant="outline"
                  size="sm"
                  className="w-full justify-center"
                >
                  Se déconnecter
                </Button>
              ) : (
                <>
                  <Button href="/login" variant="outline" size="sm" className="w-full justify-center">
                    Se connecter
                  </Button>
                  <Button href="/register" size="sm" className="w-full justify-center">
                    S'inscrire
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
