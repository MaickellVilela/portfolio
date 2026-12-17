// Single source for identity, navigation and contact channels.
export const site = {
  name: 'Maickell Vilela',
  role: 'Product Leadership, Design & AI',
  location: 'Southern Brazil (UTC−3)',
  email: 'maickell@me.com',
  linkedin: 'https://www.linkedin.com/in/mvilela/',
  github: 'https://github.com/MaickellVilela',
  description:
    'Maickell Vilela leads digital products where strategy, human experience, engineering and AI are decided together. Founder and product lead of NOW.',
}

export const navigation = [
  { label: 'Work', to: '/work' },
  { label: 'AI & Product', to: '/ai' },
  { label: 'About', to: '/about' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

// Years of experience, counted from the first year of work so the texts
// never go out of date.
export const careerStart = 2008

const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty']

export function careerYears(now = new Date()) {
  const count = now.getFullYear() - careerStart
  const word = count < 20 ? ones[count]! : tens[Math.floor(count / 10)]! + (count % 10 ? `-${ones[count % 10]}` : '')
  return { count, word, Word: word.charAt(0).toUpperCase() + word.slice(1) }
}
