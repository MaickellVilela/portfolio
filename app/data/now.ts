import type { Decision } from '~/components/case/DecisionLog.vue'
import type { Status } from '~/components/StatusTag.vue'

// Facts for the NOW case study. Every status is dated; update `asOf` when
// the table changes.
export const asOf = '14 December 2026'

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
  { id: 'operations', number: '10', title: 'Operational maturity' },
  { id: 'growth', number: '11', title: 'Growth and community' },
  { id: 'decisions', number: '12', title: 'Decisions and trade-offs' },
  { id: 'state', number: '13', title: 'Results and current state' },
  { id: 'lessons', number: '14', title: 'Lessons learned' },
]

export const ladder = [
  { rung: '1', name: 'Utility', line: 'A workout I had is now on my watch.', state: 'Works today' },
  { rung: '2', name: 'Sharing', line: 'One person sends a workout to another.', state: 'Built, not yet proven' },
  { rung: '3', name: 'Trainer distribution', line: 'A trainer sends to a group every week.', state: 'Built, opening by approval' },
  { rung: '4', name: 'Organisation', line: 'Clubs and groups run on it.', state: 'Not started' },
  { rung: '5', name: 'Economic network', line: 'Others earn through it.', state: 'Parked' },
  { rung: '6', name: 'Infrastructure', line: 'Other products build on it.', state: 'Parked' },
  { rung: '7', name: 'Social protocol', line: '“Send me the workout through NOW.”', state: 'The direction' },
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

export const program: { number: string; name: string; question: string; state: string }[] = [
  {
    number: '01',
    name: 'NOW Control',
    question: 'Can the product be operated without a terminal?',
    state: 'Built on its own branch. Not merged, not enabled.',
  },
  {
    number: '02',
    name: 'Interaction Integrity',
    question: 'Does every action a person starts reach an end they can see?',
    state: 'Audit complete. Its findings became issues; the fixes are in progress.',
  },
  {
    number: '03',
    name: 'Platform Parity',
    question: 'Is it the same product on every platform, and can a machine check that?',
    state: 'Merged. One command now checks parity, contract, fixtures and wording.',
  },
  {
    number: '04',
    name: 'Reliability and Resilience',
    question: 'What happens with no network, a double tap, two editors, an old app?',
    state: 'Everything that runs on a laptop is done. Device-level checks are pending.',
  },
  {
    number: '05',
    name: 'Security and Privacy',
    question: 'Who can reach what, and does the policy say what the product does?',
    state: 'Audit complete, with nothing rated critical. Fixes are partly merged and not yet released.',
  },
  {
    number: '06',
    name: 'Release Readiness',
    question: 'What has to be true before a stranger is invited in?',
    state: 'Criteria and report written. The report recommends approving no milestone yet.',
  },
  {
    number: '07',
    name: 'Design Excellence',
    question: 'Where does the visual system fall short of the product’s ambition?',
    state: 'Twenty proposals with prototypes. Nothing applied to the product.',
  },
]

export const decisions: Decision[] = [
  {
    date: '14 Sep 2026',
    decision: 'The workout is a vendor-independent object, with one adapter per watch platform.',
    instead: 'Keeping Apple’s format as the model, or adding a third watch brand.',
    reason: 'It keeps everything any watch can do, and lets each adapter say plainly what it cannot run.',
  },
  {
    date: '18 Sep 2026',
    decision: 'An athlete’s calendar and history belong to the athlete. A trainer is an optional relationship.',
    instead: 'Accounts that live inside a trainer’s workspace.',
    reason: 'Changing trainer should change the relationship, not erase the training history.',
  },
  {
    date: '19 Sep 2026',
    decision: 'The first store release promises one thing: a single workout that runs on the watch.',
    instead: 'Plans, results and the trainer workspace in version one.',
    reason: 'One promise the product could keep on the day it shipped.',
  },
  {
    date: '24 Sep, reversed 24 Nov',
    decision: 'The Apple Watch companion was left out of 1.0, then put back in.',
    instead: 'Holding the first decision once the companion had matured.',
    reason: 'The companion was ready sooner than expected. The cost came later: it became a dependency of every iPhone release.',
  },
  {
    date: '22 Nov 2026',
    decision: 'In the assistant bridge, the assistant interprets and NOW validates. NOW pays for no inference there.',
    instead: 'A NOW chat interface, or interpreting free text at NOW’s expense.',
    reason: 'It reaches people where they already write their training, at no marginal cost, and keeps the hard part on the server.',
  },
  {
    date: '25 Nov 2026',
    decision: 'Any sport, created on any surface, opens on every surface. A client never refuses or destroys what it does not understand.',
    instead: 'Running-only plans, and clients that fail on unknown values.',
    reason: 'An older build could not open a plan that contained a swim. “Created, but does not open” is a defect.',
  },
  {
    date: '28 Nov 2026',
    decision: 'Do not move generation to the phone’s built-in model yet.',
    instead: 'Switching now to save inference cost.',
    reason: 'The experience must not get worse to make it cheaper. It can be revisited after testing.',
  },
  {
    date: '1 Dec, reversed 3 Dec',
    decision: '“No trainer workspace yet” became a bounded Studio: groups, a week, a send, a follow-up.',
    instead: 'Either no Studio at all, or one with billing, chat, load analysis and payments.',
    reason: 'One trainer brings a group of athletes. The scope stops where incumbents are already strong.',
  },
  {
    date: '2 Dec 2026',
    decision: 'Rule 1: anything that can cost money has a written limit, something that enforces it, and a number someone reads.',
    instead: 'Trusting the usage dashboards.',
    reason: 'A small invoice exposed storage that grew with every deploy, not with use, so the dashboards looked fine.',
  },
  {
    date: '5 Dec 2026',
    decision: 'Trainer accounts are approved one by one.',
    instead: 'Open self-service sign-up.',
    reason: 'Physical education is a regulated profession in Brazil. The door stays closed until someone has looked.',
  },
  {
    date: '6 Dec 2026',
    decision: 'NOW will not prescribe training, run its own races, or report on individuals to third parties.',
    instead: 'An AI coaching tier, owned events, per-person health reports.',
    reason: 'Translate, do not prescribe. Do not replace a system that already works for people.',
  },
  {
    date: '8 Dec 2026',
    decision: 'One working copy per platform. No branch per issue.',
    instead: 'A branch and working copy for every issue, plus integration branches.',
    reason: 'Parallel agents collided and merging became the work. The main branch now means “decided”.',
  },
  {
    date: '10 Dec 2026',
    decision: 'Personalisation wins. A change on one athlete’s calendar is never refused and never travels back to the group.',
    instead: 'Protecting the group programme from individual changes.',
    reason: 'The value of the trainer’s work is the session made for one person. The group plan is a convenience.',
  },
  {
    date: '14 Dec 2026',
    decision: 'One release, one contract. Release 1.4 is frozen at contract 19.',
    instead: 'Raising the contract with every change.',
    reason: 'Eighteen changes in three weeks meant the apps were rebuilt constantly and the release never closed.',
  },
  {
    date: '14 Dec 2026',
    decision: 'Readiness has three states: met, not met, not verified. No percentages.',
    instead: 'A maturity score.',
    reason: 'A claim that depends on a device counts only after it has run on a physical one.',
  },
]

export const currentState: { status: Status; items: string[] }[] = [
  {
    status: 'published',
    items: [
      'Web site and web app at trainwith.now.',
      'iPhone app on the App Store since 25 November 2026, with the Apple Watch companion inside it.',
      'Garmin Connect IQ app, approved on 25 November 2026.',
      'NOW Studio on the web since 5 December 2026. Trainer sign-ups are approved one by one.',
      'The server the AI assistants connect to.',
    ],
  },
  {
    status: 'validation',
    items: [
      'Android app, in closed testing. It is not on Google Play.',
      'Release 1.4 of the athlete apps, waiting for tests on physical devices.',
      'Listings in the assistant directories, under review by their owners.',
      'NOW Control, the admin area. Built on a branch and switched off.',
      'AI generation inside NOW Studio. Built and not enabled.',
    ],
  },
  {
    status: 'prototype',
    items: ['Design Excellence: twenty visual proposals with working prototypes, none applied.'],
  },
  {
    status: 'planned',
    items: [
      'NOW Studio apps for iPhone, iPad and Android in the stores.',
      'A first pilot with a small group of trainers.',
      'Opening to the public in early 2027.',
    ],
  },
  {
    status: 'target',
    items: [
      'Workouts that reach the watch of someone other than their author, repeated without being pushed.',
      'Trainers who send to their group week after week.',
    ],
  },
]
