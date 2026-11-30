import Link from "next/link"
import { ArrowRight } from "lucide-react"
import BlogCard from "@/components/blog/BlogCard"
import Reveal from "@/components/motion/Reveal"
import type { BlogSummary } from "@/lib/blogs"

// The three newest posts approved in Manager Pro. Hidden until there is at least one.
export default function LatestPosts({ posts }: { posts: BlogSummary[] }) {
  if (posts.length === 0) return null
  return (
    <section className="bg-ca-lightGray py-20" aria-labelledby="latest-posts-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:px-8 2xl:max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-ca-purple">From our desk</p>
            <h2 id="latest-posts-heading" className="text-3xl font-bold text-ca-darkBlue md:text-4xl">
              Latest articles
            </h2>
          </div>
          <Link href="/blogs" className="flex items-center gap-1 text-sm font-medium text-ca-purple hover:underline">
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 120} className="flex">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
