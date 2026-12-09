import { LuBadgeCheck, LuCalendarDays, LuCheck, LuClock, LuGlobe, LuPhoneCall, LuStar } from 'react-icons/lu';
import Reveal from '../ui/Reveal.jsx';
import shreyaImg from '../../assets/images/shreya.webp';
import { PROFILE_CHECKS, SAMPLE_PROFILE as P } from '../../data/content.js';

const CHIP_ICONS = { globe: LuGlobe, star: LuStar, phone: LuPhoneCall, clock: LuClock };
const panel = 'flex flex-col rounded-[24px] border border-[#e2dff5] bg-white p-5 shadow-[0px_4px_4px_rgba(87,0,148,0.04)]';
const panelTitle = 'font-inter text-[18px] font-medium text-plum';

/** "Know exactly who you're consulting, before you begin." — sample Guide profile. */
export default function ProfileTransparency() {
  return (
    <section className="section-px bg-white py-16 lg:py-[100px]">
      <div className="container-x flex flex-col items-center gap-10">
        <div className="flex max-w-[858px] flex-col items-center gap-[14px] text-center">
          <h2 className="text-[34px] leading-[1.2] tracking-[-1px] text-ink-deep md:text-[44px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-2px]">
            Know exactly who you&apos;re consulting, <span className="serif-i text-grad pr-1">before you begin.</span>
          </h2>
          <p className="text-[17px] leading-[28px] text-muted md:text-[20px]">
            Every profile is built for confident decisions and complete transparency.
          </p>
        </div>

        <Reveal className="w-full">
          <div className="grid w-full gap-6 rounded-[32px] border border-[rgba(0,0,0,0.1)] bg-white p-4 shadow-[0px_22px_35px_rgba(58,0,139,0.1)] md:grid-cols-2 md:p-6 xl:grid-cols-3 xl:rounded-[46px]">
            {/* Column 1: photo + identity */}
            <div className="flex flex-col gap-[23px] md:gap-[53px]">
              <div className="relative h-[322px] overflow-hidden rounded-[24px]">
                <img
                  src={shreyaImg}
                  alt="Shreya, a verified Astro Guide"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-[23px]">
                <div className="flex flex-col gap-3">
                  <span className="guide-badge badge-astro flex h-[25px] w-fit items-center rounded-[45px] px-3 text-[11px] font-semibold">
                    {P.badge}
                  </span>
                  <p className="flex items-center gap-2 text-[32px] font-medium tracking-[-1px] text-ink-deep">
                    {P.name}
                    <LuBadgeCheck aria-label="Verified" role="img" className="size-[26px] fill-[#3b82f6] text-white" />
                  </p>
                  <div className="flex h-[39px] w-[130px] items-center justify-between rounded-[65.7px] bg-[#ece2ff] px-5 font-inter text-[13px] font-medium text-ink-deep">
                    <span className="flex items-center gap-[5px]">
                      <LuStar aria-hidden="true" className="size-[14.8px] fill-[#fbbf24] text-[#fbbf24]" />
                      {P.rating}
                    </span>
                    <span className="h-[15px] w-px bg-[rgba(31,18,75,0.2)]" />
                    <span>{P.ageGender}</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-[10px] min-[420px]:grid-cols-2">
                  {P.chips.map((c) => {
                    const Icon = CHIP_ICONS[c.icon];
                    return (
                      <span
                        key={c.text}
                        className="flex h-11 items-center gap-2 rounded-[26px] border border-[#e2dff5] bg-white px-4 font-inter text-[13px] font-medium text-plum"
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-main" />
                        <span className="truncate">{c.text}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 2: about + tags */}
            <div className="flex flex-col gap-6">
              <div className={`${panel} gap-3 xl:h-[267px]`}>
                <h4 className={panelTitle}>About</h4>
                <p className="flex flex-wrap items-center gap-[5px] font-inter text-[14.4px] font-semibold text-plum">
                  {P.specialities.map((s, i) => (
                    <span key={s} className="flex items-center gap-[5px]">
                      {i > 0 && <span className="size-[4.8px] rounded-full bg-plum" />}
                      {s}
                    </span>
                  ))}
                </p>
                <p className="font-inter text-[15px] leading-[27px] text-plum">{P.about}</p>
              </div>
              <div className={`${panel} gap-[23px] xl:h-[333px]`}>
                {P.tagGroups.map((g) => (
                  <div key={g.title} className="flex flex-col gap-3">
                    <h4 className={panelTitle}>{g.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      {g.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-[111px] px-[17.8px] py-[8.9px] font-inter text-[13.3px] font-semibold"
                          style={{ color: g.color, backgroundColor: `${g.color}1a` }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: credentials, stats, availability */}
            <div className="flex flex-col gap-6 md:col-span-2 md:grid md:grid-cols-2 xl:col-span-1 xl:flex">
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className={`${panel} gap-2`}>
                    <h4 className={panelTitle}>Education</h4>
                    <p className="font-inter text-[14px] text-plum">{P.education}</p>
                  </div>
                  <div className={`${panel} gap-2`}>
                    <h4 className={panelTitle}>Certification</h4>
                    <p className="font-inter text-[14px] text-plum">{P.certification}</p>
                  </div>
                </div>
                <div className={`${panel} gap-4`}>
                  <h4 className={panelTitle}>Session Statistics</h4>
                  <div className="flex items-stretch font-inter text-plum">
                    <div className="flex flex-1 flex-col gap-1.5">
                      <span className="text-[32px] font-semibold">{P.successRate}</span>
                      <span className="text-[14px]">Success Rate</span>
                    </div>
                    <span className="mx-4 w-px bg-[#e2dff5]" />
                    <div className="flex flex-1 flex-col gap-1.5">
                      <span className="text-[32px] font-semibold">{P.repeatUsers}</span>
                      <span className="text-[14px]">Repeat Users</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`${panel} gap-4`}>
                <div className="flex items-center justify-between">
                  <h4 className={panelTitle}>Weekly Availability</h4>
                  <LuCalendarDays aria-hidden="true" className="size-[18px] text-main" />
                </div>
                <ul className="flex flex-col gap-1">
                  {P.availability.map(([day, time], i) => (
                    <li
                      key={day}
                      className={`flex justify-between gap-3 py-2 font-inter ${
                        i < P.availability.length - 1 ? 'border-b border-[#e2dff5]' : ''
                      }`}
                    >
                      <span className="w-10 text-[14px] font-semibold text-rose">{day}</span>
                      <span className="flex-1 text-right text-[13px] text-plum">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="grid gap-x-[26px] gap-y-5 font-inter text-[17px] text-[#374151] sm:grid-cols-2 md:text-[21px] lg:max-w-[919px]">
          {PROFILE_CHECKS.map((c) => (
            <li key={c} className="flex items-center gap-4">
              <span className="flex size-[31.5px] shrink-0 items-center justify-center rounded-[15.7px] bg-lilac-soft">
                <LuCheck aria-hidden="true" className="size-[16px] text-main" />
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
