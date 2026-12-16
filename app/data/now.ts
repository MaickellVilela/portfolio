export const chapters = [
  { id: 'opportunity', number: '01', title: 'The opportunity' },
  { id: 'strategy', number: '02', title: 'Vision and strategy' },
  { id: 'ecosystem', number: '03', title: 'Ecosystem design' },
  { id: 'design', number: '04', title: 'Design system and brand' },
  { id: 'conversation', number: '05', title: 'AI as the interface' },
  { id: 'engineering', number: '06', title: 'Engineering and interoperability' },
  { id: 'agents', number: '07', title: 'How the work is organised' },
  { id: 'quality', number: '08', title: 'Quality assurance' },
  { id: 'lessons', number: '09', title: 'What it shows' },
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
