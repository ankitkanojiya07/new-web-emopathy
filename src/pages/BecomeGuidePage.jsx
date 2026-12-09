import { LuArrowUpRight } from 'react-icons/lu';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import TrustSafety from '../components/home/TrustSafety.jsx';
import { JOIN_MENU } from '../data/site.js';
import { FAQS } from '../data/content.js';

const applications = JOIN_MENU.filter((j) => j.external);

export default function BecomeGuidePage() {
  useDocumentMeta('Become a Guide — Empathy', 'Apply to become a Listening, Counselling, or Astro Guide on Empathy.');
  return (
    <>
      <PageHeader eyebrow="Join as a Guide" plain="Guide people through" italic="life's important moments." intro={FAQS[5].a} />
      <section className="section-px bg-white pb-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {applications.map((a, i) => (
            <Reveal key={a.href} delay={i * 80}>
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group flex h-full flex-col gap-4 rounded-[32px] border border-line bg-[#f8f6ff] p-8"
              >
                <span className="flex size-12 items-center justify-center rounded-[16px] bg-lilac-soft text-main transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <LuArrowUpRight aria-hidden="true" className="size-6" />
                </span>
                <h2 className="text-[24px] font-semibold text-ink">{a.label}</h2>
                <p className="text-[16px] text-muted">{a.desc}</p>
                <span className="text-grad mt-auto text-[16px] font-semibold">Apply now ↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      <TrustSafety />
    </>
  );
}
