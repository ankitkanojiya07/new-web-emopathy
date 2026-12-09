import { useEffect } from 'react';
import { Link } from '../../router.jsx';
import GetAppButton from '../ui/GetAppButton.jsx';
import { GUIDE_MENU, JOIN_MENU, MAIN_NAV } from '../../data/site.js';

const groupLabel = 'mb-2 text-[12px] font-semibold uppercase tracking-[2px] text-[#a69cc2]';
const bigLink = 'block rounded-2xl px-3 py-3 text-[18px] text-ink hover:bg-[#f3f0ff]';
const smallLink = 'block rounded-2xl px-3 py-2.5 text-[16px] text-main hover:bg-[#f3f0ff]';

/** Slide-down menu for phones and tablets. */
export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={`pointer-events-auto fixed inset-x-3 bottom-3 top-[80px] overflow-y-auto rounded-[28px] bg-white p-6 shadow-[0_20px_60px_rgba(67,52,118,0.25)] transition-all duration-300 md:inset-x-6 md:left-auto md:w-[420px] xl:hidden ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
      }`}
    >
      <p className={groupLabel}>Our Guides</p>
      <ul className="mb-6 space-y-1">
        {GUIDE_MENU.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className={bigLink} onClick={onClose}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <ul className="mb-6 space-y-1 border-t border-line pt-4">
        {MAIN_NAV.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className={bigLink} onClick={onClose}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <p className={groupLabel}>Join as a Guide</p>
      <ul className="mb-6 space-y-1">
        {JOIN_MENU.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={smallLink}>
                {item.label}{' '}
                <span aria-hidden="true" className="text-[13px] text-[#a69cc2]">
                  ↗
                </span>
              </a>
            ) : (
              <Link to={item.to} className={smallLink} onClick={onClose}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <GetAppButton className="w-full" />
    </div>
  );
}
