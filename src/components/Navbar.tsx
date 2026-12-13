import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter, type RoutePath } from '../lib/router';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS: { label: string; to: RoutePath }[] = [
  { label: 'About us', to: '/about' },
  { label: 'What we do', to: '/what-we-do' },
  { label: 'Resources', to: '/resources' },
  { label: 'Get involved', to: '/get-involved' },
];

export function Navbar() {
  const { path, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (to: string) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/65 shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus:outline-none"
          aria-label="NGYouthSDGs Home"
        >
          <BrandLogo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = path === item.to;
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.to);
                }}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#1B6B3A] font-semibold'
                    : 'text-gray-700 hover:text-[#1B6B3A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/get-involved#donate"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/get-involved#donate');
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#E11D48] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#BE123C] focus:outline-none focus:ring-2 focus:ring-[#E11D48] focus:ring-offset-2"
          >
            Donate
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isActive = path === item.to;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.to);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#F0F7F2] text-[#1B6B3A] font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/get-involved#donate"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/get-involved#donate');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#BE123C]"
            >
              Donate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
