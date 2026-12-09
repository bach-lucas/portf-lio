import type { Locale } from './site'

const projectTypeNames = {
  pt: { design: 'Web design', code: 'Código' },
  en: { design: 'Web design', code: 'Code' },
} satisfies Record<Locale, Record<string, string>>

type ProjectType = keyof typeof projectTypeNames.pt

export const projectTypes = Object.values(projectTypeNames.pt)

export type Project = { title: string; description: string; type: string; number: string; visual: string; word: string; symbol: string; detail: string; image?: string; url?: string }

type ProjectText = { title?: string; description: string; detail: string }

const formatIndex = (value: number) => String(value).padStart(2, '0')

// `title` no texto de um idioma substitui o nome comum só naquele idioma
const projectList: ({ title: string; type: ProjectType; visual: string; word: string; symbol: string; image?: string; url?: string } & Record<Locale, ProjectText>)[] = [
  {
    title: 'Connect Executive Hub', type: 'code', visual: 'visual-shot', word: 'connect', symbol: '◎', image: '/connect-hub-home.jpg', url: 'https://connectexecutivehub.com',
    pt: { description: 'Na plataforma de uma confraria de executivos, criei as campanhas de e-mail e WhatsApp, o bot de RSVP no WhatsApp e a gestão de administradores com log de auditoria.', detail: 'Contribuição: automações, integrações e segurança' },
    en: { description: 'On an executive community’s platform, I built the email and WhatsApp campaigns, the WhatsApp RSVP bot and admin management with an audit log.', detail: 'Contribution: automations, integrations and security' },
  },
  {
    title: 'CRM Connect', type: 'code', visual: 'visual-shot', word: 'crm', symbol: '◇', image: '/connect-crm-login.jpg',
    pt: { description: 'Em um CRM interno feito em equipe, cuidei da segurança (RLS e endpoints públicos), da sincronização com o HubSpot e do login com Google por convite.', detail: 'Contribuição: segurança, integrações e acesso' },
    en: { description: 'On an internal CRM built as a team, I handled security (RLS and public endpoints), the HubSpot sync and invite-only Google sign-in.', detail: 'Contribution: security, integrations and access' },
  },
  {
    title: 'Leading the Change 2027', type: 'design', visual: 'visual-shot', word: 'change', symbol: '↗', image: '/leading-change-home.jpg', url: 'https://leadingchange.connectexecutivehub.com',
    pt: { description: 'No site do programa executivo do Connect com a NOVA SBE, redesenhei a home com animações, criei a página da imersão em Lisboa, a pré-matrícula com Pix e o bot de WhatsApp.', detail: 'Contribuição: design, pagamento e WhatsApp' },
    en: { description: 'On the website for Connect’s executive program with NOVA SBE, I redesigned the home page with animations and built the Lisbon immersion page, Pix pre-enrollment and the WhatsApp bot.', detail: 'Contribution: design, payments and WhatsApp' },
  },
  {
    title: 'As Conexões Movem o Mundo', type: 'design', visual: 'visual-shot', word: 'livro', symbol: '❡', image: '/livro-connect-home.jpg', url: 'https://connect-legay.lovable.app',
    pt: { description: 'No convite para a coautoria de um livro bilíngue, construí o pagamento dos coautores (Pix, cartão e comprovantes), os avisos por e-mail e o envio do contrato.', detail: 'Contribuição: pagamentos, notificações e contratos' },
    en: { description: 'On the invitation to co-author a bilingual book, I built the co-author payments (Pix, card and receipts), the email notifications and contract delivery.', detail: 'Contribution: payments, notifications and contracts' },
  },
  {
    title: 'Livro Connect Premium', type: 'code', visual: 'visual-shot', word: 'premium', symbol: '✧', image: '/livro-premium-home.jpg', url: 'https://connectbookpro.connectexecutivehub.com',
    pt: { description: 'Na trilha premium do livro, cada coautor monta a própria página conversando com um agente de IA. Criei o agente, os 3 modelos com paletas acessíveis, a aba de animações, a publicação com confirmação, o login com Google e a home com o livro em 3D.', detail: 'Contribuição: agente de IA, modelos e animações' },
    en: { description: 'On the book’s premium track, each co-author builds their own page by chatting with an AI agent. I built the agent, the 3 templates with accessible palettes, the animations tab, confirmed publishing, Google sign-in and the home page with a 3D book.', detail: 'Contribution: AI agent, templates and animations' },
  },
  {
    title: 'Connect Partnerships 2027', type: 'design', visual: 'visual-shot', word: 'partners', symbol: '+', image: '/connect-partnerships-home.jpg', url: 'https://relacional.connectexecutivehub.com',
    pt: { description: 'Em uma proposta digital de patrocínio, reorganizei a home e a jornada em componentes, criei as cenas 3D e protegi a captação de leads.', detail: 'Cenas 3D, arquitetura do front e segurança dos leads' },
    en: { description: 'On a digital sponsorship proposal, I restructured the home and journey pages into components, built the 3D scenes and secured lead capture.', detail: '3D scenes, front-end architecture and lead security' },
  },
  {
    title: 'Futurefy 2026', type: 'design', visual: 'visual-shot', word: 'futuro', symbol: '◍', image: '/futurefy-home.jpg', url: 'https://futurefy.vercel.app',
    pt: { description: 'Transformei a palestra “O Futuro Não É Linear” em um site de apresentação: 37 slides com entradas animadas, céu de estrelas ao fundo, tela cheia e navegação por teclado e toque.', detail: 'Apresentação web e animações' },
    en: { description: 'I turned the talk “The Future Is Not Linear” into a presentation website: 37 slides with animated entrances, a starry background, full screen and keyboard and touch navigation.', detail: 'Web presentation and animations' },
  },
  {
    title: 'Casa Takaqui', type: 'design', visual: 'visual-shot', word: 'casa', symbol: '⌂', image: '/casa-takaqui-home.jpg', url: 'https://slides-arquitetura-gabi-dotto.vercel.app',
    pt: { description: 'Para o projeto residencial de uma arquiteta em Belém, fiz uma apresentação web de 24 slides. Ela tem a casa girando em 3D, o estudo solar animado, plantas e cortes recortados das pranchas e o percurso em vídeo. O modelo do SketchUp foi preparado no Blender com scripts em Python.', detail: 'Blender, Python e apresentação web' },
    en: { title: 'Takaqui House', description: 'For an architect’s residential project in Belém, Brazil, I made a 24-slide web presentation. It has the house spinning in 3D, an animated sun study, plans and sections cut from the drawing sheets and a video walkthrough. The SketchUp model was prepared in Blender with Python scripts.', detail: 'Blender, Python and web presentation' },
  },
  {
    title: 'Opus Nexus', type: 'code', visual: 'visual-shot', word: 'nexus', symbol: '✦', image: '/opus-nexus-bot.jpg', url: 'https://opus-nexus-mu.vercel.app',
    pt: { description: 'Um jogo de cartas de supercarros com multiplayer online em tempo real, duelo contra bot e modo de treino em tela dividida.', detail: 'Game design, tempo real e animações' },
    en: { description: 'A supercar card game with real-time online multiplayer, bot duels and a split-screen practice mode.', detail: 'Game design, real time and animations' },
  },
  {
    title: 'Site do Coral', type: 'design', visual: 'visual-dark', word: 'coral', symbol: '◌', image: '/coral-dashboard.png',
    pt: { description: 'Uma experiência digital criada para reunir música, pessoas e comunidade em um só lugar.', detail: 'Direção visual, interface e desenvolvimento' },
    en: { title: 'Choir Website', description: 'A digital experience built to bring music, people and community together in one place.', detail: 'Visual direction, interface and development' },
  },
  {
    title: 'Site dos Clans', type: 'code', visual: 'visual-purple', word: 'clans', symbol: '→', url: 'https://warchaos-clans-g9hz6lwm4-lucasbachs-projects.vercel.app',
    pt: { description: 'Uma interface criada para dar visibilidade aos clans e fortalecer a conexão entre seus integrantes.', detail: 'Experiência do usuário, interface e desenvolvimento' },
    en: { title: 'Clans Website', description: 'An interface built to give clans visibility and strengthen the connection between their members.', detail: 'User experience, interface and development' },
  },
]

export const getProjects = (locale: Locale): Project[] =>
  projectList.map(({ pt, en, type, ...project }, index) => ({
    ...project,
    ...{ pt, en }[locale],
    type: projectTypeNames[locale][type],
    number: formatIndex(index + 1),
  }))

export const projects = getProjects('pt')
export const projectCount = formatIndex(projects.length)
