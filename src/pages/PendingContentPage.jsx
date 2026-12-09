import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Link } from '../router.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { CONTACT } from '../data/site.js';

/**
 * Used for pages whose text was not part of the original design (Terms, Privacy, Guide Policy).
 * Replace with the real policy text before going live — see README.md.
 */
export default function PendingContentPage({ title }) {
  useDocumentMeta(`${title} — Empathy`);
  return (
    <PageHeader
      eyebrow="Legal"
      plain={title}
      intro={`This page is being updated. For a copy of our current ${title.toLowerCase()}, email ${CONTACT.email}.`}
    >
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a href={`mailto:${CONTACT.email}`} className="btn-primary">
          Email support
        </a>
        <Link to="/" className="btn-outline">
          <span className="text-grad">Back to home</span>
        </Link>
      </div>
    </PageHeader>
  );
}
