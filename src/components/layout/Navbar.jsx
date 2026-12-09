import { useEffect, useState } from 'react';
import { Link, useRouter } from '../../router.jsx';
import Logo from '../ui/Logo.jsx';
import Dropdown from '../ui/Dropdown.jsx';
import GetAppButton from '../ui/GetAppButton.jsx';
import MobileMenu from './MobileMenu.jsx';
import { GUIDE_MENU, JOIN_MENU, MAIN_NAV } from '../../data/site.js';

export default function Navbar() {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setMenuOpen(false), [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 lg:pt-4">
      <nav
        aria-label="Main"
        className={`pointer-events-auto mx-auto flex w-full max-w-[1280px] items-center justify-between rounded-[99px] bg-white px-4 py-3 transition-shadow duration-300 lg:px-5 lg:py-[18px] ${
          scrolled
            ? 'shadow-[0_10px_30px_rgba(67,52,118,0.12),0_0_0_1px_rgba(67,52,118,0.05)]'
            : 'shadow-[0px_1px_1px_0.5px_rgba(67,52,118,0.04),0px_6px_6px_-3px_rgba(67,52,118,0.04),0px_12px_12px_-6px_rgba(67,52,118,0.04),0px_0px_0px_1px_rgba(67,52,118,0.04)]'
        }`}
      >
        <Logo />

        <div className="hidden items-center xl:flex">
          <Dropdown
            label="Our Guides"
            items={GUIDE_MENU}
            buttonClassName="flex items-center whitespace-nowrap px-[15px] py-[6px] text-[16px] leading-[20px] text-black hover:text-main"
          />
          {MAIN_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={path === item.to ? 'page' : undefined}
              className={`whitespace-nowrap px-[19px] py-[6px] text-[16px] leading-[20px] hover:text-main ${
                path === item.to ? 'text-main' : 'text-black'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <Dropdown
            label="Join as a Guide"
            items={JOIN_MENU}
            labelClassName="text-grad"
            buttonClassName="flex h-[48px] items-center gap-[10px] whitespace-nowrap rounded-[60px] border-2 border-brand px-[24px] text-[18px] font-medium leading-[20px] hover:bg-[rgba(214,205,253,0.25)]"
          />
          <GetAppButton />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex size-11 items-center justify-center rounded-full bg-[#f3f0ff] xl:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="relative block h-[14px] w-[20px]">
            <span
              className={`absolute left-0 h-[2px] w-full rounded bg-main transition-all ${
                menuOpen ? 'top-[6px] rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-[2px] w-full rounded bg-main transition-opacity ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 h-[2px] w-full rounded bg-main transition-all ${
                menuOpen ? 'top-[6px] -rotate-45' : 'top-[12px]'
              }`}
            />
          </span>
        </button>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
