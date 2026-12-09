import { LuArrowRight } from 'react-icons/lu';
import { Link } from '../../router.jsx';
import founderImg from '../../assets/images/founder-himani.webp';

/** "Built on a simple belief: the right conversation changes everything." */
export default function OurStory({ showCta = true }) {
  return (
    <section className="section-px bg-white py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-start gap-8 lg:w-[602px]">
          <div className="flex flex-col items-start gap-4">
            <span className="eyebrow">Our Story</span>
            <h2 className="text-[34px] leading-[1.25] tracking-[-1px] md:text-[44px] lg:text-[48px] lg:tracking-[-2px]">
              <span className="serif-i text-grad block pr-1 lg:text-[54px] lg:leading-[66px]">Built on a simple belief:</span>
              <span className="block text-ink lg:leading-[58px]">the right conversation changes everything.</span>
            </h2>
          </div>
          <p className="text-[17px] leading-[28px] text-muted md:text-[20px] md:leading-[32px]">
            Empathy was founded by Himani Verma, who set out to build a platform where people could access 3 types of
            support - Listening Guides, Counselling Guides, and Astro Guides to get an ear on their problems.
          </p>
          {showCta && (
            <Link to="/about/" className="btn-primary !h-12 !gap-[9px] !px-5 !text-[18px]">
              <span className="px-1 font-normal">Read our story</span>
              <LuArrowRight aria-hidden="true" className="size-[20px]" />
            </Link>
          )}
        </div>
        <div className="relative mx-auto aspect-[500/476] w-full max-w-[560px] overflow-hidden rounded-[32px] lg:mx-0 lg:h-[476px] lg:w-[500px] lg:shrink-0">
          <img
            src={founderImg}
            alt="Himani Verma, founder of Empathy"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[50%_20%]"
          />
        </div>
      </div>
    </section>
  );
}
