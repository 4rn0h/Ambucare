'use client';
// src/components/public/Navbar.tsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Heart, ChevronRight } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#0D5C75] to-[#0F766E] shadow-sm group-hover:shadow-md transition-shadow">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={`text-lg font-extrabold tracking-tight transition-colors ${
                    scrolled || !isHome ? 'text-[#0D5C75]' : 'text-white'
                  }`}
                >
                  Ambucare
                </span>
                <span
                  className={`text-[10px] font-medium uppercase tracking-widest transition-colors ${
                    scrolled || !isHome ? 'text-slate-400' : 'text-teal-200'
                  }`}
                >
                  Kenya
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group ${
                    pathname === link.href
                      ? scrolled || !isHome
                        ? 'text-[#0D5C75] bg-teal-50'
                        : 'text-white bg-white/15'
                      : scrolled || !isHome
                      ? 'text-slate-600 hover:text-[#0D5C75] hover:bg-slate-50'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#F59E0B] rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/login"
                className={`text-sm font-medium transition-colors ${
                  scrolled || !isHome
                    ? 'text-slate-600 hover:text-[#0D5C75]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Sign In
              </Link>
              <Link
                href="/dashboard/bookings/new"
                className="btn-primary text-sm py-2.5 px-5"
              >
                Book a Companion
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              id="nav-mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled || !isHome
                  ? 'text-slate-700 hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white border-t border-slate-100 px-6 py-4 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-teal-50 text-[#0D5C75] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0D5C75]'
                }`}
              >
                {link.label}
                <ChevronRight className="w-4 h-4 opacity-40" />
              </Link>
            ))}
            <div className="pt-3 pb-1 border-t border-slate-100 mt-3 flex flex-col gap-2">
              <Link
                href="/login"
                className="text-center px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/dashboard/bookings/new"
                className="btn-primary text-sm py-3 justify-center"
              >
                Book a Companion
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from going behind fixed navbar */}
      <div className={`${isHome ? 'h-0' : 'h-16 md:h-20'}`} />
    </>
  );
}
