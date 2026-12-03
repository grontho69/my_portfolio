import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react'
import { api } from '../lib/api'

function readingTime(content) {
  const words = (content || '').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.posts.getBySlug(slug)
        setPost(data)
      } catch {
        setNotFound(true)
      }
      setLoading(false)
    }
    load()
  }, [slug])

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    )

  if (notFound)
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="card-glow p-12 text-center max-w-md w-full">
          <h1 className="text-3xl font-display font-bold text-white mb-3">Post Not Found</h1>
          <p className="text-zinc-400 text-sm mb-6">
            This post doesn't exist or hasn't been published yet.
          </p>
          <Link to="/blog" className="btn-secondary inline-flex">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        {post.coverImage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden mb-8 h-64 sm:h-80 border border-white/10"
          >
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="tag-emerald">
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500 mb-8 pb-6 border-b border-white/[0.08]">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {new Date(post.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {readingTime(post.content || '')} min read
            </span>
          </div>
        </motion.div>

        <div className="prose-custom">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h1 className="text-3xl font-display font-bold text-white mt-8 mb-4">{children}</h1>,
              h2: ({ children }) => <h2 className="text-2xl font-display font-bold text-zinc-100 mt-6 mb-3">{children}</h2>,
              h3: ({ children }) => <h3 className="text-xl font-display font-bold text-zinc-200 mt-4 mb-2">{children}</h3>,
              p: ({ children }) => <p className="text-zinc-300 leading-relaxed mb-4">{children}</p>,
              a: ({ href, children }) => (
                <a href={href} className="text-emerald-400 hover:text-emerald-300 underline" target="_blank" rel="noreferrer">
                  {children}
                </a>
              ),
              code: ({ inline, children }) =>
                inline ? (
                  <code className="px-1.5 py-0.5 rounded text-sm text-emerald-300 font-mono bg-emerald-500/10 border border-emerald-500/20">
                    {children}
                  </code>
                ) : (
                  <code className="block p-4 rounded-xl text-sm font-mono text-zinc-200 overflow-x-auto mb-4 bg-dark-800 border border-white/10">
                    {children}
                  </code>
                ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-emerald-500 pl-4 my-4 text-zinc-400 italic">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => <ul className="list-none space-y-2 mb-4">{children}</ul>,
              li: ({ children }) => (
                <li className="flex items-start gap-2 text-zinc-300">
                  <span className="text-emerald-400 mt-1 flex-shrink-0">▸</span>
                  <span>{children}</span>
                </li>
              ),
              img: ({ src, alt }) => <img src={src} alt={alt} className="rounded-xl w-full my-6 border border-white/10" />,
              hr: () => <hr className="border-white/10 my-8" />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row gap-4 items-center justify-between">
          <Link to="/blog" className="btn-secondary text-sm">
            ← All Posts
          </Link>
          <Link to="/#contact" className="btn-primary text-sm">
            <span>Get in Touch →</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
