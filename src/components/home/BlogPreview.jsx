import { Link } from '../../router.jsx';
import Reveal from '../ui/Reveal.jsx';
import BlogCard from './BlogCard.jsx';
import { BLOG_POSTS } from '../../data/content.js';

/** "Perspectives on life, clarity, and wellbeing." */
export default function BlogPreview() {
  return (
    <section id="blog" className="section-px scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="container-x flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-start gap-4">
          <span className="eyebrow">From our Guides</span>
          <div className="flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="h-section font-normal">
              <span className="text-ink">Perspectives on life,</span>
              <span className="serif-i text-grad block pr-1">clarity, and wellbeing.</span>
            </h2>
            <Link to="/blogs/" className="inline-flex shrink-0 items-center py-2 text-[18px] font-semibold text-main hover:underline">
              View all articles →
            </Link>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-[25px]">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 80}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
