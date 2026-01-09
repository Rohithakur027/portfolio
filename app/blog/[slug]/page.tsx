import type { Metadata } from "next"
import { blogPosts } from "@/components/blog-section"
import { notFound } from "next/navigation"
import BlogPostPageClient from "./BlogPostPageClient"

type BlogPostParams = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((post) => post.id === slug)

  if (!post) {
    return {
      title: "Blog Post Not Found",
    }
  }

  return {
    title: `${post.title} | Rohit Thakur's Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostParams) {
  const { slug } = await params
  const post = blogPosts.find((post) => post.id === slug)

  if (!post) {
    notFound()
  }

  return <BlogPostPageClient params={{ slug }} />
}
