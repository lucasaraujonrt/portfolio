import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:
    'A tattoo artist asked for tags: from request to feature in 7 weeks | Lucas Araujo',
  description:
    'How one request from an Inker user became a feature: the interview, a request list with a status, the scope cut, the stop rule, and the video that showed a bug.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
