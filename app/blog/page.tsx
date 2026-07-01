import type { Metadata } from 'next'
import BlogIndex from '@/components/sections/BlogIndex'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Blog — Divyansh Sharma',
  description: 'Technical articles on software engineering, backend systems, ML, and building products.',
}

export default function BlogPage() {
  return (
    <>
      <BlogIndex />
      <Footer />
    </>
  )
}
