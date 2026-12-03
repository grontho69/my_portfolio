import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { api } from '../lib/api'

function readingTime(content) {
  const words = (content || '').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export default function BlogPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.posts.getAll()
        setPosts(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message)
      }
      setLoading(false)
    }
    load()
  }, [])

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.excerpt || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span className="section-eyebrow">Engineering Notes</span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-3">
            Technical <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-zinc-400 max-w-xl">
            Articles on full-stack architecture, e-commerce engineering, PostgreSQL optimization, and production SaaS systems.
          </p>
        </motion.div>

        {/* Search */}
        {posts.length > 0 && (
          <div className="mb-8">
            <input
              type="search"
              placeholder="Search articles by title or tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field max-w-md"
            />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
            <p className="text-zinc-500 text-xs font-mono">Loading posts...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="card-glow p-10 text-center">
            <p className="text-red-400 mb-2">⚠️ {error}</p>
            <p className="text-zinc-500 text-sm">Make sure the API server is running.</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="card-glow p-16 text-center">
            <BookOpen size={44} className="text-emerald-500/40 mx-auto mb-4" />
            <h2 className="text-2xl font-display font-bold text-white mb-2">
              {search ? 'No matching posts' : 'Coming Soon'}
            </h2>
            <p className="text-zinc-400 mb-6 text-sm">
              {search ? 'Try a different keyword or tag.' : 'Engineering articles are on the way.'}
            </p>
            <Link to="/" className="btn-secondary inline-flex">
              ← Back to Portfolio
            </Link>
          </div>
        )}

        {/* Posts List */}
        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-5">
            {filtered.map((post, i) => (
              <motion.article
                key={post._id || post.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="card-glow p-6 flex flex-col sm:flex-row gap-6 group block"
                >
                  {post.coverImage && (
                    <div className="w-full sm:w-52 h-36 rounded-xl overflow-hidden flex-shrink-0 bg-dark-800 border border-white/[0.06]">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {post.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.tags.map((tag) => (
                            <span key={tag} className="tag-emerald text-[11px]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <h2 className="text-xl font-display font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {new Date(post.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {readingTime(post.content || post.excerpt || '')} min read
                      </span>
                      <span className="ml-auto flex items-center gap-1 text-emerald-400 group-hover:gap-2 transition-all">
                        Read <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
