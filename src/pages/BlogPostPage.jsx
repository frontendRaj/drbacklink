import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Tag, User } from 'lucide-react';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';
import { fetchBlogBySlug, fetchBlogs } from '../services/blogApi';

export function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadPost() {
      setLoading(true);
      setNotFound(false);
      try {
        const [loadedPost, allPosts] = await Promise.all([fetchBlogBySlug(slug), fetchBlogs()]);
        if (!cancelled) {
          setPost(loadedPost);
          setPosts(allPosts);
        }
      } catch (error) {
        if (!cancelled) {
          setNotFound(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPost();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    const previousTitle = document.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute('content') || '';

    if (post) {
      document.title = post.metaTitle || post.title;
      if (metaDescription) {
        metaDescription.setAttribute('content', post.metaDescription || post.excerpt || '');
      }
    }

    return () => {
      document.title = previousTitle;
      if (metaDescription) {
        metaDescription.setAttribute('content', previousDescription);
      }
    };
  }, [post]);

  const relatedPosts = useMemo(() => {
    if (!post) {
      return [];
    }

    return posts
      .filter((item) => item.slug !== post.slug && item.category === post.category)
      .slice(0, 3);
  }, [post, posts]);

  if (loading) {
    return <div className="mx-auto max-w-4xl px-4 py-20 text-slate-500 lg:px-8">Loading post...</div>;
  }

  if (notFound || !post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Blog not found</h1>
        <p className="mt-3 text-slate-600">The article you requested does not exist.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-16 sm:px-6 lg:py-20">
        <HeroBackgroundAnimation />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.16), transparent 60%), radial-gradient(ellipse 35% 30% at 80% 20%, rgba(139,92,246,0.1), transparent 50%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300"
          >
            <ArrowLeft size={14} />
            Back to Blog
          </Link>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Tag size={14} />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User size={14} />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime}
            </span>
            <span>{post.date}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="h-64 w-full rounded-2xl object-cover sm:h-80"
          />
        ) : (
          <div className={`h-64 rounded-2xl bg-gradient-to-br ${post.color} sm:h-80`} />
        )}
        <article className="mt-10 space-y-6 text-slate-700">
          {post.content.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed sm:text-lg">
              {paragraph}
            </p>
          ))}
        </article>

        {relatedPosts.length > 0 && (
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Related Articles</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.slug}`}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition hover:shadow-lg"
                >
                  <p className="text-xs font-semibold text-indigo-600">{related.category}</p>
                  <h3 className="mt-2 text-base font-bold text-slate-900 transition group-hover:text-indigo-600">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">{related.readTime}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
                    Read article
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
