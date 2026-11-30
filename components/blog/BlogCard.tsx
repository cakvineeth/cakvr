import Link from "next/link"
import { BookOpen, Calendar, Clock } from "lucide-react"
import { formatBlogDate, type BlogSummary } from "@/lib/blogs"

// One published post, as shown on /blogs, the home page and the Knowledge Center.
export default function BlogCard({ post }: { post: BlogSummary }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="card-lift group flex w-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
    >
      {post.coverImageUrl ? (
        <div className="shimmer-bg h-44 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex h-44 items-center justify-center bg-gradient-to-br from-ca-darkBlue to-ca-purple">
          <BookOpen className="h-10 w-10 text-white/60 transition-transform duration-500 group-hover:scale-110" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-ca-purple">{post.category}</span>
        <h3 className="mb-2 text-lg font-bold leading-snug text-ca-darkBlue transition-colors duration-300 group-hover:text-ca-purple">
          {post.title}
        </h3>
        <p className="mb-4 line-clamp-3 flex-1 text-sm text-gray-600">{post.excerpt}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatBlogDate(post.publishedAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readMinutes} min read
          </span>
          <span>by {post.authorName}</span>
        </div>
      </div>
    </Link>
  )
}
