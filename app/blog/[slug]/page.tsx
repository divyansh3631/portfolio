import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { POSTS, getPost } from '@/data/blog'
import Footer from '@/components/layout/Footer'
import WhyINeverStartCodingFirst from '@/components/blog/posts/WhyINeverStartCodingFirst'

// Map published slugs → their rich components
const POST_COMPONENTS: Record<string, React.ComponentType> = {
  'why-i-never-start-coding-first': WhyINeverStartCodingFirst,
}

export function generateStaticParams() {
  return POSTS.filter((p) => p.status === 'published').map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: `${post.title} · Divyansh Sharma`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }): Promise<React.JSX.Element> {
  const { slug } = await params
  const post = getPost(slug)
  const PostComponent = POST_COMPONENTS[slug]

  if (!post || post.status !== 'published' || !PostComponent) notFound()

  return (
    <>
      <PostComponent />
      <Footer />
    </>
  )
}
