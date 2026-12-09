import SectionHeading from '../ui/SectionHeading.jsx';
import LogoGlow from '../ui/LogoGlow.jsx';
import { LANGUAGES } from '../../data/content.js';

/** "Guidance in the language you think in." */
export default function Languages() {
  return (
    <section className="section-px relative overflow-hidden bg-night py-16 lg:py-20">
      <div aria-hidden="true" className="glow-blob right-[-260px] top-[-300px] size-[700px] bg-[rgba(67,52,118,0.55)]" />
      <LogoGlow className="left-[-924px] top-[32px] h-[1195px] w-[1314px] opacity-90" />
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center gap-10 text-center lg:gap-[58px]">
        <SectionHeading
          dark
          plain="Guidance in the language"
          italic="you think in."
          breakItalic
          intro="Empathy supports conversations in English, Hindi, and twelve regional languages."
        />
        <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
          {LANGUAGES.map((lang) => (
            <li
              key={lang}
              className="rounded-[32px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-5 py-3 font-inter text-[16px] font-medium text-white transition-colors hover:bg-[rgba(255,255,255,0.1)] md:px-6 md:py-[14px] md:text-[18px]"
            >
              {lang}
            </li>
          ))}
          <li className="rounded-[32px] border border-[rgba(214,205,253,0.2)] bg-[rgba(255,255,255,0.04)] px-5 py-3 font-inter text-[16px] font-medium text-lilac md:px-6 md:py-[14px] md:text-[18px]">
            + more
          </li>
        </ul>
      </div>
    </section>
  );
}
