import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Link } from '../router.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import BlogCard from '../components/home/BlogCard.jsx';
import { BLOG_POSTS } from '../data/content.js';
import NotFoundPage from './NotFoundPage.jsx';

export function BlogListPage() {
  useDocumentMeta('Blog — Empathy', 'Perspectives on life, clarity, and wellbeing from Empathy Guides.');
  return (
    <>
      <PageHeader eyebrow="From our Guides" plain="Perspectives on life," italic="clarity, and wellbeing." />
      <section className="section-px bg-white pb-20">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 80}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

/**
 * Article page. Only the title, cover and opening lines exist in the original design.
 * Add the full article text to a `body` array on the post in src/data/content.js
 * (one string per paragraph) and it will render here.
 */
export function BlogArticlePage({ slug }) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  useDocumentMeta(post ? `${post.title} — Empathy` : 'Page not found — Empathy', post?.excerpt);
  if (!post) return <NotFoundPage />;

  return (
    <article className="section-px bg-white pb-20 pt-[130px] lg:pt-[170px]">
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        <Link to="/blogs/" className="inline-flex w-fit items-center py-2 text-[15px] font-medium text-main hover:underline">
          ← All articles
        </Link>
        <span className="w-fit rounded-full bg-[rgba(214,205,253,0.34)] px-4 py-[5px] text-[12px] font-semibold uppercase tracking-[1px] text-primary-400">
          {post.category}
        </span>
        <h1 className="text-[36px] leading-[1.15] tracking-[-1px] text-ink md:text-[48px]">{post.title}</h1>
        <p className="font-inter text-[14px] text-[#9181b0]">
          {post.author} · {post.minutes} min read
        </p>
        <div className="relative aspect-[2/1] overflow-hidden rounded-[28px] bg-gradient-to-br from-lilac via-[#a990d4] to-[#433476]">
          <img src={post.image} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-110 object-cover opacity-70 blur-xl" />
          <img src={post.image} alt={post.title} className="absolute inset-0 size-full object-contain" />
        </div>
        <div className="flex flex-col gap-5 text-[18px] leading-[31px] text-[#3d3656]">
          {(post.body ?? [post.excerpt]).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {!post.body && (
          <p className="rounded-[20px] border border-line bg-[#f8f6ff] p-5 text-[15px] text-muted">
            The full article is being added to the website. Read more stories from our Guides in the Empathy app.
          </p>
        )}
      </div>
    </article>
  );
}
