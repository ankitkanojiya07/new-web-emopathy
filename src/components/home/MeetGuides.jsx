import { useCallback, useEffect, useRef, useState } from 'react';
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu';
import SectionHeading from '../ui/SectionHeading.jsx';
import GuideCard from './GuideCard.jsx';
import { useGetApp } from '../modals/GetAppContext.jsx';
import { GUIDES, GUIDE_TABS } from '../../data/content.js';

const AUTOPLAY_MS = 3500;

/** "Real people, verified expertise, one place." — tabs + auto-playing carousel. */
export default function MeetGuides() {
  const [tab, setTab] = useState('listening');
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const tabRefs = useRef([]);
  const { openGetApp } = useGetApp();

  const current = GUIDE_TABS.find((t) => t.key === tab);
  const guides = GUIDES[tab] ?? [];

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const step = useCallback((dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    const amount = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  }, []);

  // Reset position when the tab changes.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    requestAnimationFrame(updateArrows);
  }, [tab, updateArrows]);

  useEffect(() => {
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows]);

  // Autoplay: advance every 3.5s, loop back to the start at the end. Pauses on hover/focus.
  useEffect(() => {
    if (paused || guides.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else step(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, guides.length, step]);

  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + GUIDE_TABS.length) % GUIDE_TABS.length;
    setTab(GUIDE_TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="guides" className="section-px scroll-mt-24 bg-white py-16 lg:py-20">
      <div className="container-x flex flex-col items-center gap-8 lg:gap-10">
        <SectionHeading
          eyebrow="Meet the Guides"
          plain="Real people, verified expertise,"
          italic="one place."
          intro={<span className="block max-w-[600px]">Browse verified profiles, connect instantly, and start a conversation that suits you.</span>}
        />

        <div
          role="tablist"
          aria-label="Guide categories"
          className="no-scrollbar flex max-w-full gap-2 overflow-x-auto rounded-full bg-white p-[6px] shadow-[0px_2px_4px_rgba(18,0,97,0.08)]"
        >
          {GUIDE_TABS.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${t.key}`}
              type="button"
              aria-selected={tab === t.key}
              aria-controls="guides-panel"
              tabIndex={tab === t.key ? 0 : -1}
              onClick={() => setTab(t.key)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`shrink-0 rounded-full px-3 py-[10px] text-[14px] font-medium transition-colors sm:px-4 sm:text-[15px] md:px-6 md:text-[16px] ${
                tab === t.key ? 'bg-main text-white' : 'text-primary-400 hover:bg-[#f3f0ff]'
              }`}
            >
              <span className="min-[440px]:hidden">{t.short}</span>
              <span className="hidden min-[440px]:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div
          id="guides-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {guides.length > 0 ? (
            <>
              <div
                ref={trackRef}
                onScroll={updateArrows}
                className="no-scrollbar edge-fade -mx-5 -my-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 py-12 md:mx-0 md:scroll-px-8 md:px-8"
              >
                {guides.map((g) => (
                  <GuideCard key={g.name} guide={g} badge={current.badge} badgeClass={`badge-${tab}`} />
                ))}
              </div>
              <div className="mt-8 flex justify-center gap-6">
                <button
                  type="button"
                  aria-label="Previous guides"
                  disabled={!canPrev}
                  onClick={() => step(-1)}
                  className="flex size-10 items-center justify-center rounded-full bg-[#b7ace0] text-white shadow-[0_4px_12px_rgba(91,74,159,0.25)] transition-all hover:bg-main disabled:pointer-events-none disabled:bg-[#8a80b5] disabled:opacity-60"
                >
                  <LuArrowLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next guides"
                  disabled={!canNext}
                  onClick={() => step(1)}
                  className="flex size-10 items-center justify-center rounded-full bg-[#b7ace0] text-white shadow-[0_4px_12px_rgba(91,74,159,0.25)] transition-all hover:bg-main disabled:pointer-events-none disabled:bg-[#8a80b5] disabled:opacity-60"
                >
                  <LuArrowRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="mx-auto flex max-w-[560px] flex-col items-center gap-4 rounded-[32px] border border-line bg-white px-6 py-10 text-center">
              <p className="text-[20px] font-medium text-ink">{current.label} are available in the Empathy app.</p>
              <p className="text-[16px] leading-[26px] text-muted">
                Download the app to browse verified profiles, see live availability, and book a session.
              </p>
              <button type="button" onClick={openGetApp} className="btn-primary !h-12 !text-[16px]">
                Browse in the app
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
