/**
 * Eyebrow + heading (plain part + gradient italic part) + optional intro text.
 * `dark` switches colours for dark backgrounds. `breakItalic` puts the italic part on its own line.
 */
export default function SectionHeading({
  eyebrow,
  eyebrowClass = '',
  plain,
  italic,
  intro,
  dark = false,
  align = 'center',
  breakItalic = false,
  as: Heading = 'h2',
}) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {eyebrow && <span className={`${dark ? 'eyebrow-dark' : 'eyebrow'} ${eyebrowClass}`}>{eyebrow}</span>}
      <Heading className="h-section font-normal">
        <span className={dark ? 'text-white' : 'text-ink'}>{plain}</span>
        {italic && !breakItalic && ' '}
        {italic && (
          <span className={`serif-i ${dark ? 'text-grad-light' : 'text-grad'} ${breakItalic ? 'block' : ''} pr-1`}>
            {italic}
          </span>
        )}
      </Heading>
      {intro && (
        <p
          className={`max-w-[800px] text-[17px] leading-[28px] md:text-[20px] md:leading-[30px] ${
            dark ? 'text-[rgba(255,255,255,0.7)]' : 'text-muted'
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
