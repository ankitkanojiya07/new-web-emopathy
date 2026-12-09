import { useCallback, useRef, useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import { Link } from '../../router.jsx';
import { useClickOutside } from '../../hooks/useClickOutside.js';

/**
 * Navbar dropdown. Opens on hover (desktop) and on click/tap/keyboard.
 * items: [{ label, desc, to }] for internal pages or [{ label, desc, href, external }] for outside links.
 */
export default function Dropdown({ label, items, buttonClassName, labelClassName = '' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={buttonClassName}
      >
        <span className={`px-1 ${labelClassName}`}>{label}</span>
        <LuChevronDown
          aria-hidden="true"
          className={`size-[18px] text-main transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition-all duration-200 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <ul className="min-w-[250px] rounded-[20px] border border-line bg-white p-2 shadow-[0_12px_32px_rgba(67,52,118,0.14)]">
          {items.map((item) => {
            const inner = (
              <>
                <span className="flex items-center gap-1.5 text-[16px] font-medium text-ink">
                  {item.label}
                  {item.external && (
                    <span aria-hidden="true" className="text-[13px] text-[#a69cc2]">
                      ↗
                    </span>
                  )}
                </span>
                <span className="block text-[13px] text-muted">{item.desc}</span>
              </>
            );
            const cls = 'block rounded-[14px] px-4 py-3 hover:bg-[#f3f0ff]';
            return (
              <li key={item.label}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={close}>
                    {inner}
                  </a>
                ) : (
                  <Link to={item.to} className={cls} onClick={close}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
