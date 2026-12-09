import { LuBriefcase, LuHeart, LuSun } from 'react-icons/lu';
import Reveal from '../ui/Reveal.jsx';
import { SUPPORT_AREAS } from '../../data/content.js';

const ICONS = { heart: LuHeart, sun: LuSun, briefcase: LuBriefcase };

/** "Life doesn't come with a manual." — why people seek support. */
export default function SupportAreas() {
  return (
    <section className="section-px bg-white py-16 lg:py-[120px]">
      <div className="container-x flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:gap-14 xl:gap-[89px]">
        <div className="flex flex-col gap-6 lg:w-[440px] lg:shrink-0 xl:w-[571px]">
          {SUPPORT_AREAS.map((area, i) => {
            const Icon = ICONS[area.icon];
            return (
              <Reveal key={area.title} delay={i * 80}>
                <div
                  className={`flex flex-col gap-5 rounded-[32px] border p-6 md:p-9 ${
                    area.dark
                      ? 'card-hover-dark border-[#6f58d6] bg-gradient-to-b from-[#52438f] to-indigo-card'
                      : 'card-hover border-line bg-[#f1eefe]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex size-12 items-center justify-center rounded-[14px] ${
                        area.dark ? 'bg-[rgba(255,255,255,0.1)] text-white' : 'bg-[#ddd6fa] text-indigo'
                      }`}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3
                      className={`text-[21px] font-semibold leading-[32px] md:text-[24px] ${
                        area.dark ? 'text-white' : 'text-primary-600'
                      }`}
                    >
                      {area.title}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {area.items.map((item, j) => (
                      <li
                        key={item + j}
                        className={`rounded-full px-4 py-[7px] text-[14px] ${
                          area.dark ? 'bg-[rgba(255,255,255,0.1)] text-white' : 'bg-white text-primary-400'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="flex flex-col items-start gap-4">
          <span className="eyebrow">Why do people seek support</span>
          <h2 className="text-[42px] leading-[1.15] tracking-[-1.5px] md:text-[56px] lg:text-[52px] lg:leading-[62px] xl:text-[72.6px] xl:leading-[88.7px] xl:tracking-[-2.6px]">
            <span className="block text-ink">Life doesn&apos;t come</span>
            <span className="serif-i text-grad block pr-2">with a manual.</span>
          </h2>
          <p className="max-w-[571px] text-[17px] leading-[28px] text-muted md:text-[20px] md:leading-[32px]">
            Many of life&apos;s challenges don&apos;t need medical treatment. They need the right human conversation -
            and the right Guide to have it with.
          </p>
        </div>
      </div>
    </section>
  );
}
