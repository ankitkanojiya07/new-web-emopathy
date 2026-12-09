import { FaWhatsapp } from 'react-icons/fa6';
import { LuMail } from 'react-icons/lu';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import StoreButtons from '../components/ui/StoreButtons.jsx';
import { CONTACT } from '../data/site.js';

export default function ContactPage() {
  useDocumentMeta('Contact — Empathy', `Reach Empathy support at ${CONTACT.email} or on WhatsApp ${CONTACT.whatsappDisplay}.`);
  const cards = [
    {
      icon: <LuMail className="size-6" aria-hidden="true" />,
      title: 'Email us',
      text: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      external: false,
    },
    {
      icon: <FaWhatsapp className="size-6" aria-hidden="true" />,
      title: 'WhatsApp',
      text: CONTACT.whatsappDisplay,
      href: CONTACT.whatsappUrl,
      external: true,
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        plain="We're here"
        italic="to help."
        intro="Questions about the app, your account, or becoming a Guide? Reach our support team directly."
      />
      <section className="section-px bg-white pb-20">
        <div className="mx-auto grid max-w-[860px] gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card-hover flex min-w-0 items-center gap-4 rounded-[28px] border border-line bg-[#f8f6ff] p-5 sm:gap-5 sm:rounded-[32px] sm:p-7"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-[18px] bg-lilac-soft text-main">{c.icon}</span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[14px] font-semibold uppercase tracking-[1.5px] text-[#a69cc2]">{c.title}</span>
                <span className="break-words text-[17px] font-medium text-ink sm:text-[19px]">{c.text}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-[860px] flex-col items-center gap-4 text-center">
          <p className="text-[17px] text-muted">The fastest way to talk to a Guide is through the app.</p>
          <StoreButtons />
          <p className="mt-6 max-w-[640px] font-inter text-[13px] leading-[21px] text-[#9181b0]">
            Empathy is not an emergency service. If you are in crisis, please contact local emergency services immediately.
          </p>
        </div>
      </section>
    </>
  );
}
