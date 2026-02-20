import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, User, Tag, Search } from 'lucide-react';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';
import { fetchBlogs } from '../services/blogApi';

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadBlogs() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchBlogs();
        if (!cancelled) {
          setPosts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError('Unable to load blog posts right now.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBlogs();

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const values = new Set(posts.map((post) => post.category).filter(Boolean));
    return ['All', ...Array.from(values)];
  }, [posts]);

  const filtered = posts.filter((post) => {
    const matchCat = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <div>
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-16 sm:px-6 lg:py-20">
        <HeroBackgroundAnimation />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.15), transparent 60%), radial-gradient(ellipse 40% 30% at 80% 20%, rgba(139,92,246,0.1), transparent 50%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            Blog
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            SEO Insights & Link Building Strategies
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Expert tips, case studies, and industry insights to help you build authority
            and grow your rankings.
          </p>

          <div className="mx-auto mt-8 max-w-lg">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-slate-700 bg-slate-800/50 py-3 pl-11 pr-4 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <p className="mt-10 text-slate-500">Loading blog posts...</p>}
        {error && <p className="mt-10 text-red-500">{error}</p>}

        {!loading && !error && featured.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition hover:shadow-lg"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  {post.image ? (
                    <div className="relative h-48 sm:h-56">
                      <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                      <div className="absolute left-4 top-4">
                        <span className="inline-block rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          Featured
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className={`h-48 bg-gradient-to-br ${post.color} p-6 sm:h-56`}>
                      <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        Featured
                      </span>
                      <div className="mt-auto pt-8">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-white/20" />
                          <div>
                            <div className="h-2.5 w-20 rounded bg-white/30" />
                            <div className="mt-1 h-2 w-14 rounded bg-white/20" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Tag size={12} />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-slate-900 transition group-hover:text-indigo-600">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <User size={14} />
                        <span>{post.author}</span>
                        <span>&middot;</span>
                        <span>{post.date}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 transition group-hover:gap-2">
                        Read more
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        {!loading && !error && rest.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition hover:shadow-lg"
              >
                <Link to={`/blog/${post.slug}`} className="flex h-full flex-col">
                  {post.image ? (
                    <div className="relative h-36">
                      <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                      <div className="absolute bottom-3 left-3">
                        <span className="inline-block rounded-full bg-black/35 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className={`relative h-36 bg-gradient-to-br ${post.color}`}>
                      <div className="absolute bottom-3 left-3">
                        <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slate-900 transition group-hover:text-indigo-600">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <div className="flex items-center gap-2">
                        <div className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${post.color} text-xs font-bold text-white`}>
                          {post.author
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <span className="text-xs font-medium text-slate-600">{post.author}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition group-hover:gap-1.5">
                        Read
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium text-slate-400">No articles found.</p>
            <p className="mt-1 text-sm text-slate-400">Try a different category or search term.</p>
          </div>
        )}

        <section className="mt-16 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-50/50 to-violet-50/40 p-8 text-center shadow-soft lg:p-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Need help with your link building strategy?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Our team can build a custom outreach campaign tailored to your niche,
            goals, and budget.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Get a Free Strategy Call
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
