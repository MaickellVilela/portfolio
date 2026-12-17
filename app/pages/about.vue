<script setup lang="ts">
import { experience } from '~/data/work'

const portrait = `${useRuntimeConfig().app.baseURL}images/maickell-vilela-colour.webp`
useHead({ link: [{ rel: 'preload', as: 'image', href: portrait, fetchpriority: 'high' }] })

usePageSeo({
  title: 'About',
  description:
    'Maickell Vilela leads products, with eighteen years of design, engineering and team leadership behind each decision. The path, and how he thinks about strategy.',
  path: '/about',
  type: 'profile',
})

// How the work is done. Each line is a rule in use on NOW, not an aspiration.
const practice = [
  { name: 'Strategy before scope.', text: 'Where the product stands, what each option gives up, and what it makes possible later.' },
  { name: 'Goal, method, measure.', text: 'Every piece of work states all three before it starts.' },
  { name: 'Decisions in writing.', text: 'What was decided, what was turned down, why, and when it was reversed.' },
  { name: 'Status with a label.', text: 'Built, tested, released and measured are four different things.' },
  { name: 'Close to the material.', text: 'I prototype, read the code and test on the device. Feasibility is something I check, not something I am told.' },
  { name: 'The system before the screen.', text: 'What a thing is, who owns it and who may change it come before how it looks.' },
]

// Teaching and mentoring outside the day job.
const photo = (file: string) => `${useRuntimeConfig().app.baseURL}about/${file}`
const community = [
  {
    file: 'figma-course.webp', width: 385, height: 514, shape: 'aspect-[3/4]', drop: '',
    name: 'Figma course',
    text: 'Invited by Crehana to record its Figma course when the company opened in Brazil.',
    alt: 'Maickell at a desk in a recording studio, lit in blue and violet.',
  },
  {
    file: 'hackathon-mentor.webp', width: 836, height: 628, shape: 'aspect-[4/3]', drop: 'lg:mt-24',
    name: 'Hackathon mentor',
    text: 'Mentored teams at HackVision, on eye health, and at the UDESC hackathon, on water and sanitation. The winning teams were among them.',
    alt: 'Maickell at night in front of the lit HackVision sign.',
  },
  {
    file: 'workshop.webp', width: 494, height: 471, shape: 'aspect-square', drop: 'lg:mt-8',
    name: 'Workshops and talks',
    text: 'Sessions on user experience, front-end and design, inside the companies I worked at and as a guest in others.',
    alt: 'Maickell speaking beside a projected slide that reads UX, User Experience.',
  },
  {
    file: 'startup-weekend.webp', width: 678, height: 452, shape: 'aspect-[3/2]', drop: 'lg:mt-32',
    name: 'Startup Weekend',
    text: 'Finalist with my team at Startup Weekend Joinville, a 54-hour Techstars event.',
    alt: 'Maickell pitching on stage with a microphone, the other teams lined up behind him.',
    credit: 'Photo: Max Schwoelk',
  },
]

const milestones = [
  { year: '2008', text: 'Starts working in graphic and web design.' },
  { year: '2016', text: 'UX designer at Before IT, coordinating the design team and building design systems for telecom operators.' },
  { year: '2018', text: 'UX research at SoftExpert. Product design and frontend at Beiramar Real Estate.' },
  { year: '2019', text: 'Head of Design at Magrathea Labs. Builds the design team from nothing.' },
  { year: '2020', text: 'Senior product designer at Wing Solutions.' },
  { year: '2021', text: 'Senior UX designer for Kitchen United, through Zaga Labs.' },
  { year: '2023', text: 'Product design and frontend for clients in finance, law and government.' },
  { year: '2024', text: 'Starts building NOW. Conversational AI products at Zaga Labs. Design system and operational software at Halliburton.' },
  { year: '2026', text: 'NOW reaches the App Store, Garmin Connect IQ and the web.' },
]
</script>

<template>
  <div>
    <PageHead
      theme="theme-forest"
      label="About"
      title="I lead products, with eighteen years of design and engineering behind each decision."
    />

    <section class="wrap" aria-label="Biography">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-10 border-t border-ink pt-8 lg:grid-cols-12">
        <figure class="max-w-72 lg:col-span-4">
          <img class="w-full" :src="portrait" width="366" height="550" fetchpriority="high" alt="Portrait of Maickell Vilela.">
          <figcaption class="small mt-3">Maickell Vilela. Southern Brazil.</figcaption>
        </figure>

        <div class="lg:col-span-8">
          <p class="lead max-w-measure text-ink">
            I have worked on digital products since 2008. I began in graphic and web design and
            moved, one job at a time, toward the decisions that come before the interface: what
            to build, in what order, and what to leave out.
          </p>
          <div class="prose mt-7">
            <p>
              Along the way I have been a UX researcher, a product designer, a frontend and iOS
              developer, and a head of design who built a team from nothing, and I studied software
              engineering while doing it. I have designed and shipped products in telecom, health, real estate, food
              delivery, energy and enterprise analytics, and built more design systems than I
              planned to.
            </p>
            <p>
              In 2024 I started building NOW, a product that carries a training session from whoever wrote
              it to the watch that runs it. There, strategy, design, engineering,
              brand, quality and operations are all my responsibility at once, and it is
              built with a team made of AI agents. That experience is why this site talks about
              product leadership and not only about design.
            </p>
            <p>
              Most of that work is strategy before it is design or code: understanding the whole
              system, choosing where to invest first, and stating what will not be built. Each
              decision is written down with what was turned down and why.
            </p>
            <p>
              The work I am best suited to is where that range is useful: leading a product, a design
              function, or an AI product effort, in a company that wants the person setting the
              direction to understand how the thing is made.
            </p>
          </div>
          <div class="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <NuxtLink class="arrow-link" to="/resume">Resume</NuxtLink>
            <NuxtLink class="arrow-link" to="/contact">Contact</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap pt-section" aria-labelledby="practice-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">Practice</p>
          <h2 id="practice-title" class="h2 mt-4 max-w-[12ch]">How I work.</h2>
          <p class="small mt-5 max-w-88">
            These are working rules on NOW. The <NuxtLink to="/work/now">case study</NuxtLink>
            shows where each came from.
          </p>
        </div>
        <dl class="border-t border-ink lg:col-span-8">
          <div
            v-for="item in practice"
            :key="item.name"
            class="grid gap-x-6 gap-y-1 border-b border-rule py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <dt class="h3">{{ item.name }}</dt>
            <dd class="text-ink-2">{{ item.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="community" class="wrap pt-section" aria-labelledby="community-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-3 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">Community</p>
          <h2 id="community-title" class="h2 mt-4 max-w-[12ch]">Teaching and mentoring.</h2>
        </div>
      </div>
      <!-- Four stops, set at different heights like marks along a route -->
      <ul class="mt-10 grid grid-cols-1 items-start gap-x-gutter gap-y-10 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4">
        <li v-for="(item, index) in community" :key="item.name" :class="item.drop">
          <img class="block w-full rounded-lg object-cover" :class="item.shape" :src="photo(item.file)" :width="item.width" :height="item.height" loading="lazy" :alt="item.alt">
          <p class="label mt-4 text-accent">{{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="h3 mt-2">{{ item.name }}</h3>
          <p class="mt-2 text-ink-2">{{ item.text }}</p>
          <p v-if="item.credit" class="mt-2 text-small text-muted">{{ item.credit }}</p>
        </li>
      </ul>
    </section>

    <section id="trajectory" class="wrap pt-section" aria-labelledby="trajectory-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">Trajectory</p>
          <h2 id="trajectory-title" class="h2 mt-4 max-w-[12ch]">Eighteen years, briefly.</h2>
          <p class="small mt-5 max-w-88">
            {{ experience.length - 1 }} organisations are listed in full on the
            <NuxtLink to="/resume">resume</NuxtLink>.
          </p>
        </div>
        <ol class="border-t border-ink lg:col-span-8">
          <li
            v-for="item in milestones"
            :key="item.year"
            class="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 border-b border-rule py-4"
          >
            <span class="pt-1 font-mono text-small text-muted">{{ item.year }}</span>
            <span class="max-w-measure">{{ item.text }}</span>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>
