import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:
    'Uma tatuadora pediu tags: do pedido à feature em 7 semanas | Lucas Araujo',
  description:
    'Como um pedido de uma usuária da Inker virou feature: a entrevista, a lista de pedidos com status, o corte de escopo, a regra de parada e o vídeo que mostrou um bug.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
