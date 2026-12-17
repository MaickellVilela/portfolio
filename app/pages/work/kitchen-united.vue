<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'kitchen-united')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/kitchen-united/${file}`

const chapters = [
  { id: 'bag', number: '01', title: 'One bag, many kitchens' },
  { id: 'kiosk', number: '02', title: 'Ordering standing up' },
  { id: 'handoff', number: '03', title: 'Four ways to receive an order' },
  { id: 'platform', number: '04', title: 'From an app to a platform' },
  { id: 'redesign', number: '05', title: 'The redesign I proposed' },
  { id: 'lessons', number: '06', title: 'What it shows' },
]
const total = chapters.length

// What the kiosk had to settle that a phone app does not.
const kioskRules = [
  { name: 'Read high, act low', text: 'Banners and restaurants fill the top of a 1080 by 1920 screen. The bag and the way to check out sit at the bottom, within easy reach.' },
  { name: 'The bag never leaves', text: 'The bag stays docked at the bottom of every screen, with its total and the way to check out.' },
  { name: 'A menu item is a sheet', text: 'Options open over the menu and close back onto it, so nobody loses their place among the restaurants.' },
  { name: 'Someone else is next', text: 'Start over is always on screen, and an idle kiosk asks before it clears an order by itself.' },
]

const kioskShots = [
  { file: 'kiosk-home.webp', width: 720, height: 1280, label: 'Menu', alt: 'Kiosk menu: a greeting banner, a grid of restaurant photographs, and the bag docked at the bottom with a note that all restaurants go in a single order.' },
  { file: 'kiosk-pdp.webp', width: 720, height: 1280, label: 'Item', alt: 'A menu item opened as a sheet over the restaurant page, with its required side choice, options, quantity and an add-to-bag button.' },
  { file: 'kiosk-handoff.webp', width: 742, height: 1280, label: 'Handoff', alt: 'Checkout step three of four, Handoff: four large cards for Pickup, In Mall, Table and Locker, each with a drawing and one line of explanation.' },
  { file: 'kiosk-payment.webp', width: 742, height: 1280, label: 'Payment', alt: 'Checkout step four of four, Payment: four large cards for credit card, POP pay, cash and a university card.' },
]

const handoffs = [
  { name: 'Pickup', text: 'Handed over at the counter, now or at a chosen time.' },
  { name: 'In mall', text: 'Carried to a shop or a spot inside the building.' },
  { name: 'Table', text: 'Brought to the table the customer names.' },
  { name: 'Locker', text: 'Left in a locker the customer opens themselves.' },
]

const modules = ['Customer apps', 'Kiosk', 'Customer display', 'KDS', 'Expo', 'MyMix', 'Integrations', 'Partners platform']

const manualPages = [
  { file: 'manual-01.webp', alt: 'Cover page of the MixOS customization manual.' },
  { file: 'manual-04.webp', alt: 'Manual page on brandable colours, each shown with its use on a real component.' },
  { file: 'manual-07.webp', alt: 'Manual page on the logo and favicon, with dimensions, formats and examples on screen.' },
  { file: 'manual-13.webp', alt: 'Manual page on the kiosk splash screen, with its dimensions and the kiosk beside it.' },
]

const lessons = [
  {
    title: 'Design the service, then the screen',
    text: 'The hard part of ordering from five kitchens at once is what happens after payment. The handoff was designed first, and the screens followed from it.',
  },
  {
    title: 'A surface has its own rules',
    text: 'The kiosk shares a menu with the phone and almost nothing else. Treating it as its own product, standing, public and shared, is what made it usable.',
  },
  {
    title: 'A platform is a set of limits',
    text: 'Letting another brand use the product meant deciding what they may change, and writing that down clearly enough for someone outside the company to follow.',
  },
]

usePageSeo({
  title: 'Kitchen United MIX: one bag, many kitchens',
  description:
    'Case study: product design for a multi-restaurant food hall. A self-service kiosk, four ways to receive an order, a white-label platform with its customization manual, and a proposed redesign.',
  path: '/work/kitchen-united',
  imageAlt: 'A 3D drawing of the MixOS platform: a cloud at the centre connected to eight product modules.',
  image: 'og/kitchen-united.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <!-- Opening: the kiosk itself, on the product's warm paper -->
    <header id="overview" data-ruler="Overview" class="theme-ku overflow-hidden">
      <div class="wrap grid grid-cols-1 items-end gap-x-gutter pt-[clamp(2.5rem,2rem+3vw,5rem)] lg:grid-cols-12">
        <div class="pb-[clamp(2.5rem,2rem+3vw,5rem)] lg:col-span-7">
          <p class="label">
            <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
          </p>
          <h1 class="display mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] max-w-[9ch]">One bag, many kitchens</h1>
          <p class="lead mt-7 max-w-measure">{{ study.deck }}</p>
        </div>
        <img
          class="mx-auto block h-auto w-[min(70%,22rem)] self-end lg:col-span-5 lg:mb-[-12%] lg:w-[min(100%,26rem)]"
          :src="asset('kiosk-stand.webp')"
          width="906"
          height="1400"
          fetchpriority="high"
          alt="A free-standing self-service kiosk with a tall touchscreen and a card reader. The screen reads Order and Pay Here, with a button to continue."
        >
      </div>
    </header>

    <!-- Brief -->
    <section class="theme-ku-white">
      <div class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
        <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 id="brief-title" class="label">Brief</h2>
            <dl class="meta mt-4">
              <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
              <div><dt>Period</dt><dd>{{ study.period }}</dd></div>
              <div><dt>Company</dt><dd>Kitchen United, Pasadena, California</dd></div>
              <div><dt>Scope</dt><dd>Research, service flows, kiosk, customer web and mobile, white-label theming, 3D illustration</dd></div>
            </dl>
          </div>

          <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 class="label">The situation</h3>
              <p class="h3 mt-2.5 font-normal">
                Kitchen United ran food halls where many restaurants cook under one roof. Its
                product let a customer put dishes from several of them in one bag and pay once.
              </p>
            </div>
            <div>
              <h3 class="label">What I did</h3>
              <p class="h3 mt-2.5 font-normal">
                Designed the self-service kiosk, the checkout and handoff flows behind it, and the
                materials that let other brands run the same product as their own. Then proposed a
                redesign of the customer experience.
              </p>
            </div>
            <div>
              <h3 class="label">What it shows</h3>
              <p class="h3 mt-2.5 font-normal">
                Product design across a whole service: the customer in front of a screen, the
                order travelling through a building, and the business deciding what a partner may
                change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-ku">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Six chapters" />
    </div>

    <!-- 01 -->
    <CaseChapter
      id="bag"
      theme="theme-ku-ink"
      number="01"
      :total="total"
      title="One bag, many kitchens"
      claim="The promise is simple to say and hard to keep: order from five restaurants as if they were one."
    >
      <div class="prose">
        <p>
          A delivery app sends one order to one kitchen. Here a single order splits across several
          kitchens, is cooked at different speeds and has to come back together before it reaches
          the customer.
        </p>
        <p>
          Every screen inherits that problem. The menu has to make mixing feel natural, the bag has
          to hold items from different places without confusion, and the customer has to know where
          a five-part order stands.
        </p>
      </div>

      <CaseFigure number="1" caption="The product when I joined: a list of restaurants. Mixing was possible, but the page presented each restaurant as a separate visit.">
        <img class="block w-full rounded-xl" :src="asset('legacy-desktop.webp')" width="1792" height="960" loading="lazy" alt="The earlier customer website: a promotional banner and a grid of restaurant cards, each with its own Order Now button.">
      </CaseFigure>
    </CaseChapter>

    <!-- 02 -->
    <CaseChapter
      id="kiosk"
      theme="theme-ku"
      number="02"
      :total="total"
      title="Ordering standing up"
      claim="A kiosk is used once, in public, by someone on their feet with a queue behind them. It shares a menu with the phone and little else."
    >
      <CaseProblem
        problem="The phone app assumed a signed-in customer with time and a private screen. At the kiosk nobody is signed in, the screen is taller than the reach of an arm, and the next person is waiting."
        answer="A separate interface for a vertical 1080 by 1920 screen, with its own rules for reach, for the bag and for ending a session."
      />

      <CaseFigure number="2" caption="Four moments at the kiosk. The checkout is four named steps, and the customer always sees which one they are on.">
        <ul class="grid grid-cols-2 gap-[clamp(0.75rem,0.5rem+1.5vw,1.75rem)] md:grid-cols-4">
          <li v-for="shot in kioskShots" :key="shot.file">
            <img class="block w-full rounded-lg ring-1 ring-rule" :src="asset(shot.file)" :width="shot.width" :height="shot.height" loading="lazy" :alt="shot.alt">
            <p class="label mt-3">{{ shot.label }}</p>
          </li>
        </ul>
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="rule in kioskRules" :key="rule.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ rule.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ rule.text }}</span>
        </li>
      </ul>

      <div class="mt-figure grid grid-cols-1 items-center gap-x-gutter gap-y-8 md:grid-cols-12">
        <img class="mx-auto block h-auto w-[min(60%,16rem)] md:col-span-4" :src="asset('kiosk-wall.webp')" width="611" height="1100" loading="lazy" alt="The same kiosk screen in a wall-mounted housing with a card reader beside it.">
        <div class="prose md:col-span-8">
          <p>
            The kiosk was planned for two housings, free-standing and wall-mounted, and the
            interface was drawn to work at the height of each.
          </p>
          <p>
            Payment follows where the kiosk stands. A hall on a university campus adds the
            student card beside credit card, mobile pay and cash, each with its own confirmation
            and its own way of failing.
          </p>
        </div>
      </div>
    </CaseChapter>

    <!-- 03 -->
    <CaseChapter
      id="handoff"
      theme="theme-ku-white"
      number="03"
      :total="total"
      title="Four ways to receive an order"
      claim="How the food reaches the customer is a product decision before it is a screen. Each way changes the questions the checkout asks and what the customer is told afterwards."
    >
      <ol class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(way, index) in handoffs" :key="way.name" class="border-b border-rule py-5 lg:border-b-0">
          <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="mt-2 block font-display text-title-s">{{ way.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ way.text }}</span>
        </li>
      </ol>

      <div class="prose mt-figure">
        <p>
          The checkout asks only what the chosen way needs: a table number, a locker location, a
          note for the person carrying the bag. A hall can offer two of the four or all of them,
          and the screen lays out whichever it has.
        </p>
      </div>

      <CaseFigure number="3" caption="After payment the order becomes a line with five stops. The same line serves pickup, table, locker and delivery, with the stops each one needs.">
        <div class="grid grid-cols-1 items-start gap-[clamp(1rem,0.5rem+2vw,2rem)] md:grid-cols-[minmax(0,3.2fr)_minmax(0,1fr)]">
          <img class="block w-full rounded-xl ring-1 ring-rule" :src="asset('tracker-desktop.webp')" width="1360" height="768" loading="lazy" alt="Order tracking on the website: Received, In Progress, Waiting for Driver, Out for delivery, Delivered, with the estimated arrival time and the order details below.">
          <img class="mx-auto block w-[min(60%,16rem)] rounded-xl ring-1 ring-rule md:w-full" :src="asset('tracker-mobile.webp')" width="390" height="844" loading="lazy" alt="The same order tracking on a phone.">
        </div>
      </CaseFigure>
    </CaseChapter>

    <!-- 04 -->
    <CaseChapter
      id="platform"
      theme="theme-ku-ink"
      number="04"
      :total="total"
      title="From an app to a platform"
      claim="The software was offered to other operators as MixOS. A product built for one brand had to become something another brand could wear."
    >
      <CaseFigure number="4" caption="MixOS as I drew it for the launch material: one core and eight products around it, modelled and rendered in 3D.">
        <img
          class="block w-full rounded-xl"
          :src="asset('mixos.webp')"
          :srcset="`${asset('mixos-900.webp')} 900w, ${asset('mixos.webp')} 1800w`"
          sizes="(min-width: 80rem) 62rem, 92vw"
          width="1800"
          height="1012"
          loading="lazy"
          alt="A 3D drawing: a cloud marked MixOS at the centre, connected by glass channels to eight stacked tiles, one for each product."
        >
      </CaseFigure>

      <ul class="grid grid-cols-2 gap-x-gutter border-t border-ink sm:grid-cols-4">
        <li v-for="item in modules" :key="item" class="border-b border-rule py-3 font-display text-title-s">{{ item }}</li>
      </ul>

      <CaseProblem
        class="mt-figure"
        problem="Colours, logos and images were fixed in the product. A new operator meant design and engineering work for every screen, on every surface."
        answer="A theme the operator configures once, applied to web, mobile and kiosk, and a manual that says exactly what each setting changes and what to upload."
      />

      <CaseFigure number="5" caption="The customization manual I wrote and designed for operators: each setting, where it appears, and the size and format it needs.">
        <ul class="grid grid-cols-2 gap-[clamp(0.75rem,0.5rem+1.5vw,1.5rem)] md:grid-cols-4">
          <li v-for="page in manualPages" :key="page.file">
            <img class="block w-full rounded-md" :src="asset(page.file)" width="900" height="1274" loading="lazy" :alt="page.alt">
          </li>
        </ul>
      </CaseFigure>

      <div class="prose">
        <p>
          The manual sorts every colour by its job: three that carry the brand, three that carry
          meaning (success, warning, danger) and three for text and backgrounds. Each is shown on
          the component it changes, so an operator knows where a value lands before saving it.
        </p>
      </div>
    </CaseChapter>

    <!-- 05 -->
    <CaseChapter
      id="redesign"
      theme="theme-ku"
      number="05"
      :total="total"
      title="The redesign I proposed"
      claim="The first page listed restaurants. The proposal opens on food, and makes the mixed order the thing the page is about."
    >
      <CaseFigure number="6" caption="The proposed home. Categories, a row to start a mix across restaurants, rewards in view, and filters for price and diet.">
        <img class="block w-full rounded-xl ring-1 ring-rule" :src="asset('redesign-desktop.webp')" width="1920" height="1164" loading="lazy" alt="The proposed home page: a row of food categories with 3D icons, a rewards balance card, filters for price range and diet, a row of restaurant logos under the heading Create a new Mix, and rows for tastes and best sellers.">
      </CaseFigure>

      <div class="grid grid-cols-1 items-center gap-x-gutter gap-y-8 md:grid-cols-12">
        <img class="mx-auto block w-[min(60%,15rem)] rounded-xl ring-1 ring-rule md:col-span-3" :src="asset('redesign-mobile.webp')" width="390" height="1129" loading="lazy" alt="The proposed home on a phone, with the same categories, the mix row, tastes and best sellers, and a navigation bar at the bottom.">
        <div class="prose md:col-span-8 md:col-start-5">
          <p>
            Three decisions carry the proposal. People choose by craving before they choose by
            restaurant, so categories come first. “Create a new Mix” names what only this product
            does. Rewards move from an account page to the first screen, where they can change
            what someone orders.
          </p>
          <p>
            The interface was redesigned to ADA accessibility standards.
          </p>
          <p class="text-small text-ink-2">
            The 3D food icons in the proposal are by another designer, used as placeholders from
            <a href="https://dribbble.com/shots/16695627-Food-Memory-Hamburger-C4D-Detail" rel="noopener">this Dribbble set</a>.
          </p>
        </div>
      </div>
    </CaseChapter>

    <!-- 06 -->
    <CaseChapter
      id="lessons"
      theme="theme-ku-ink"
      number="06"
      :total="total"
      title="What it shows"
      claim="Three things I took from this product into every one since."
    >
      <ol class="grid grid-cols-1 gap-x-gutter border-t border-ink md:grid-cols-3">
        <li v-for="(lesson, index) in lessons" :key="lesson.title" class="border-b border-rule py-6 md:border-b-0">
          <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="h3 mt-3">{{ lesson.title }}</h3>
          <p class="mt-3 text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
    </CaseChapter>

    <CaseNext after="kitchen-united" />
  </article>
</template>
