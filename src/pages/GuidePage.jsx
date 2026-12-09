import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { useGetApp } from '../components/modals/GetAppContext.jsx';
import { Link } from '../router.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import HowItWorks from '../components/home/HowItWorks.jsx';
import ConnectNow from '../components/home/ConnectNow.jsx';
import { GUIDE_TYPES, FAQS } from '../data/content.js';

/** One page per Guide category: /listening-guide/, /counselling-guide/, /astro-guide/ */
export default function GuidePage({ type }) {
  const g = GUIDE_TYPES.find((t) => t.key === type);
  const { openGetApp } = useGetApp();
  useDocumentMeta(`${g.italic} Guides — Empathy`, g.text);

  const others = GUIDE_TYPES.filter((t) => t.key !== type);

  return (
    <>
      <section className="section-px relative overflow-hidden bg-white pb-14 pt-[130px] lg:pb-20 lg:pt-[170px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-300px] top-[-320px] size-[520px] rounded-full md:right-[-420px] md:top-[-420px] md:size-[900px]"
          style={{ background: 'radial-gradient(closest-side, rgba(200,184,251,0.6), rgba(255,255,255,0) 100%)' }}
        />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <span className="eyebrow">Our Guides</span>
            <h1 className="text-[44px] leading-[1.1] tracking-[-1.5px] md:text-[60px] lg:text-[70px] lg:tracking-[-2px]">
              <span className="serif-i text-grad pr-2">{g.italic}</span> <span className="text-primary-600">Guides</span>
            </h1>
            <p className="max-w-[540px] text-[18px] leading-[30px] text-muted md:text-[20px] md:leading-[32px]">{g.text}</p>
            <div className="flex flex-wrap gap-2">
              {g.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#f0ebfc] px-[14px] py-[6px] text-[14px] text-primary-400">
                  {t}
                </span>
              ))}
              {g.session && (
                <span className="rounded-full bg-gradient-to-r from-pink to-sky px-[14px] py-[6px] text-[14px] text-white">
                  45 Minute Session
                </span>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={openGetApp} className="btn-primary">
                Talk to a {g.italic} Guide
              </button>
              <Link to="/compare-guides/" className="btn-outline">
                <span className="text-grad">Compare all guides</span>
              </Link>
            </div>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_24px_60px_rgba(67,52,118,0.2)]">
            <img src={g.image} alt={g.alt} className="absolute inset-0 size-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="section-px bg-white pb-16">
        <div className="mx-auto max-w-[900px] rounded-[32px] border border-line bg-[#f8f6ff] p-6 font-inter text-[16px] leading-[27px] text-muted md:p-10 md:text-[17px]">
          {FAQS[2].a}
        </div>
      </section>

      <HowItWorks />
      <ConnectNow />

      <section className="section-px bg-white py-16">
        <div className="container-x flex flex-col items-center gap-6 text-center">
          <h2 className="h-section text-ink">
            Explore other <span className="serif-i text-grad pr-1">Guides.</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((o) => (
              <Link key={o.key} to={o.to} className="rounded-full border border-lilac bg-white px-6 py-3 transition-colors hover:bg-[#f3f0ff]">
                <span className="serif-i text-grad pr-1 text-[22px]">{o.italic} Guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
