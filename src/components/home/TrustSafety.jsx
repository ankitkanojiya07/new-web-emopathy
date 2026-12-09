import { LuArrowRight } from 'react-icons/lu';
import { Link } from '../../router.jsx';
import Reveal from '../ui/Reveal.jsx';
import LogoGlow from '../ui/LogoGlow.jsx';
import { TRUST_POINTS } from '../../data/content.js';

/** "Trust is earned before the first conversation begins." */
export default function TrustSafety() {
  return (
    <section
      className="section-px relative overflow-hidden py-16 lg:py-20"
      style={{ backgroundImage: 'linear-gradient(121.7deg, #000 37.3%, #301759 99.5%)' }}
    >
      <LogoGlow className="left-[-874px] top-[219px] h-[1195px] w-[1314px] opacity-80" />
      <div className="container-x relative flex flex-col gap-12 lg:flex-row lg:gap-12 xl:gap-20">
        <div className="flex flex-col items-start gap-8 lg:w-[400px] lg:shrink-0 xl:w-[520px]">
          <span className="eyebrow-dark">Why people trust Empathy</span>
          <h2 className="text-[36px] font-medium leading-[1.15] tracking-[-1.5px] text-white md:text-[46px] lg:text-[52px] lg:leading-[60px] lg:tracking-[-2px]">
            Trust is earned before{' '}
            <span className="serif-i text-grad-light pr-1 font-normal">the first conversation begins.</span>
          </h2>
          <p className="max-w-[460px] font-inter text-[17px] leading-[28px] text-[rgba(255,255,255,0.7)] md:text-[18px]">
            Choosing a Guide is a matter of trust. On Empathy, every Guide earns it before your first conversation.
          </p>
          <Link
            to="/why-empathy/"
            className="flex items-center gap-2 py-2 text-[16px] font-medium text-lilac underline underline-offset-4 transition-colors hover:text-white"
          >
            See how we help you with
            <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ol className="flex flex-1 flex-col gap-[15px] xl:max-w-[680px]">
          {TRUST_POINTS.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 60}
              className={`flex gap-5 py-5 ${i < TRUST_POINTS.length - 1 ? 'border-b border-[rgba(255,255,255,0.08)]' : ''}`}
            >
              <span className="flex size-[52px] shrink-0 items-center justify-center rounded-[16px] bg-[rgba(255,255,255,0.06)] text-[20px] font-semibold text-lilac">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[20px] font-medium text-white md:text-[24px]">{p.title}</h3>
                <p className="font-inter text-[15px] leading-[22px] text-[rgba(255,255,255,0.5)]">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
