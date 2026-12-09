import { Link } from '../../router.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { STEPS } from '../../data/content.js';

/** "Finding the right Guide is simple." — four steps. */
export default function HowItWorks({ showCta = true }) {
  return (
    <section className="section-px bg-white py-16 lg:py-[100px]">
      <div className="container-x flex flex-col items-center gap-10 lg:gap-[51px]">
        <SectionHeading
          eyebrow="How It Works"
          eyebrowClass="!bg-lilac-soft !text-main !text-[12px] !tracking-[2px]"
          plain="Finding the right Guide is"
          italic="simple."
        />
        <ol className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 80}
              className="card-hover step-card flex h-full flex-col gap-5 rounded-[32px] border border-line bg-white p-8 shadow-[0px_4px_4px_rgba(87,0,148,0.04)] xl:min-h-[291px]"
            >
              <span className="step-num flex size-12 items-center justify-center rounded-[24px] bg-lilac-soft">
                <span className="text-grad text-[20px] font-bold">{i + 1}</span>
              </span>
              <h3 className="text-[22px] font-semibold leading-[28px] text-ink-deep">{s.title}</h3>
              <p className="text-[15px] leading-[23px] text-[#6b7280]">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        {showCta && (
          <Link to="/#guides" className="btn-solid">
            Find Your Guide
          </Link>
        )}
      </div>
    </section>
  );
}
