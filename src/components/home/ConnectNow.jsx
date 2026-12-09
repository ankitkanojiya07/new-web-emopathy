import { LuCalendarDays, LuZap } from 'react-icons/lu';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { useGetApp } from '../modals/GetAppContext.jsx';

/** "Talk now, or book dedicated time." — instant vs scheduled sessions. */
export default function ConnectNow() {
  const { openGetApp } = useGetApp();
  return (
    <section className="section-px bg-white py-16 lg:py-[100px]">
      <div className="container-x flex flex-col items-center gap-10 lg:gap-14">
        <SectionHeading
          eyebrow="Connect Now"
          eyebrowClass="!bg-lilac-soft !text-main !text-[12px] !tracking-[2px]"
          plain="Talk now, or book"
          italic="dedicated time."
        />
        <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <div
              className="card-hover-dark flex h-full flex-col items-start gap-8 rounded-[32px] p-7 md:p-12 lg:min-h-[528px]"
              style={{ backgroundImage: 'linear-gradient(174.1deg, #1f124b 0%, #433476 99.6%)' }}
            >
              <span className="rounded-[20px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.1)] px-[14px] py-[6px] text-[12px] font-semibold uppercase tracking-[2px] text-[rgba(255,255,255,0.8)]">
                Instant Consultation
              </span>
              <div className="flex flex-col gap-[25px]">
                <div className="flex flex-col gap-[14px]">
                  <LuZap aria-hidden="true" className="size-12 stroke-[1.4] text-[#a49ede]" />
                  <h3 className="text-[26px] font-semibold leading-[34px] text-white md:text-[32px] md:leading-[40px]">
                    Connect with an available Guide immediately.
                  </h3>
                </div>
                <p className="font-inter text-[17px] leading-[26px] text-[rgba(255,255,255,0.7)]">
                  Connect with an available Guide immediately. Start a conversation today, on your own pace.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Available 24/7', 'No booking needed', 'Start in seconds'].map((t) => (
                  <span
                    key={t}
                    className="rounded-[20px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] px-4 py-2 font-inter text-[14px] text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={openGetApp}
                className="mt-auto rounded-[40px] bg-white px-7 py-[14px] text-[16px] font-semibold text-ink transition-colors hover:bg-lilac-soft"
              >
                Connect instantly
              </button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card-hover flex h-full flex-col items-start gap-8 rounded-[32px] border border-line bg-white p-7 md:p-12 lg:min-h-[528px]">
              <span className="rounded-[20px] bg-lilac-soft px-[14px] py-[6px] text-[12px] font-semibold uppercase tracking-[2px] text-main">
                Schedule an Advance Consultation
              </span>
              <div className="flex flex-col gap-[25px]">
                <div className="flex flex-col gap-[14px]">
                  <LuCalendarDays aria-hidden="true" className="size-12 stroke-[1.4] text-main" />
                  <h3 className="text-[26px] font-semibold leading-[34px] text-ink-deep md:text-[32px] md:leading-[40px]">
                    Dedicated, focused time with your Guide.
                  </h3>
                </div>
                <p className="font-inter text-[17px] leading-[26px] text-[#6b7280]">
                  Book a session at your preferred time. Ideal for planning, preparation, expertise, detailed sessions and
                  more.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Choose your time', 'Pick your Guide', 'Deeper sessions'].map((t) => (
                  <span key={t} className="rounded-[20px] bg-[#f3f0ff] px-4 py-2 font-inter text-[14px] text-main">
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={openGetApp}
                className="mt-auto rounded-[40px] border-[1.5px] border-[#433476] px-7 py-[14px] text-[16px] font-semibold text-[#433476] transition-colors hover:bg-[#f3f0ff]"
              >
                Schedule a session
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
