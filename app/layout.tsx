import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import SmoothScroll from '@/components/common/SmoothScroll'
import CustomCursor from '@/components/common/CustomCursor'
import CommandPalette from '@/components/common/CommandPalette'
import Assistant from '@/components/common/Assistant'
import ThemeProvider from '@/components/common/ThemeProvider'
import AnimatedBackground from '@/components/common/AnimatedBackground'
import Preloader from '@/components/common/Preloader'
import ScrollProgress from '@/components/common/ScrollProgress'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Divyansh Sharma · AI Engineer @ BCG',
  description:
    'Artificial Intelligence Engineer at Boston Consulting Group (BCG). Building intelligent systems at the intersection of AI, data science, and software engineering. IEEE-published researcher.',
  keywords: ['Artificial Intelligence Engineer', 'BCG', 'Generative AI', 'LLM', 'Machine Learning', 'Software Engineer', 'React', 'TypeScript', 'FastAPI', 'Backend'],
  authors: [{ name: 'Divyansh Sharma' }],
  creator: 'Divyansh Sharma',
  openGraph: {
    title: 'Divyansh Sharma · AI Engineer @ BCG',
    description: 'Building intelligent systems at the intersection of AI, data science, and software engineering.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Preloader />
          <AnimatedBackground />
          <SmoothScroll>
            <CustomCursor />
            <ScrollProgress />
            <Navbar />
            <main>{children}</main>
            <CommandPalette />
            <Assistant />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  )
}
