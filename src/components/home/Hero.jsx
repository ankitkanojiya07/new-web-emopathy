import { useEffect, useRef, useState } from 'react';
import { Link } from '../../router.jsx';
import StoreButtons from '../ui/StoreButtons.jsx';
import HeroRings from './HeroRings.jsx';
import phoneImg from '../../assets/images/hero-phone.webp';
import orbCounselling from '../../assets/images/orb-counselling.webp';
import orbListening from '../../assets/images/orb-listening.webp';
import orbAstro from '../../assets/images/orb-astro.webp';

const STAGE_W = 1440;
const STAGE_H = 647;

const ORBS = [
  { img: orbCounselling, left: 341, top: 349, delay: '-4s', label: 'Counselling Guide' },
  { img: orbListening, left: 818, top: 186, delay: '-4s', label: 'Listening Guide' },
  { img: orbAstro, left: 1110, top: 364, delay: '0s', label: 'Astro Guide' },
];

const PILLS = [
  { label: 'Counselling Guide', to: '/counselling-guide/', left: 184, top: 439 },
  { label: 'Listening Guide', to: '/listening-guide/', left: 876, top: 256 },
  { label: 'Astro Guide', to: '/astro-guide/', left: 980, top: 439 },
];

const PHONE_ALT = 'The Empathy app showing verified Listening Guides with live status and booking options';

/** Scales a fixed 1440×647 artboard down to fit narrower screens, exactly like the original design. */
function useStageScale(ref) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fit narrower screens; grow slightly on large monitors (max 1.18×)
    const update = () => setScale(Math.min(window.innerWidth >= 1800 ? 1.18 : 1, el.clientWidth / STAGE_W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return scale;
}

function Orb({ img, size }) {
  return (
    <span className="hero-orb relative block" style={{ width: size, height: size }}>
      <img src={img} alt="" className="absolute inset-0 size-full" />
    </span>
  );
}

function DesktopHeroArt() {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const scale = useStageScale(wrapRef);

  // Gentle mouse parallax: elements with --d move further the larger --d is.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        stage.style.setProperty('--mx', x.toFixed(3));
        stage.style.setProperty('--my', y.toFixed(3));
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const par = (d) => ({
    '--d': d,
    transform: 'translate3d(calc(var(--mx, 0) * var(--d) * -1px), calc(var(--my, 0) * var(--d) * -1px), 0)',
    transition: 'transform 0.4s ease-out',
  });

  return (
    <div className="mt-6 hidden lg:block lg:mt-[-2px]">
      <div ref={wrapRef} className="relative w-full" style={{ height: STAGE_H * scale }}>
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
        >
          <div
            ref={stageRef}
            className="relative h-[647px] w-[1440px] overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0, #000 9%, #000 91%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 9%, #000 91%, transparent 100%)',
            }}
          >
            <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-[90px] size-[760px] -translate-x-1/2 rounded-full" />
            <HeroRings size={1920} style={{ left: 'calc(50% + 0.5px - 960px)', top: -238.5 }} />

            <div className="absolute left-[calc(50%-25.5px)] top-[55px] -translate-x-1/2">
              <div className="hero-phone relative h-[686px] w-[553px] overflow-hidden" style={par(6)}>
                <img
                  src={phoneImg}
                  alt={PHONE_ALT}
                  fetchPriority="high"
                  className="absolute left-[-46.66%] top-[-14.94%] h-[123.79%] w-[204.76%] max-w-none"
                />
              </div>
            </div>

            {/* White fade over the bottom of the phone */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[520px] h-[340px] w-[1975px] -translate-x-1/2"
              style={{ background: 'radial-gradient(50% 50% at 50% 50%, #fff 55%, rgba(255,255,255,0) 100%)' }}
            />

            <div className="absolute left-1/2 top-[563px] -translate-x-1/2">
              <StoreButtons nowrap />
            </div>

            {ORBS.map((o) => (
              <div key={o.label} className="absolute" style={{ left: o.left, top: o.top }}>
                <div style={par(22)}>
                  <div className="animate-float" style={{ animationDelay: o.delay }}>
                    <Orb img={o.img} size={100} />
                  </div>
                </div>
              </div>
            ))}

            {PILLS.map((p) => (
              <div key={p.label} className="absolute" style={{ left: p.left, top: p.top }}>
                <div style={par(12)}>
                  <Link
                    to={p.to}
                    className="hero-pill flex h-[60px] items-center justify-center rounded-[49.5px] border-[0.46px] border-lilac bg-[rgba(255,255,255,0.5)] px-6 backdrop-blur-[2px] hover:bg-white"
                  >
                    <span className="serif-i text-grad whitespace-nowrap pr-1 text-[24px] tracking-[-0.44px]">{p.label}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileHeroArt() {
  return (
    <div className="relative mt-8 lg:hidden">
      {/* Full-width layer: glow + rings. Phone/orbs grow on tablets (sm+) instead of shrinking the desktop art. */}
      <div className="relative h-[420px] w-full overflow-hidden sm:h-[560px]">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-[40px] size-[420px] -translate-x-1/2 rounded-full sm:size-[620px]" />
        <div className="absolute left-1/2 top-[-132px] size-[1044px] -translate-x-1/2 sm:top-[-200px] sm:size-[1400px]">
          <HeroRings size="100%" style={{ inset: 0 }} />
        </div>
        <div className="absolute inset-y-0 left-1/2 w-full max-w-[400px] -translate-x-1/2 sm:max-w-[640px]">
          <div className="hero-phone absolute left-1/2 top-0 h-[480px] w-[387px] -translate-x-[52%] overflow-hidden sm:h-[640px] sm:w-[516px]">
            <img
              src={phoneImg}
              alt={PHONE_ALT}
              fetchPriority="high"
              className="absolute left-[-46.66%] top-[-14.94%] h-[123.79%] w-[204.76%] max-w-none"
            />
          </div>
          <div className="animate-float absolute left-[2%] top-[230px] sm:left-[6%] sm:top-[300px]" style={{ animationDelay: '-4s' }}>
            <Orb img={orbCounselling} size="var(--orb)" />
          </div>
          <div className="animate-float absolute right-[4%] top-[40px] sm:right-[8%] sm:top-[70px]" style={{ animationDelay: '-2s' }}>
            <Orb img={orbListening} size="var(--orb)" />
          </div>
          <div className="animate-float absolute right-[2%] top-[260px] sm:right-[5%] sm:top-[340px]">
            <Orb img={orbAstro} size="var(--orb)" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </div>
      <div className="section-px relative -mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
        {PILLS.map((p) => (
          <Link key={p.label} to={p.to} className="hero-pill rounded-full border border-lilac bg-white px-4 py-2 sm:px-6 sm:py-3">
            <span className="serif-i text-grad pr-0.5 text-[18px] sm:text-[22px]">{p.label}</span>
          </Link>
        ))}
      </div>
      <div className="section-px mt-6 pb-10">
        <StoreButtons />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[110px] lg:pt-[166px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-260px] top-[-300px] size-[560px] rounded-full md:right-[-420px] md:top-[-460px] md:size-[900px]"
        style={{ background: 'radial-gradient(closest-side, rgba(205,190,251,0.7), rgba(225,216,253,0.35) 45%, rgba(255,255,255,0) 100%)' }}
      />
      <div className="section-px relative flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <span className="inline-flex h-[36px] items-center rounded-full bg-[rgba(214,205,253,0.34)] px-5 font-inter text-[14px] font-medium leading-[20px] text-primary-400 md:h-10 md:text-[18px]">
            India&apos;s Premier Guide Discovery Platform
          </span>
          <h1 className="mb-2 text-[40px] leading-[1.2] tracking-[-1.5px] text-primary-600 sm:text-[52px] lg:text-[70px] lg:leading-[1.25] lg:tracking-[-2px]">
            Connect with the{' '}
            <span className="serif-i text-grad-3 inline-block pr-2 lg:text-[74px]">Right Guide.</span>
          </h1>
          <p className="max-w-[760px] text-[17px] leading-[28px] tracking-[-0.2px] text-primary-400 md:text-[20px] md:leading-[32px]">
            Talk to verified <b className="font-bold">Listening Guides, Counselling Guides, and Astro Guides</b> who help
            you navigate life&apos;s important situations with clarity and trust.
          </p>
        </div>
        <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Link to="/#guides" className="btn-primary">
            Find Your Guide
          </Link>
          <Link to="/how-it-works/" className="btn-outline">
            <span className="text-grad">How Empathy Works</span>
          </Link>
        </div>
      </div>

      <DesktopHeroArt />
      <MobileHeroArt />
    </section>
  );
}
