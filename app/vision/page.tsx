import type { Metadata } from 'next'
import VisionContent from '@/components/sections/Vision'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Vision · Divyansh Sharma',
  description: "Divyansh Sharma's vision for building intelligent, scalable systems at the intersection of AI, data science, and software engineering.",
}

export default function VisionPage() {
  return (
    <>
      <VisionContent />
      <Footer />
    </>
  )
}
