import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Link } from '../router.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

export default function NotFoundPage() {
  useDocumentMeta('Page not found — Empathy');
  return (
    <PageHeader eyebrow="404" plain="We couldn't find" italic="that page." intro="The link may be broken or the page may have moved.">
      <Link to="/" className="btn-primary mt-4">
        Back to home
      </Link>
    </PageHeader>
  );
}
