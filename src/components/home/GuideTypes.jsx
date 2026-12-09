import { LuArrowRight } from 'react-icons/lu';
import { Link } from '../../router.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { GUIDE_TYPES } from '../../data/content.js';

function Tag({ children, dark, highlight }) {
  const tone = highlight
    ? 'bg-gradient-to-r from-pink to-sky text-white'
    : dark
      ? 'bg-[rgba(255,255,255,0.12)] text-white'
      : 'bg-[#f0ecfb] text-primary-400';
  return <span className={`inline-flex items-center rounded-full px-[14px] py-[6px] text-[13px] ${tone}`}>{children}</span>;
}

/** "One place to find the right one." — the three guide category cards. */
export default function GuideTypes() {
  return (
    <section
      className="section-px py-16 lg:py-[120px]"
      style={{ backgroundImage: 'linear-gradient(125.99deg, #000 4%, #31175a 99.6%)' }}
    >
      <div className="container-x flex flex-col items-center gap-9">
        <SectionHeading
          dark
          eyebrow="Different Expertise. One Trusted Platform."
          eyebrowClass="!border-0 !bg-[rgba(214,205,253,0.15)] !text-lilac"
          plain="One place to find"
          italic="the right one."
        />
        <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUIDE_TYPES.map((g, i) => (
            <Reveal key={g.key} delay={i * 80} className={g.dark ? 'md:col-span-2 lg:col-span-1' : ''}>
              <Link
                to={g.to}
                className={`group flex h-full flex-col gap-6 overflow-hidden rounded-[32px] px-6 pb-6 xl:h-[576px] ${
                  g.dark
                    ? 'card-hover-dark border border-[#6f58d6] bg-gradient-to-b from-[#52438f] to-indigo-card shadow-[0px_8px_32px_0px_rgba(67,52,118,0.3)]'
                    : 'card-hover border-[1.5px] border-line bg-white shadow-[0px_4px_20px_0px_rgba(18,0,97,0.08)]'
                }`}
              >
                <div className="card-media relative -mx-6 h-[240px] overflow-hidden sm:h-[277px]">
                  <img
                    src={g.image}
                    alt={g.alt}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-[50%_30%]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4">
                  <p className="text-[28px] lg:text-[26px] xl:text-[32px]">
                    <span className={`serif-i pr-1 tracking-[-0.64px] ${g.dark ? 'text-grad-light' : 'text-grad'}`}>
                      {g.italic}
                    </span>{' '}
                    <span className={`font-medium ${g.dark ? 'text-lilac' : 'text-indigo'}`}>Guide</span>
                  </p>
                  <p className={`text-[17px] leading-[28px] ${g.dark ? 'text-white' : 'text-muted'}`}>{g.text}</p>
                  <div className="mt-auto flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      {g.tags.map((t) => (
                        <Tag key={t} dark={g.dark}>
                          {t}
                        </Tag>
                      ))}
                      {g.session && <Tag highlight>45 Minute Session</Tag>}
                    </div>
                    <span
                      className={`flex items-center gap-1.5 text-[16px] font-medium ${g.dark ? 'text-[#d4b3fe]' : ''}`}
                    >
                      <span className={g.dark ? '' : 'text-grad'}>Explore</span>
                      <LuArrowRight
                        aria-hidden="true"
                        className={`size-4 transition-transform group-hover:translate-x-1 ${g.dark ? '' : 'text-[#9b3fe0]'}`}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
