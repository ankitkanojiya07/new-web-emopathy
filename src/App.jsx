import { useRouter } from './router.jsx';
import Layout from './components/layout/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import GuidePage from './pages/GuidePage.jsx';
import BecomeGuidePage from './pages/BecomeGuidePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PendingContentPage from './pages/PendingContentPage.jsx';
import { BlogArticlePage, BlogListPage } from './pages/BlogPages.jsx';
import AboutPage from './pages/AboutPage.jsx';
import { CompareGuidesPage, FaqPage, HowItWorksPage, WhyEmpathyPage } from './pages/InfoPages.jsx';

// Every page on the site. Paths always end with "/".
const ROUTES = {
  '/': () => <HomePage />,
  '/listening-guide/': () => <GuidePage type="listening" />,
  '/counselling-guide/': () => <GuidePage type="counselling" />,
  '/astro-guide/': () => <GuidePage type="astro" />,
  '/compare-guides/': () => <CompareGuidesPage />,
  '/how-it-works/': () => <HowItWorksPage />,
  '/why-empathy/': () => <WhyEmpathyPage />,
  '/about/': () => <AboutPage />,
  '/become-a-guide/': () => <BecomeGuidePage />,
  '/faq/': () => <FaqPage />,
  '/contact/': () => <ContactPage />,
  '/blogs/': () => <BlogListPage />,
  '/terms/': () => <PendingContentPage title="Terms & Conditions" />,
  '/privacy/': () => <PendingContentPage title="Privacy Policy" />,
  '/guide-policy/': () => <PendingContentPage title="Guide Policy" />,
};

function resolve(path) {
  if (ROUTES[path]) return ROUTES[path]();
  const blog = path.match(/^\/blogs\/([^/]+)\/$/);
  if (blog) return <BlogArticlePage slug={blog[1]} />;
  return <NotFoundPage />;
}

export default function App() {
  const { path } = useRouter();
  // key={path} remounts the page so reveal animations replay on navigation.
  return (
    <Layout>
      <div key={path}>{resolve(path)}</div>
    </Layout>
  );
}
