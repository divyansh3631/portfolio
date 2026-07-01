export type BlogStatus = 'published' | 'draft'

export interface BlogMeta {
  slug: string
  title: string
  principle: string          // the opinionated one-liner / tag
  excerpt: string
  date: string               // display date
  readTime: string
  status: BlogStatus
  accent: string
}

export const POSTS: BlogMeta[] = [
  {
    slug: 'why-i-never-start-coding-first',
    title: 'Why I Never Start Coding First',
    principle: 'Design Thinking',
    excerpt:
      'My instinct used to be: open VS Code, create a repo, start typing. Over time I realised I was solving the wrong problem. Here is the process I follow now, and why understanding people beats choosing a framework.',
    date: 'July 2026',
    readTime: '5 min read',
    status: 'published',
    accent: '#818cf8',
  },
  {
    slug: 'building-features-vs-solving-problems',
    title: 'The Difference Between Building Features and Solving Problems',
    principle: 'Product Thinking',
    excerpt: 'A feature ships. A problem gets solved. They are not the same thing, and knowing the difference changes what you build.',
    date: 'Coming soon',
    readTime: '5 min read',
    status: 'draft',
    accent: '#22d3ee',
  },
  {
    slug: 'production-code-vs-college',
    title: "What Production Code Taught Me That College Couldn't",
    principle: 'Real-World Engineering',
    excerpt: 'Code review, response contracts, and the quiet discipline of shipping to a live platform used by real people.',
    date: 'Coming soon',
    readTime: '6 min read',
    status: 'draft',
    accent: '#34d399',
  },
  {
    slug: 'simplicity-is-harder',
    title: 'Why Simplicity Is Harder Than Complexity',
    principle: 'Craft',
    excerpt: 'Anyone can add. Removing until only the essential remains is the actual work.',
    date: 'Coming soon',
    readTime: '4 min read',
    status: 'draft',
    accent: '#f472b6',
  },
  {
    slug: 'first-100-lines',
    title: 'The First 100 Lines of Code Are the Least Important',
    principle: 'Problem Framing',
    excerpt: 'The decisions that matter happen before the editor is ever open.',
    date: 'Coming soon',
    readTime: '3 min read',
    status: 'draft',
    accent: '#fb923c',
  },
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
