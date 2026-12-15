import type { Decision } from '~/components/case/DecisionLog.vue'

export const chapters = [
  { id: 'opportunity', number: '01', title: 'The opportunity' },
  { id: 'vision', number: '02', title: 'Product vision' },
  { id: 'ecosystem', number: '03', title: 'Ecosystem design' },
  { id: 'strategy', number: '04', title: 'Product strategy' },
  { id: 'experience', number: '05', title: 'Experience design' },
  { id: 'conversation', number: '06', title: 'Conversational interfaces' },
  { id: 'engineering', number: '07', title: 'Engineering and interoperability' },
  { id: 'agents', number: '08', title: 'AI-enabled product development' },
  { id: 'quality', number: '09', title: 'Quality and governance' },
  { id: 'growth', number: '10', title: 'Growth and community' },
  { id: 'decisions', number: '11', title: 'Decisions and trade-offs' },
  { id: 'lessons', number: '12', title: 'Lessons learned' },
]

export const ladder = [
  { rung: '1', name: 'Utility', line: 'A workout I had is now on my watch.' },
  { rung: '2', name: 'Sharing', line: 'One person sends a workout to another.' },
  { rung: '3', name: 'Trainer distribution', line: 'A trainer sends to a group every week.' },
  { rung: '4', name: 'Organisation', line: 'Clubs and groups run on it.' },
  { rung: '5', name: 'Social protocol', line: '“Send me the workout through NOW.”' },
]

export const surfaces = [
  { name: 'Web app and site', who: 'Anyone', role: 'Entry point. Create, keep and share workouts in a browser.' },
  { name: 'iPhone app', who: 'Athletes', role: 'The reference surface for every interaction decision.' },
  { name: 'Apple Watch companion', who: 'Athletes', role: 'Browses the library; Apple’s own Workout app runs the session.' },
  { name: 'Android app', who: 'Athletes', role: 'Native client, held to the same feature set and version number.' },
  { name: 'Garmin Connect IQ app', who: 'Athletes', role: 'Receives the workout; Garmin’s native player runs it.' },
  { name: 'NOW Studio', who: 'Trainers', role: 'Plan a week for a group, personalise for one athlete, follow what was done.' },
  { name: 'Assistant bridge', who: 'People using an AI assistant', role: 'The assistant writes the session; NOW checks it and returns a link.' },
]

export const program: { number: string; name: string; question: string }[] = [
  {
    number: '01',
    name: 'NOW Control',
    question: 'Can the product be operated without a terminal?',
  },
  {
    number: '02',
    name: 'Interaction Integrity',
    question: 'Does every action a person starts reach an end they can see?',
  },
  {
    number: '03',
    name: 'Platform Parity',
    question: 'Is it the same product on every platform, and can a machine check that?',
  },
  {
    number: '04',
    name: 'Reliability and Resilience',
    question: 'What happens with no network, a double tap, two editors, an old app?',
  },
  {
    number: '05',
    name: 'Security and Privacy',
    question: 'Who can reach what, and does the policy say what the product does?',
  },
  {
    number: '06',
    name: 'Release Readiness',
    question: 'What has to be true before a stranger is invited in?',
  },
  {
    number: '07',
    name: 'Design Excellence',
    question: 'Where does the visual system fall short of the product’s ambition?',
  },
]

export const decisions: Decision[] = [
  {
    decision: 'The workout is a vendor-independent object, with one adapter per watch platform.',
    instead: 'Keeping Apple’s format as the model, or adding a third watch brand.',
    reason: 'It keeps everything any watch can do, and lets each adapter say plainly what it cannot run.',
  },
  {
    decision: 'An athlete’s calendar and history belong to the athlete. A trainer is an optional relationship.',
    instead: 'Accounts that live inside a trainer’s workspace.',
    reason: 'Changing trainer should change the relationship, not erase the training history.',
  },
  {
    decision: 'The first store release promises one thing: a single workout that runs on the watch.',
    instead: 'Plans, results and the trainer workspace in version one.',
    reason: 'One promise the product could keep on the day it shipped.',
  },
  {
    decision: 'The Apple Watch companion was left out of 1.0, then put back in.',
    instead: 'Holding the first decision once the companion had matured.',
    reason: 'The companion had matured by then. The cost came later: it became a dependency of every iPhone release.',
  },
  {
    decision: 'In the assistant bridge, the assistant interprets and NOW validates. NOW pays for no inference there.',
    instead: 'A NOW chat interface, or interpreting free text at NOW’s expense.',
    reason: 'It reaches people where they already write their training, at no marginal cost, and keeps the hard part on the server.',
  },
  {
    decision: 'Any sport, created on any surface, opens on every surface. A client never refuses or destroys what it does not understand.',
    instead: 'Running-only plans, and clients that fail on unknown values.',
    reason: '“Created, but does not open” is a defect.',
  },
  {
    decision: 'Do not move generation to the phone’s built-in model yet.',
    instead: 'Switching now to save inference cost.',
    reason: 'The experience must not get worse to make it cheaper. It can be revisited after testing.',
  },
  {
    decision: '“No trainer workspace yet” became a bounded Studio: groups, a week, a send, a follow-up.',
    instead: 'Either no Studio at all, or one with billing, chat, load analysis and payments.',
    reason: 'One trainer brings a group of athletes. The scope stops where incumbents are already strong.',
  },
  {
    decision: 'Rule 1: anything that can cost money has a written limit, something that enforces it, and a number someone reads.',
    instead: 'Trusting the usage dashboards.',
    reason: 'A dashboard can look fine while cost grows somewhere nobody is reading.',
  },
  {
    decision: 'Trainer accounts are approved one by one.',
    instead: 'Open self-service sign-up.',
    reason: 'Physical education is a regulated profession in Brazil. The door stays closed until someone has looked.',
  },
  {
    decision: 'NOW will not prescribe training, run its own races, or report on individuals to third parties.',
    instead: 'An AI tier that prescribes training, owned events, per-person health reports.',
    reason: 'Translate, do not prescribe. Do not replace a system that already works for people.',
  },
  {
    decision: 'Personalisation wins. A change on one athlete’s calendar is never refused and never travels back to the group.',
    instead: 'Protecting the group programme from individual changes.',
    reason: 'The value of the trainer’s work is the session made for one person. The group plan is a convenience.',
  },
  {
    decision: 'Readiness has three states: met, not met, not verified. No percentages.',
    instead: 'A maturity score.',
    reason: 'A claim that depends on a device counts only after it has run on a physical one.',
  },
]
