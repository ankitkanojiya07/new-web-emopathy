import { useId, useState } from 'react';

/** FAQ accordion. First item open by default; one open at a time. */
export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-line bg-white md:rounded-[32px]">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div key={item.q} className={i < items.length - 1 ? 'border-b border-line' : ''}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#fcfbff] md:px-8 md:py-6"
              >
                <span className="text-[16px] font-medium leading-[26px] text-primary-600 md:text-[18px] md:leading-[28px]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[20px] leading-none transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-main text-white' : 'bg-lilac-soft text-primary-400'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 font-inter text-[15px] leading-[25px] text-muted md:px-8 md:text-[16px] md:leading-[26px]">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
