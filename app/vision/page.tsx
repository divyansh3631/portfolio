import type { Metadata } from 'next'
import VisionContent from '@/components/sections/Vision'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Vision — Divyansh Sharma',
  description: "Divyansh Sharma's vision for the future of technology, software, and his own journey.",
}

export default function VisionPage() {
  return (
    <>
      <VisionContent />
      <Footer />
    </>
  )
}
