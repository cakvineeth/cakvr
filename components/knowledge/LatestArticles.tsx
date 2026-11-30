import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { formatBlogDate, type BlogSummary } from "@/lib/blogs"

// Latest posts from /blogs, shown inside the Knowledge Center.
export default function LatestArticles({ posts }: { posts: BlogSummary[] | null }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md">
      <div className="flex items-center justify-between border-b p-6">
        <h2 className="flex items-center text-2xl font-bold text-ca-darkBlue">
          <BookOpen className="mr-2 h-6 w-6" />
          Latest Articles
        </h2>
        <Link href="/blogs" className="flex items-center gap-1 text-sm font-medium text-ca-purple hover:underline">
          All articles <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {!posts || posts.length === 0 ? (
        <p className="p-8 text-center text-gray-500">
          {posts === null
            ? "Articles are unavailable right now. Please check back shortly."
            : "New articles from our team will appear here."}
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/blogs/${post.slug}`} className="group block p-6 transition-colors hover:bg-gray-50">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                  <span className="rounded-full bg-ca-purple/10 px-2 py-0.5 font-medium text-ca-purple">{post.category}</span>
                  <span>{formatBlogDate(post.publishedAt)}</span>
                  <span>{post.readMinutes} min read</span>
                </div>
                <h3 className="mb-1 text-lg font-semibold text-ca-darkBlue group-hover:text-ca-purple">{post.title}</h3>
                <p className="line-clamp-2 text-sm text-gray-600">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
