<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'wing')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/wing/${file}`

// The brand's own typeface, loaded for the specimen only.
useHead({
  style: [
    `@font-face{font-family:"Signika Wing";src:url(${asset('signika-400.woff2')}) format("woff2");font-weight:400;font-display:swap}`,
    `@font-face{font-family:"Signika Wing";src:url(${asset('signika-700.woff2')}) format("woff2");font-weight:700;font-display:swap}`,
  ],
})

const chapters = [
  { id: 'mark', number: '01', title: 'A name you can draw' },
  { id: 'system', number: '02', title: 'Colour and type' },
  { id: 'kit', number: '03', title: 'Worn, mailed and handed over' },
  { id: 'social', number: '04', title: 'One template, three subjects' },
  { id: 'site', number: '05', title: 'The site' },
  { id: 'lessons', number: '06', title: 'What it shows' },
]
const total = chapters.length

const lockups = [
  { file: 'logo-h-dark.webp', alt: 'The horizontal logo in colour on navy.' },
  { file: 'logo-h-light.webp', alt: 'The horizontal logo in colour on white.' },
  { file: 'logo-h-mono.webp', alt: 'The horizontal logo in white on black.' },
  { file: 'logo-v-dark.webp', alt: 'The stacked logo in colour on navy.' },
  { file: 'logo-v-light.webp', alt: 'The stacked logo in colour on white.' },
  { file: 'logo-v-mono.webp', alt: 'The stacked logo in white on black.' },
]

// The three feathers of the mark, each a run between two colours.
const feathers = [
  { name: 'First feather', from: '#00ff6e', to: '#17e4bb', end: '#00e9fd' },
  { name: 'Second feather', from: '#3228f7', to: '#4297ff', end: '#00e9fd' },
  { name: 'Third feather', from: '#ff1773', to: '#a91da8', end: '#00e9fd' },
]
const grounds = [
  { name: 'Navy', hex: '#0f192d', dark: true },
  { name: 'White', hex: '#ffffff', dark: false },
  { name: 'Black', hex: '#000000', dark: true },
]

const shirts = [
  { file: 'shirt-mark.webp', alt: 'A black T-shirt with the wing in colour on the chest.' },
  { file: 'shirt-trust.webp', alt: 'A black T-shirt that reads: Trust me, I can fly!' },
  { file: 'shirt-fly.webp', alt: 'A navy T-shirt that reads: You can fly!' },
  { file: 'shirt-logo.webp', alt: 'A navy T-shirt with the horizontal logo in white.' },
]

const posts = [
  { file: 'post-solid.webp', alt: 'Post: Wing SOLID Week, one principle explained each day of the week.' },
  { file: 'post-solid-s.webp', alt: 'Post from SOLID Week: the letter S and the single-responsibility principle.' },
  { file: 'post-solid-tip.webp', alt: 'Post from SOLID Week: a tip drawn with two ducks and a rubber duck.' },
  { file: 'post-ux-1.webp', alt: 'Post from a series on UX writing: know who your audience is.' },
  { file: 'post-ux-2.webp', alt: 'Post from a series on UX writing: create your own tone of voice.' },
  { file: 'post-solid-d.webp', alt: 'Post from SOLID Week: the letter D and the dependency inversion principle.' },
  { file: 'post-join-1.webp', alt: 'Post: come and grow with us, join the Wing team.' },
  { file: 'post-join-2.webp', alt: 'Post: ten reasons that make Wing a great place to work.' },
  { file: 'post-join-3.webp', alt: 'Post: reasons one and two, set as large outlined numbers.' },
]

const siteFacts = [
  { name: 'Designed and built', text: 'The same hands drew the page and wrote it, in Vue.' },
  { name: 'Two languages', text: 'Portuguese and English, switched in place.' },
  { name: 'One line', text: '“Let your business fly!” is all the opening says.' },
  { name: 'The mark as image', text: 'The wing in three dimensions is the only picture on the page.' },
]

const lessons = [
  {
    title: 'A name is a brief',
    text: 'A name that can be drawn gives the mark, the lines on a shirt and the mascot the same idea to work from.',
  },
  {
    title: 'A brand is used by its own people first',
    text: 'Before a client sees it, a team wears it, posts with it and signs with it. That is where it has to hold.',
  },
  {
    title: 'Templates are how a brand lasts',
    text: 'Three series in one month came from one template. Nobody had to design a post from nothing.',
  },
]

usePageSeo({
  title: 'Wing Solutions: a brand a company wears',
  description:
    'Case study: naming and brand identity for the software company Wing Solutions. The mark, its colours and typeface, a welcome kit, social templates and a site in two languages, designed and built by Maickell Vilela.',
  path: '/work/wing',
  imageAlt: 'The Wing Solutions mark in three dimensions: a wing of three feathers in green, blue and pink on navy.',
  image: 'og/wing.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <header id="overview" data-ruler="Overview" class="theme-wing-deep overflow-hidden">
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-[clamp(2.5rem,2rem+3vw,4.5rem)]">
        <p class="label">
          <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
        </p>
        <div class="mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-6 lg:grid-cols-12">
          <h1 class="display max-w-[10ch] lg:col-span-6">A brand a company wears</h1>
          <p class="lead max-w-measure lg:col-span-6">{{ study.deck }}</p>
        </div>
        <img
          class="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] block h-auto w-full rounded-xl"
          :src="asset('hero.webp')"
          width="2000"
          height="1125"
          fetchpriority="high"
          alt="The Wing mark in three dimensions: a wing of three feathers, green, blue and pink, lit against navy."
        >
      </div>
    </header>

    <!-- Brief -->
    <section class="theme-wing">
      <div class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
        <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 id="brief-title" class="label">Brief</h2>
            <dl class="meta mt-4">
              <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
              <div><dt>Period</dt><dd>{{ study.period }}</dd></div>
              <div><dt>Company</dt><dd>Wing Solutions</dd></div>
              <div><dt>Scope</dt><dd>Naming, visual concept, logo, colour and type, website, welcome kit, social templates</dd></div>
            </dl>
          </div>

          <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 class="label">The situation</h3>
              <p class="h3 mt-2.5 font-normal">
                A software company building digital products for clients, telecom operators among
                them, needed a name and a face of its own.
              </p>
            </div>
            <div>
              <h3 class="label">What I did</h3>
              <p class="h3 mt-2.5 font-normal">
                Named it, drew the mark, set its colours and type, and carried them onto everything
                the company puts in front of people.
              </p>
            </div>
            <div>
              <h3 class="label">What it shows</h3>
              <p class="h3 mt-2.5 font-normal">
                A brand taken from a word to a working system, by one person, end to end.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-wing-ink">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Six chapters" />
    </div>

    <CaseChapter
      id="mark"
      theme="theme-wing"
      number="01"
      :total="total"
      title="A name you can draw"
      claim="Wing is one syllable, and the mark draws it: a wing in three feathers, leaning forward."
    >
      <CaseFigure number="1" caption="Two lockups, horizontal and stacked, each in colour on navy, in colour on white and in one colour.">
        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <li v-for="lockup in lockups" :key="lockup.file">
            <img class="block h-auto w-full rounded-lg border border-rule" :src="asset(lockup.file)" width="1200" height="675" loading="lazy" :alt="lockup.alt">
          </li>
        </ul>
      </CaseFigure>
    </CaseChapter>

    <CaseChapter
      id="system"
      theme="theme-wing-ink"
      number="02"
      :total="total"
      title="Colour and type"
      claim="All the colour lives inside the mark. Around it there is navy, white and one typeface."
    >
      <div class="grid grid-cols-1 items-center gap-x-gutter gap-y-10 lg:grid-cols-12">
        <img class="mx-auto block h-auto w-[min(80%,26rem)] lg:col-span-5" :src="asset('mark.webp')" width="900" height="900" loading="lazy" alt="The mark alone: three feathers, the first green to cyan, the second blue to cyan, the third pink to purple.">

        <div class="lg:col-span-7">
          <ul class="grid gap-3">
            <li v-for="feather in feathers" :key="feather.name" class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <span class="flex h-14 overflow-hidden rounded-lg" aria-hidden="true">
                <span class="flex-1" :style="{ background: feather.from }" />
                <span class="flex-1" :style="{ background: feather.to }" />
                <span class="flex-1" :style="{ background: feather.end }" />
              </span>
              <span class="w-44 font-mono text-micro uppercase tracking-[0.06em] text-muted">
                <span class="block text-ink">{{ feather.name }}</span>
                {{ feather.from }} {{ feather.to }}
              </span>
            </li>
          </ul>
          <ul class="mt-6 grid grid-cols-3 gap-3">
            <li v-for="ground in grounds" :key="ground.name" class="rounded-lg border border-rule p-4" :style="{ background: ground.hex, color: ground.dark ? '#ffffff' : '#0f192d' }">
              <span class="block font-display text-title-s">{{ ground.name }}</span>
              <span class="font-mono text-micro uppercase tracking-[0.06em]">{{ ground.hex }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-figure grid grid-cols-1 gap-x-gutter gap-y-6 border-t border-ink pt-8 lg:grid-cols-12" style="font-family: 'Signika Wing', sans-serif">
        <p class="text-[clamp(4rem,3rem+6vw,9rem)] font-bold leading-[0.9] lg:col-span-5" aria-hidden="true">Aa</p>
        <div class="lg:col-span-7">
          <p class="text-[clamp(1.75rem,1.4rem+1.6vw,2.75rem)] font-bold leading-tight">Signika, bold for what is said once.</p>
          <p class="mt-3 max-w-measure text-[1.125rem] leading-relaxed text-ink-2">
            Regular for everything that is read: a letter, a post, a page of the site. One family
            keeps the kit, the feed and the site in the same voice.
          </p>
          <p class="mt-5 font-bold tracking-[0.02em] text-ink-2" aria-hidden="true">ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</p>
        </div>
      </div>
    </CaseChapter>

    <CaseChapter
      id="kit"
      theme="theme-wing"
      number="03"
      :total="total"
      title="Worn, mailed and handed over"
      claim="The first people to use a company’s brand are the ones who work there. The kit is where it had to hold."
    >
      <CaseFigure number="2" caption="The welcome kit: bottle, pen, notebooks, cards, a sticker and the letterhead.">
        <img class="block h-auto w-full rounded-xl" :src="asset('kit.webp')" width="1800" height="1410" loading="lazy" alt="A black bottle, a pen, two notebooks, business cards, a wing sticker and a sheet of letterhead, all carrying the Wing logo.">
      </CaseFigure>

      <CaseFigure number="3" caption="Shirts. The name gave the lines: “Trust me, I can fly!” and “You can fly!”">
        <ul class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <li v-for="shirt in shirts" :key="shirt.file">
            <img class="block h-auto w-full rounded-lg" :src="asset(shirt.file)" width="900" height="956" loading="lazy" :alt="shirt.alt">
          </li>
        </ul>
      </CaseFigure>

      <CaseFigure number="4" caption="The mascot, a pig that flies on the brand’s wing, and the box the kit is mailed in.">
        <div class="grid grid-cols-1 items-center gap-x-gutter gap-y-8 md:grid-cols-12">
          <img class="mx-auto block h-auto w-[min(86%,30rem)] md:col-span-7" :src="asset('mascot.webp')" width="900" height="804" loading="lazy" alt="A smiling pink pig in flight, with the Wing mark as its wing.">
          <img class="mx-auto block h-auto w-[min(70%,20rem)] md:col-span-5" :src="asset('box.webp')" width="1000" height="1374" loading="lazy" alt="The flat pattern of a navy mailing box with the Wing logo on the lid and the sides.">
        </div>
      </CaseFigure>
    </CaseChapter>

    <CaseChapter
      id="social"
      theme="theme-wing-ink"
      number="04"
      :total="total"
      title="One template, three subjects"
      claim="Engineering, design and hiring, posted in the same month and recognisable as one company."
    >
      <CaseFigure number="5" caption="A week on the SOLID principles, a series on UX writing and an invitation to join the team.">
        <ul class="grid grid-cols-2 gap-3 md:grid-cols-3">
          <li v-for="post in posts" :key="post.file">
            <img class="block h-auto w-full rounded-lg" :src="asset(post.file)" width="800" height="800" loading="lazy" :alt="post.alt">
          </li>
        </ul>
      </CaseFigure>

    </CaseChapter>

    <CaseChapter
      id="site"
      theme="theme-wing-deep"
      number="05"
      :total="total"
      title="The site"
      claim="One line, one button and the mark. I designed the page and built it."
    >
      <CaseFigure number="6" caption="The opening of the site, in its English version.">
        <img class="block h-auto w-full rounded-xl border border-rule" :src="asset('site.webp')" width="1800" height="1012" loading="lazy" alt="The site’s opening on navy: the line Let your business fly!, a green outlined button and the wing in three dimensions.">
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="fact in siteFacts" :key="fact.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ fact.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ fact.text }}</span>
        </li>
      </ul>
    </CaseChapter>

    <CaseChapter
      id="lessons"
      theme="theme-wing"
      number="06"
      :total="total"
      title="What it shows"
      claim="Three things this brand made plain."
    >
      <ol class="grid grid-cols-1 gap-x-gutter border-t border-ink md:grid-cols-3">
        <li v-for="(lesson, index) in lessons" :key="lesson.title" class="border-b border-rule py-6 md:border-b-0">
          <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="h3 mt-3">{{ lesson.title }}</h3>
          <p class="mt-3 text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
    </CaseChapter>

    <CaseNext after="wing" />
  </article>
</template>
