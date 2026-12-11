type Project = {
  name: string
  description: string
  link: string
  video: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

export type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
  /** Publication date, YYYY-MM-DD. */
  date?: string
  /** Set when the post also exists under /pt/blog. */
  pt?: { title: string; description: string }
}

type OpenSource = {
  name: string
  description: string
  link: string
  id: string
}

type SocialLink = {
  label: string
  link: string
}

export type BackgroundItem =
  | { kind: 'school'; id: string; school: string; start: string; end: string }
  | {
      kind: 'project'
      id: string
      name: string
      org: string
      start: string
      end: string
    }
  | { kind: 'credential'; id: string; name: string; org: string; when: string }

export const OPEN_SOURCE: OpenSource[] = [
  {
    name: 'agent-action-gate',
    description:
      'Approval for an action. An uncertain API result stays uncertain until someone reconciles it.',
    link: 'https://lucasaraujonrt.github.io/agent-action-gate/',
    id: 'os-1',
  },
  {
    name: 'agent-media-jobs',
    description:
      'fal.ai jobs with a cost estimate, a spend cap, and a check of the file that comes back.',
    link: 'https://lucasaraujonrt.github.io/agent-media-jobs/',
    id: 'os-2',
  },
  {
    name: 'meta-ops-mcp',
    description:
      'Read Instagram and Meta Ads, and prepare campaign changes for a separate approval.',
    link: 'https://lucasaraujonrt.github.io/meta-ops-mcp/',
    id: 'os-3',
  },
  {
    name: 'agent-task-board',
    description: 'Create, find, and update tasks from a CLI or MCP.',
    link: 'https://lucasaraujonrt.github.io/agent-task-board/',
    id: 'os-4',
  },
  {
    name: 'agent-unknowns',
    description:
      'Assumptions and questions before implementation, in an interactive document.',
    link: 'https://lucasaraujonrt.github.io/agent-unknowns/',
    id: 'os-5',
  },
]

export const PROJECTS: Project[] = [
  {
    name: 'Inker',
    description:
      'Platform for tattoo artists. Agenda, clients, and Kitsune, the studio assistant.',
    link: 'https://inker.me/',
    video: '/inker.mp4',
    id: 'project2',
  },
  {
    name: 'Nomad Explorer',
    description:
      'Led the build of the credit card inside the Nomad app, from concept to launch.',
    link: 'https://www.nomadglobal.com/nomad-explorer-infinite',
    video: '/nomad-explorer.mp4',
    id: 'project1',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Inker',
    title: 'Founder',
    start: '2025',
    end: 'Present',
    link: 'https://inker.me/',
    id: 'work2',
  },
  {
    company: 'Nomad Global',
    title: 'Software Engineer',
    start: '2024',
    end: '2026',
    link: 'https://nomadglobal.com',
    id: 'work1',
  },
  {
    company: 'MB Labs',
    title: 'Software Engineer',
    start: '2022',
    end: '2024',
    link: 'https://mblabs.com.br/',
    id: 'work3',
  },
  {
    company: 'CI&T',
    title: 'Front-end Developer',
    start: 'Jan 2022',
    end: 'Dec 2022',
    link: 'https://ciandt.com/',
    id: 'work4',
  },
  {
    company: 'MB Labs',
    title: 'Software Engineer',
    start: '2020',
    end: '2022',
    link: 'https://mblabs.com.br/',
    id: 'work5',
  },
]

export const BACKGROUND: readonly BackgroundItem[] = [
  {
    kind: 'school',
    id: 'school-puc',
    school: 'Pontifícia Universidade Católica de Campinas',
    start: '2018',
    end: '2022',
  },
  {
    kind: 'project',
    id: 'project-smart-check-in',
    name: 'Smart Check In',
    org: 'PierServ Logistica',
    start: 'Oct 2020',
    end: 'Mar 2021',
  },
  {
    kind: 'credential',
    id: 'credential-omnistack',
    name: 'Semana Omnistack 11',
    org: 'Rocketseat',
    when: 'Apr 2020',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'A tattoo artist asked for tags: from request to feature',
    description:
      'How one request from an Inker user became a feature: the interview, a request list with a status, the scope cut, the stop rule, and the video that showed a bug.',
    link: '/blog/customer-asked-for-tags',
    uid: 'blog-10',
    date: '2026-12-11',
    pt: {
      title: 'Uma tatuadora pediu tags: do pedido à feature',
      description:
        'Como um pedido de uma usuária da Inker virou feature: a entrevista, a lista de pedidos com status, o corte de escopo, a regra de parada e o vídeo que mostrou um bug.',
    },
  },
  {
    title: 'Human approval for AI agents: a one-time link and a PIN',
    description:
      'How an agent asks me before it acts: a one-time link, a 6-digit PIN, lockouts and a race-safe attempt counter, open source in agent-action-gate.',
    link: '/blog/approval-links',
    uid: 'blog-9',
    date: '2026-11-25',
    pt: {
      title:
        'Aprovação humana para agentes de IA: um link de uso único e um PIN',
      description:
        'Como um agente me pergunta antes de agir: link de uso único, PIN de 6 dígitos, bloqueios e um contador de tentativas seguro contra corrida, open source no agent-action-gate.',
    },
  },
  {
    title: 'Instagram Reels as React components',
    description:
      'How we build product reels in Remotion: beats sized by the narration, a small motion vocabulary, and sound effects placed by frame.',
    link: '/blog/reels-in-code',
    uid: 'blog-8',
    date: '2026-11-25',
    pt: {
      title: 'Reels do Instagram como componentes React',
      description:
        'Como a gente monta reels de produto no Remotion: trechos com a duração da narração, um vocabulário pequeno de movimento e sons posicionados por frame.',
    },
  },
  {
    title: 'Live Activities and App Intents in an Expo app',
    description:
      'A lock-screen card with working buttons, driven from React Native: the Objective-C runtime bridge, one idempotent call, and the stale date as the clock.',
    link: '/blog/live-activity-expo',
    uid: 'blog-7',
    date: '2026-11-25',
    pt: {
      title: 'Live Activity e App Intents num app Expo',
      description:
        'Um cartão na tela de bloqueio, com botões que funcionam, controlado pelo React Native: a ponte pelo runtime do Objective-C, uma chamada idempotente e a data de expiração como relógio.',
    },
  },
  {
    title: 'Building Native iOS Widgets with Swift in Expo',
    description:
      'How I used @bacons/apple-targets to build native SwiftUI widgets for React Native without ejecting from Expo.',
    link: '/blog/inker-widgets',
    uid: 'blog-6',
    date: '2026-01-19',
  },
  {
    title: 'Trello API Integration: A Simple Solution for Support Tickets',
    description:
      'Learn how to integrate Trello API to create an organized and visual support ticket system with automatic card creation.',
    link: '/blog/trello',
    uid: 'blog-5',
    date: '2025-07-07',
  },
  {
    title:
      'Sending Logs to Discord with Webhooks: A Cost-Effective Monitoring Solution',
    description:
      'Learn how to implement a functional and cost-free logging system using Discord webhooks for real-time notifications.',
    link: '/blog/discord',
    uid: 'blog-4',
    date: '2025-07-07',
  },
  {
    title: 'Building Inker: a SaaS for tattoo artists, end to end',
    description:
      'What Inker is today and how it is built: the Expo app, the NestJS API, billing across three stores, the Kitsune agent, and the tools that let one person run it.',
    link: '/blog/inker',
    uid: 'blog-3',
    date: '2025-03-23',
  },
  {
    title: 'Create a Signature component in React Native',
    description: 'How to create a signature component',
    link: '/blog/signature-component',
    uid: 'blog-2',
    date: '2025-03-23',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/lucasaraujonrt',
  },
  {
    label: 'Twitter',
    link: 'https://twitter.com/lucasaraujonrt',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/lucasaraujonrt',
  },
  {
    label: 'Instagram',
    link: 'https://www.instagram.com/lucasaraujonrt',
  },
]

export const EMAIL = 'lucasaraujo8186@gmail.com'
