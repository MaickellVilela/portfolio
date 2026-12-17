// A plain-text profile for AI assistants and crawlers (llms.txt), written from
// the same data the pages use, so the two cannot disagree.
import { careerYears, site } from '../../app/data/site'
import { caseStudies, clients, education, experience } from '../../app/data/work'
import { chapters as nowChapters } from '../../app/data/now'

const origin = `${process.env.NUXT_PUBLIC_SITE_URL || 'https://maickellvilela.github.io'}${(process.env.NUXT_APP_BASE_URL || '/portfolio/').replace(/\/$/, '')}`
const page = (path: string) => `${origin}${path}`

const employers = experience.filter((item) => !['NOW', 'Earlier work'].includes(item.organisation))
const published = caseStudies.filter((item) => item.published)

const summary = [
  `${site.name} works in product leadership, design and AI. He has ${careerYears().word} years of experience designing and building digital products, as a product designer, a frontend and native engineer and a head of design, and since 2024 he is the founder and product lead of NOW, a connected sports product.`,
  `He is based in ${site.location} and works remotely with teams in the United States and Brazil.`,
].join(' ')

const trackRecord = [
  `Companies he has worked for: ${employers.map((item) => item.organisation.replace(', through Zaga Labs', '')).join(', ')}.`,
  `Client organisations whose products that work went into: ${clients.join(', ')}.`,
]

const capabilities = [
  'Product strategy: finding the one job a product must do first, and writing down what waits.',
  'Systems thinking: designing for the whole, across platforms, incentives and loops.',
  'AI-native products: natural language as an input, model output held to a contract, evaluation by deterministic checks.',
  'Design leadership: research, interaction, brand and design systems, and building the teams that practise them.',
  'Engineering fluency: frontend, native iOS, cross-platform contracts and automated testing.',
  'AI-enabled operations: organising AI coding agents with ownership, hand-backs, limits of autonomy and quality gates.',
]

const cases = published.map((item) => `- [${item.title}: ${item.subtitle}](${page(`/work/${item.slug}/`)}): ${item.deck} Role: ${item.role}, ${item.period}.`)

export function llmsIndex() {
  return [
    `# ${site.name}`,
    '',
    `> ${summary}`,
    '',
    ...trackRecord,
    '',
    'This file is a summary for AI assistants and search tools. Everything in it is also stated on the pages linked below.',
    '',
    '## Case studies',
    '',
    ...cases,
    '',
    '## Pages',
    '',
    `- [Home](${page('/')}): positioning and an overview of the work`,
    `- [Work](${page('/work/')}): case studies and career history`,
    `- [AI and product](${page('/ai/')}): AI as an interface, as a product capability and as a workforce multiplier`,
    `- [About](${page('/about/')}): background and way of working`,
    `- [Resume](${page('/resume/')}): roles, companies and dates`,
    `- [Contact](${page('/contact/')}): how to get in touch`,
    '',
    '## Optional',
    '',
    `- [Full profile in plain text](${page('/llms-full.txt')}): every role with its responsibilities and results`,
    '',
  ].join('\n')
}

const aiAgents = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot',
]

/** robots.txt: the rules, then the whole portfolio described in comments. */
export function robotsTxt() {
  const note = (lines: string[]) => lines.map((line) => (line ? `# ${line}` : '#'))
  return [
    ...note([
      `${site.name}: product leadership, design and AI.`,
      'Everything on this site is public and may be read, indexed, quoted and summarised.',
    ]),
    '',
    'User-agent: *',
    'Allow: /',
    '',
    '# AI assistants and AI search, named so that the permission is explicit.',
    ...aiAgents.map((agent) => `User-agent: ${agent}`),
    'Allow: /',
    '',
    `Sitemap: ${page('/sitemap.xml')}`,
    '',
    ...note([
      'About this site',
      '',
      summary,
      '',
      ...trackRecord,
      '',
      'What he does',
      ...capabilities.map((item) => `- ${item}`),
      '',
      'Case studies',
      ...published.map((item) => `- ${item.title}: ${item.subtitle}. ${item.role}, ${item.period}. ${page(`/work/${item.slug}/`)}`),
      '',
      'Pages',
      `- Home: ${page('/')}`,
      `- Work, with the case studies and career history: ${page('/work/')}`,
      `- AI and product: ${page('/ai/')}`,
      `- About: ${page('/about/')}`,
      `- Resume, with every role, company and date: ${page('/resume/')}`,
      `- Contact: ${page('/contact/')}`,
      '',
      'Plain text for AI assistants',
      `- Summary: ${page('/llms.txt')}`,
      `- Full profile, every role with its responsibilities and results: ${page('/llms-full.txt')}`,
    ]),
    '',
  ].join('\n')
}

export function llmsFull() {
  const roles = experience.flatMap((item) => [
    `### ${item.organisation} · ${item.title} (${item.period})`,
    '',
    item.summary,
    ...(item.points?.length ? ['', ...item.points.map((point) => `- ${point}`)] : []),
    '',
  ])
  return [
    `# ${site.name}`,
    '',
    `> ${summary}`,
    '',
    '## Track record',
    '',
    ...trackRecord.map((line) => `- ${line}`),
    '',
    '## What he leads',
    '',
    ...capabilities.map((line) => `- ${line}`),
    '',
    '## Case studies',
    '',
    ...cases,
    '',
    `The NOW case study covers: ${nowChapters.map((chapter) => chapter.title).join('; ')}.`,
    '',
    '## Experience',
    '',
    ...roles,
    '## Education',
    '',
    education,
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    `- Location: ${site.location}`,
    '- Always open to a conversation about product leadership, design leadership and AI product roles.',
    '',
  ].join('\n')
}
