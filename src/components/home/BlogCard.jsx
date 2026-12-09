import { Link } from '../../router.jsx';

/** Blog article preview card with a blurred backdrop behind the cover image. */
export default function BlogCard({ post }) {
  return (
    <Link
      to={`/blogs/${post.slug}/`}
      className="card-hover group flex h-full flex-col gap-6 rounded-[32px] border border-line bg-white px-6 pb-8 pt-6 shadow-[0px_4px_12px_0px_rgba(58,48,105,0.04)]"
    >
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-lilac via-[#a990d4] to-[#433476]">
        <img
          src={post.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 size-full scale-110 object-cover opacity-70 blur-xl"
        />
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="absolute inset-0 size-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col items-start gap-3">
        <span className="rounded-full bg-[rgba(214,205,253,0.34)] px-4 py-[5px] text-[12px] font-semibold uppercase tracking-[1px] text-primary-400">
          {post.category}
        </span>
        <h3 className="text-[22px] font-semibold leading-[30px] text-ink">{post.title}</h3>
        <p className="text-[16px] leading-6 text-muted">{post.excerpt}</p>
        <p className="mt-auto pt-2 font-inter text-[13px] text-[#9181b0]">
          {post.author} · {post.minutes} min read
        </p>
      </div>
    </Link>
  );
}
