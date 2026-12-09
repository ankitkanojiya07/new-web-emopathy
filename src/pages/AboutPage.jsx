import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Link } from '../router.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import LogoGlow from '../components/ui/LogoGlow.jsx';
import StoreButtons from '../components/ui/StoreButtons.jsx';
import founderImg from '../assets/images/founder-himani.webp';
import { ABOUT_HERO, ABOUT_STORY, CORE_VALUES, DIRECTION, TEAM, VISION_MISSION } from '../data/about.js';

const lilacBand = 'bg-white';
const chip =
  'rounded-full border border-[#e6e1f5] bg-white px-6 py-3 text-[16px] text-ink shadow-[0_2px_8px_rgba(67,52,118,0.04)] md:px-7 md:py-[14px] md:text-[19px]';

function Hero() {
  return (
    <section className="section-px relative overflow-hidden bg-white pb-16 pt-[130px] lg:pb-20 lg:pt-[170px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-300px] top-[-320px] size-[520px] rounded-full md:right-[-420px] md:top-[-420px] md:size-[900px]"
        style={{ background: 'radial-gradient(closest-side, rgba(200,184,251,0.6), rgba(255,255,255,0) 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-320px] left-[-300px] size-[480px] rounded-full md:bottom-[-420px] md:left-[-380px] md:size-[820px]"
        style={{ background: 'radial-gradient(closest-side, rgba(200,184,251,0.5), rgba(255,255,255,0) 100%)' }}
      />
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center">
        <span className="rounded-full bg-[rgba(214,205,253,0.4)] px-4 py-[6px] text-[16px] font-medium text-primary-400">
          About Us
        </span>
        <h1 className="text-[42px] leading-[1.1] tracking-[-1.5px] text-primary-600 md:text-[58px] lg:text-[70px] lg:tracking-[-2px]">
          Where vision <span className="serif-i text-grad-3 pr-2">met purpose.</span>
        </h1>
        <p className="max-w-[760px] text-[17px] leading-[28px] text-primary-400 md:text-[20px] md:leading-[32px]">
          {ABOUT_HERO.intro}
        </p>
        <Link to="/#guides" className="btn-solid">
          Find Your Guide
        </Link>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section
      className="section-px relative overflow-hidden py-16 lg:py-[120px]"
      style={{ backgroundImage: 'linear-gradient(121.7deg, #000 37.3%, #301759 99.5%)' }}
    >
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <span className="eyebrow-dark">Our Story</span>
          <h2 className="h-section font-normal text-white">
            The story <span className="serif-i text-grad-light pr-1">behind Empathy.</span>
          </h2>
          {ABOUT_STORY.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="text-[17px] leading-[28px] text-white/90 md:text-[18px]">
              {p}
            </p>
          ))}
          <blockquote className="border-l-2 border-lilac pl-5">
            <p className="serif-i text-grad-light text-[22px] leading-[32px] md:text-[24px]">“{ABOUT_STORY.quote}”</p>
          </blockquote>
        </div>
        <Reveal>
          <figure className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] backdrop-blur-sm">
            <div className="relative aspect-[500/330] overflow-hidden">
              <img
                src={founderImg}
                alt="Himani Verma, founder of Empathy"
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-[50%_20%]"
              />
            </div>
            <figcaption className="flex flex-col gap-3 p-6 md:p-8">
              <span className="text-[26px] font-medium text-white md:text-[30px]">{ABOUT_STORY.founderTitle}</span>
              <span className="text-[15px] leading-[25px] text-white/75 md:text-[16px]">{ABOUT_STORY.founderText}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className={`section-px py-16 lg:py-[110px] ${lilacBand}`}>
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {VISION_MISSION.map((v, i) => (
          <Reveal key={v.eyebrow} delay={i * 80}>
            <div className="card-hover flex h-full flex-col items-start gap-5 rounded-[32px] border border-line bg-white p-8 shadow-[0_4px_20px_rgba(18,0,97,0.05)] md:p-12">
              <span className="eyebrow">{v.eyebrow}</span>
              <h2 className="text-[36px] leading-[1.1] tracking-[-1px] text-ink md:text-[46px]">
                Our <span className="serif-i text-grad pr-1">{v.italic}</span>
              </h2>
              <p className="text-[17px] leading-[28px] text-primary-400 md:text-[18px]">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Meaning() {
  return (
    <section className="section-px bg-white py-16 lg:py-[110px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 text-center">
        <span className="eyebrow">What ‘Empathy’ means to us</span>
        <h2 className="serif-i text-grad-3 pr-2 text-[40px] leading-[1.15] md:text-[56px] lg:text-[66px] lg:leading-[76px]">
          Understanding a person&apos;s experience, not just reacting to it.
        </h2>
        <p className="max-w-[680px] text-[17px] leading-[28px] text-muted md:text-[20px] md:leading-[32px]">
          Empathy is the ability to understand someone&apos;s feelings, thoughts, and situation with human sensitivity.
        </p>
        <p className="text-[17px] font-semibold text-[#4a4560] md:text-[20px]">
          That understanding is at the heart of everything we build.
        </p>
      </div>
    </section>
  );
}

function CoreValues() {
  return (
    <section className="section-px bg-white pb-16 lg:pb-[110px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <span className="eyebrow">Our Core Values</span>
          <h2 className="h-section font-normal text-primary-600">
            The principles behind <span className="serif-i text-grad block pr-1">every decision.</span>
          </h2>
          <p className="max-w-[560px] text-[17px] leading-[28px] text-primary-600 md:text-[20px] md:leading-[30px]">
            These principles guide every decision we make — from product to people.
          </p>
        </div>
        <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
          {CORE_VALUES.map((v) => (
            <li key={v} className={chip}>
              {v}
            </li>
          ))}
        </ul>
        <p className="max-w-[640px] text-[17px] font-medium leading-[30px] text-primary-600 md:text-[20px]">
          These principles apply to our users, our Guides, our technology, our communication, and our business practices.
        </p>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section
      className="section-px relative overflow-hidden py-16 lg:py-[100px]"
      style={{ backgroundImage: 'linear-gradient(160deg, #17122a 0%, #1a1430 50%, #120e1f 100%)' }}
    >
      <div aria-hidden="true" className="glow-blob left-[-300px] top-[20%] size-[700px] bg-[rgba(91,74,159,0.45)]" />
      <div className="container-x relative flex flex-col gap-10">
        <h2 className="h-section font-normal text-white">
          Meet the hearts behind <span className="serif-i text-grad-light pr-1">Empathy</span>
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => (
            <Reveal
              as="li"
              key={`${m.name}-${i}`}
              delay={(i % 3) * 80}
              className="card-hover-dark flex flex-col items-center gap-3 rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-6 pb-8 pt-8 text-center"
            >
              <span
                className="mb-2 flex size-[126px] items-center justify-center overflow-hidden rounded-full border-2 border-[#9b61fb]"
                style={{ background: 'radial-gradient(circle at 50% 40%, #664ba1 0%, #5e4398 58%, #32165e 100%)' }}
              >
                {m.photo ? (
                  <img src={m.photo} alt={m.name} loading="lazy" className="size-full object-contain" />
                ) : (
                  <span aria-hidden="true" className="text-[44px] text-white">
                    {m.initial}
                  </span>
                )}
              </span>
              <h3 className="text-[24px] font-normal text-white">{m.name}</h3>
              <p className="text-[14px] font-medium text-[#b9a8f6]">{m.role}</p>
              <p className="max-w-[260px] text-[14px] leading-[21px] text-white/70">{m.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Direction() {
  return (
    <section className="section-px bg-white py-16 lg:py-[110px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <span className="eyebrow">Where we&apos;re going</span>
          <h2 className="h-section font-normal text-primary-600">
            The long-term <span className="serif-i text-grad pr-1">direction.</span>
          </h2>
          <p className="max-w-[680px] text-[17px] leading-[28px] text-primary-600 md:text-[19px] md:leading-[30px]">
            {DIRECTION.intro}
          </p>
        </div>
        <ul className="flex max-w-[860px] flex-wrap justify-center gap-3 md:gap-4">
          {DIRECTION.focus.map((f) => (
            <li key={f} className={`${chip} text-primary-400`}>
              {f}
            </li>
          ))}
        </ul>
        <blockquote className="w-full max-w-[740px] rounded-[24px] border border-[#ddd8ea] bg-white px-6 py-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] md:px-10">
          <p className="serif-i text-grad text-[20px] leading-[32px] md:text-[24px] md:leading-[36px]">{DIRECTION.quote}</p>
        </blockquote>
      </div>
    </section>
  );
}

function TrustVerified() {
  return (
    <section className={`section-px relative overflow-hidden py-16 lg:py-[100px] ${lilacBand}`}>
      <div className="container-x flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="eyebrow">Honest Scope</span>
          <h2 className="h-section font-normal text-primary-600 lg:text-[64px] lg:leading-[72px]">
            Trust, <span className="serif-i text-grad-3 pr-2">verified.</span>
          </h2>
        </div>
        <div
          className="relative w-full overflow-hidden rounded-[28px] px-6 py-12 text-center md:px-12 md:py-16"
          style={{ backgroundImage: 'linear-gradient(180deg, #2b2158 0%, #3d3270 100%)' }}
        >
          <LogoGlow className="left-[-700px] top-[-300px] h-[900px] w-[1000px] opacity-30" />
          <div className="relative flex flex-col items-center gap-7">
            <p className="max-w-[620px] text-[24px] font-semibold leading-[34px] text-white md:text-[30px] md:leading-[40px]">
              Connect with a verified Guide on Empathy, privately, safely, in your language.
            </p>
            <StoreButtons />
            <p className="text-[13px] font-semibold uppercase tracking-[4px] text-white md:text-[18px] md:tracking-[6px]">
              Different expertise. One trusted platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useDocumentMeta(
    'About Us — Empathy',
    'Empathy was founded by Himani Verma to give people access to Listening, Counselling and Astro Guides in one trusted place.',
  );
  return (
    <>
      <Hero />
      <Story />
      <VisionMission />
      <Meaning />
      <CoreValues />
      <Team />
      <Direction />
      <TrustVerified />
    </>
  );
}
