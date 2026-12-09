/** Top banner used on inner pages (below the floating navbar). */
export default function PageHeader({ eyebrow, plain, italic, intro, children }) {
  return (
    <section className="section-px relative overflow-hidden bg-white pb-12 pt-[130px] lg:pb-16 lg:pt-[180px]">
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
      <div className="relative mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="text-[38px] leading-[1.12] tracking-[-1.5px] text-primary-600 md:text-[52px] lg:text-[60px] lg:tracking-[-2px]">
          {plain} {italic && <span className="serif-i text-grad pr-2">{italic}</span>}
        </h1>
        {intro && <p className="max-w-[720px] text-[17px] leading-[28px] text-muted md:text-[20px] md:leading-[32px]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
