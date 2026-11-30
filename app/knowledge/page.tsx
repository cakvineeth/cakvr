import type { Metadata } from "next"
import KnowledgeContent from "@/components/knowledge/KnowledgeContent"
import LatestArticles from "@/components/knowledge/LatestArticles"
import { getPublishedBlogs } from "@/lib/blogs"

export const metadata: Metadata = {
  title: "Knowledge Center | K Vineeth Reddy & Co LLP",
  description: "Compliance due dates, articles, FAQs, tax calculators and official resources for Indian taxpayers.",
}

export default async function KnowledgePage() {
  const posts = await getPublishedBlogs()
  return <KnowledgeContent articles={<LatestArticles posts={posts ? posts.slice(0, 4) : null} />} />
}
