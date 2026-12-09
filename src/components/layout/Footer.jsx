import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa6';
import { Link } from '../../router.jsx';
import Logo from '../ui/Logo.jsx';
import StoreButtons from '../ui/StoreButtons.jsx';
import { CONTACT, FOOTER_COLUMNS, LEGAL_LINKS, SOCIAL } from '../../data/site.js';

const SOCIAL_ICONS = {
  Instagram: <FaInstagram className="size-[22px] text-[#e4405f]" />,
  Facebook: <FaFacebook className="size-[22px] text-[#1877f2]" />,
  YouTube: <FaYoutube className="size-[24px] text-[#ff0000]" />,
  LinkedIn: <FaLinkedin className="size-[22px] text-[#2d8cff]" />,
};

const colTitle = 'text-[14px] font-bold uppercase leading-[18px] tracking-[1.7px] text-[#a69cc2]';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="glow-blob right-[-260px] top-[-300px] size-[720px] bg-[rgba(67,52,118,0.7)]" />
      <div aria-hidden="true" className="glow-blob bottom-[-360px] left-[-300px] size-[700px] bg-[rgba(67,52,118,0.45)]" />

      <div className="container-x section-px relative pb-8 pt-[52px] xl:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex max-w-[429px] flex-col gap-6 lg:w-[429px] lg:shrink-0">
            <Logo variant="footer" />
            <p className="font-inter text-[16px] font-bold leading-[24px]">A Human Conversation &amp; Guidance Platform</p>
            <p className="text-[18px] leading-[24px] tracking-[-0.4px] opacity-90">
              Connect with verified Listening Guides, Counselling Guides, and Astro Guides. Professional, human-first
              guidance with privacy, safety, and real connection - all in one app.
            </p>
            <p className="font-inter text-[12px] font-bold leading-[20px] tracking-[1.8px]">
              DIFFERENT EXPERTISE. ONE TRUSTED PLATFORM.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:flex lg:gap-2">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-6 lg:w-[180px]">
                <p className={colTitle}>{col.title}</p>
                <ul className="flex flex-col gap-[18px] font-inter text-[16px] leading-[22px]">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="transition-colors hover:text-lilac">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 flex flex-col gap-6 sm:col-span-1 lg:w-[230px]">
              <p className={colTitle}>Support &amp; Legal</p>
              <ul className="flex flex-col gap-6 font-inter text-[16px] leading-[22px]">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-lilac">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lilac">
                    WhatsApp: {CONTACT.whatsappDisplay}
                  </a>
                </li>
                {LEGAL_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="transition-colors hover:text-lilac">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <StoreButtons align="start" />
          <div className="flex gap-4">
            {SOCIAL.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex size-[50px] items-center justify-center rounded-[57px] border border-[rgba(255,255,255,0.15)] transition-colors hover:bg-[rgba(255,255,255,0.08)]"
              >
                {SOCIAL_ICONS[s.name]}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-[26px] h-px w-full bg-[rgba(255,255,255,0.12)]" />
        <div className="mt-[26px] flex flex-col gap-4 font-inter text-[13px] text-[#a69cc2]">
          <p className="leading-[21px]">
            Empathy provides professional human guidance and is not a substitute for medical, psychiatric, clinical,
            legal, or emergency services. If you are in crisis, please contact local emergency services immediately.
          </p>
          <p className="leading-[18px]">© {new Date().getFullYear()} Empathy Solutions Soft LLP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
