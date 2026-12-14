<script setup lang="ts">
import { asOf, chapters, currentState, decisions, ladder, program, surfaces } from '~/data/now'
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'now')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/now/${file}`

// Shared class strings for the diagrams: flat line art in ink, labelled directly.
const box = 'border border-ink bg-paper'
const inverse = 'bg-ink text-paper'
const onInverse = 'text-paper/75'
const titleSmall = 'font-display text-title-s'
const monoNote = 'font-mono text-micro uppercase tracking-[0.06em] text-muted'

const sources = ['A trainer’s message', 'A PDF or a spreadsheet', 'An AI assistant', 'Your own idea']
const watches = ['Apple Watch', 'Garmin watches']

const people = [
  { label: 'Athletes', text: 'Web, iPhone, Android' },
  { label: 'Trainers', text: 'NOW Studio' },
  { label: 'AI assistants', text: 'One bridge for several assistants' },
]
const players = [
  { label: 'Apple Watch', text: 'Runs in Apple’s Workout app' },
  { label: 'Garmin watches', text: 'Runs in Garmin’s native player' },
]

const paths = [
  {
    label: 'Inside NOW',
    steps: [
      { name: 'Describe', text: 'Text, a PDF or a photo' },
      { name: 'Generate', text: 'A model answers in a fixed structure' },
      { name: 'Validate', text: 'Parser, then the workout contract', gate: true },
      { name: 'Review', text: 'The person confirms or changes it' },
      { name: 'Deliver', text: 'Saved and sent to the watch' },
    ],
  },
  {
    label: 'From an AI assistant',
    steps: [
      { name: 'Ask', text: 'In the assistant the person already uses' },
      { name: 'Interpret', text: 'The assistant reads the intent' },
      { name: 'Validate', text: 'NOW checks and converts', gate: true },
      { name: 'Link', text: 'A short link comes back' },
      { name: 'Deliver', text: 'Opens ready for the watch' },
    ],
  },
]

const evaluation = [
  { label: 'Original prompt and model', value: '7 of 18', share: 38.9 },
  { label: 'Revised prompt', value: '11 of 18', share: 61.1 },
  { label: 'Final configuration', value: '18 of 18', share: 100 },
  { label: 'Final configuration, new cases', value: '10 of 10', share: 100 },
]

const facts = [
  { value: '189', text: 'API routes recorded and tested against the contract' },
  { value: '93', text: 'shared fixture files read by server, web, iPhone and Android tests' },
  { value: '123', text: 'Garmin devices the watch app builds for' },
  { value: '94.8%', text: 'of 307 athlete actions recorded as present on web, iPhone and Android, in a table whose audit found errors' },
]

const lanes = [
  { name: 'Web', text: 'Server, shared model, contract' },
  { name: 'iPhone', text: 'Reference surface' },
  { name: 'Android', text: 'Parity with iPhone' },
  { name: 'Apple Watch', text: 'Companion' },
  { name: 'Garmin', text: 'Connect IQ app' },
]

const lessons = [
  {
    title: 'Decide what the thing is before what it does.',
    text: 'The most valuable decision was to give the workout a model of its own. Sharing, the trainer workspace, the assistants and both watches all followed from it.',
  },
  {
    title: 'A rule outlasts a reminder.',
    text: 'Every durable improvement came from turning an incident into a rule with a check behind it: the cost rule after an invoice, forward compatibility after a plan that would not open, the brand manual after an email that drew the logo wrong.',
  },
  {
    title: 'Agents amplify the process you have.',
    text: 'With a clear contract and clear ownership, parallel agents are very productive. Without them they produce divergence at the same speed. The organisation of the work mattered more than any prompt.',
  },
  {
    title: 'The scarce resource moves to validation.',
    text: 'Building stopped being the constraint. By mid-December most open issues were waiting on one thing: me, with a physical device in my hand. Planning has to start from that capacity and not from how much can be built.',
  },
  {
    title: 'Decided is not done, and built is not proven.',
    text: 'The discipline I value most is the labelling: built, tested on a device, released, measured. It is uncomfortable, because it keeps showing how much is still unproven. It is also the only way I know to lead a product honestly.',
  },
]

usePageSeo({
  title: 'NOW: building a connected sports ecosystem',
  description:
    'Case study: founding and leading NOW, which carries a training session from its author to the watch that runs it, across seven surfaces, built with AI agents.',
  path: '/work/now',
  imageAlt: 'The NOW mark beside a Garmin watch and an Apple Watch.',
  image: 'og/now.png',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <!-- Opening: the product's own ground and mark, inside the portfolio's frame -->
    <header class="theme-now overflow-hidden pt-[clamp(2.5rem,2rem+3vw,5rem)]">
      <div class="wrap">
        <p class="label">
          <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
        </p>
        <h1 class="display mt-[clamp(2rem,1.5rem+2.5vw,4rem)] max-w-[14ch]">Building a connected sports ecosystem</h1>
        <p class="lead mt-7 max-w-measure">{{ study.deck }}</p>
        <img
          class="mx-auto mt-[clamp(2rem,1.5rem+3vw,4rem)] w-full max-w-280"
          :src="asset('now-share.webp')"
          width="1200"
          height="630"
          alt="The NOW mark beside a Garmin watch and an Apple Watch, each showing today’s workout in the NOW app."
          fetchpriority="high"
        >
      </div>
    </header>

    <!-- Executive brief: the whole case in under a minute -->
    <section class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 id="brief-title" class="label">Brief</h2>
          <dl class="meta mt-4">
            <div><dt>Role</dt><dd>Founder and product lead</dd></div>
            <div><dt>Period</dt><dd>July 2026 to present</dd></div>
            <div>
              <dt>Team</dt>
              <dd>One person, directing AI coding agents organised by platform</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>Strategy, product, design, brand, architecture, quality, operations</dd>
            </div>
            <div>
              <dt>Surfaces</dt>
              <dd>Web, iPhone, Android, Apple Watch, Garmin, a trainer workspace, AI assistants</dd>
            </div>
            <div>
              <dt>Product</dt>
              <dd><a href="https://trainwith.now" rel="noopener">trainwith.now</a></dd>
            </div>
            <div><dt>Reading</dt><dd>About 20 minutes. Statuses as of {{ asOf }}.</dd></div>
          </dl>
        </div>

        <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
          <div>
            <h3 class="label">The situation</h3>
            <p class="h3 mt-2.5 font-normal">
              Training plans already exist: in a trainer’s message, a PDF, a spreadsheet, an AI
              chat. What is missing is execution. Someone still has to rebuild each session by hand
              before a watch can run it, and watches from different makers do not share a format.
            </p>
          </div>
          <div>
            <h3 class="label">What I decided</h3>
            <p class="h3 mt-2.5 font-normal">
              To treat the workout as an object that belongs to no vendor, and NOW as the road it
              travels: one contract, native apps, an adapter per watch, and AI assistants as a way
              in rather than a rival.
            </p>
          </div>
          <div>
            <h3 class="label">Where it stands</h3>
            <p class="h3 mt-2.5 font-normal">
              The iPhone, Apple Watch and Garmin apps are published. The trainer workspace is live
              on the web behind manual approval. Android is in closed testing. A stabilisation
              programme is running before the product opens to the public.
            </p>
            <p class="small mt-4 max-w-136">
              No adoption, retention or revenue figures appear in this case study, because none has
              been measured yet.
              <a href="#state">See what is published and what is not.</a>
            </p>
          </div>
          <p class="print:hidden">
            <a class="arrow-link" href="#decisions">Jump to the decisions</a>
          </p>
        </div>
      </div>
    </section>

    <!-- Index: fourteen chapters on one plate -->
    <div class="theme-racing print:hidden">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" />
    </div>

    <div>
      <div>
        <!-- 01 -->
        <CaseChapter
          id="opportunity"
          theme="theme-pine"
          number="01"
          title="The opportunity"
          claim="Recording a workout is a solved habit. Running the session someone else wrote for you is not."
        >
          <div class="prose">
            <p>
              Most people who train with structure already have a plan. A trainer sends it as a
              message. A club shares a spreadsheet. A PDF comes with a race entry. More and more
              often an AI assistant writes it. The plan is rarely the problem.
            </p>
            <p>
              The problem is the last step. A sports watch can guide an interval session step by
              step, with alerts for pace, heart rate or power, but only if the session exists on the
              watch in the maker’s own format. So people rebuild it by hand, block by block, or they
              run with the plan in their head and the watch as a stopwatch.
            </p>
            <p>
              Three kinds of fragmentation sit behind that. The <strong>sources</strong> are
              scattered across messages, documents and chats. The <strong>devices</strong> speak
              different formats, so a group with mixed watches cannot share one file. And the
              <strong>tools trainers use</strong> tend to keep the athlete inside the trainer’s
              account, so changing trainer means starting again.
            </p>
            <p>
              I wrote the first-release job in one line: <em>I already have a training
              plan. I want it on my Apple Watch without rebuilding every session.</em> The assumptions
              under it were written down as hypotheses to disprove, each marked unvalidated until
              there was evidence.
            </p>
          </div>

          <CaseFigure
            number="1"
            caption="The gap is between the plan and the wrist. NOW sits in it and does nothing else."
          >
            <div
              :class="[box, 'grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)]']"
              role="img"
              aria-label="Diagram. On the left, where training comes from: a trainer’s message, a PDF or spreadsheet, an AI assistant, your own idea. In the middle, NOW turns any of them into one structured workout. On the right, where it runs: Apple Watch and Garmin watches."
            >
              <div class="p-6" aria-hidden="true">
                <p class="label">Where training comes from</p>
                <ul :class="[titleSmall, 'mt-3.5 grid gap-2']">
                  <li v-for="item in sources" :key="item">{{ item }}</li>
                </ul>
              </div>
              <div :class="[inverse, 'grid content-center gap-2 p-6']" aria-hidden="true">
                <p :class="['label', onInverse]">NOW</p>
                <p class="font-display text-h3">One structured workout</p>
                <p :class="['text-small', onInverse]">Warm-up, intervals, targets, recovery, cool-down</p>
              </div>
              <div class="p-6" aria-hidden="true">
                <p class="label">Where it runs</p>
                <ul :class="[titleSmall, 'mt-3.5 grid gap-2']">
                  <li v-for="item in watches" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>
          </CaseFigure>
        </CaseChapter>

        <!-- 02 -->
        <CaseChapter
          id="vision"
          theme="theme-forest"
          number="02"
          title="Product vision"
          claim="NOW is not the training plan. It is the common road training moves on."
        >
          <div class="prose">
            <p>
              The vision fits in a sentence someone might say out loud: <em>“Send me the workout
              through NOW.”</em> The product should become the ordinary way a session travels
              between the person who wrote it and the watch that runs it, whoever those two are and
              whatever they wear.
            </p>
            <p>
              That makes NOW infrastructure for a relationship: athlete, trainer, watch and
              assistant, each keeping what is theirs. It also rules things out, and the vision page
              says so in plain words. NOW is not an AI personal trainer. It does not replace Apple
              Fitness or Garmin Connect. It does not sell health data. Joining a trainer is never
              required.
            </p>
            <p>
              In December I wrote twelve principles to hold the product to when a tempting
              opportunity appears. A few of them: workouts circulate freely; personalisation is the
              product and access is infrastructure; the athlete is the main beneficiary and not
              necessarily the payer; no technological lock-in; a new vertical opens on evidence,
              never on speculation.
            </p>
          </div>

          <blockquote class="mt-10 max-w-measure border-l-2 border-accent pl-6">
            <p class="h2 italic">Translate, do not prescribe.</p>
            <footer class="small mt-3.5">One of the product’s values, and the reason several features were never built.</footer>
          </blockquote>
        </CaseChapter>

        <!-- 03 -->
        <CaseChapter
          id="ecosystem"
          theme="theme-night"
          number="03"
          title="Ecosystem design"
          claim="One product with several surfaces. A new app is a surface and a new watch is an adapter; neither gets its own model."
        >
          <div class="prose">
            <p>
              The ecosystem has four kinds of participant. Athletes create, keep and run workouts.
              Trainers plan for groups and personalise for individuals. Watches run the session
              with their own native player. AI assistants are one more place a workout can come
              from.
            </p>
            <p>
              Two rules keep it coherent. The first is about ownership: an athlete’s account,
              calendar and history exist before, during and after any relationship with a trainer.
              The second is about structure: every surface speaks to one server through one
              contract, and the formats each watch needs are produced in one place.
            </p>
          </div>

          <CaseFigure
            number="2"
            caption="Everything passes through one workout object and one contract. That is what lets a session written anywhere run on any supported watch."
           
          >
            <div
              :class="[box, 'grid gap-3.5 p-[clamp(1.25rem,1rem+1.5vw,2.25rem)]']"
              role="img"
              aria-label="Ecosystem diagram in three layers. People and sources at the top: athletes, trainers and AI assistants. In the middle, the NOW core: one workout object, one contract and one server, with adapters for each watch. At the bottom, where the workout runs: Apple Watch through Apple’s Workout app and Garmin watches through Garmin’s native player. Results return to the athlete, and to the trainer only with the athlete’s consent."
            >
              <div class="grid gap-3.5 sm:grid-cols-3" aria-hidden="true">
                <div v-for="node in people" :key="node.label" class="grid gap-1 border border-ink px-4 py-3.5 text-small">
                  <p class="label">{{ node.label }}</p>
                  <p>{{ node.text }}</p>
                </div>
              </div>
              <p :class="[monoNote, 'text-center']" aria-hidden="true">create, send, personalise ↓</p>
              <div :class="[inverse, 'grid justify-items-center gap-2 px-5 py-6 text-center']" aria-hidden="true">
                <p :class="['label', onInverse]">NOW core</p>
                <p class="font-display text-h3">One workout object · one contract · one server</p>
                <p :class="['text-small', onInverse]">Validation, conversion, delivery, sharing links</p>
                <div class="mt-2.5 flex flex-wrap justify-center gap-2.5">
                  <span class="border border-paper/55 px-3 py-1 font-mono text-micro uppercase tracking-[0.06em]">Apple adapter</span>
                  <span class="border border-paper/55 px-3 py-1 font-mono text-micro uppercase tracking-[0.06em]">Garmin adapter</span>
                </div>
              </div>
              <p :class="[monoNote, 'text-center']" aria-hidden="true">deliver ↓ &nbsp;&nbsp; ↑ what was done</p>
              <div class="grid gap-3.5 sm:grid-cols-2" aria-hidden="true">
                <div v-for="node in players" :key="node.label" class="grid gap-1 border border-ink px-4 py-3.5 text-small">
                  <p class="label">{{ node.label }}</p>
                  <p>{{ node.text }}</p>
                </div>
              </div>
            </div>
          </CaseFigure>

          <table class="w-full border-collapse border-t border-ink text-left text-small">
            <caption class="sr-only">The surfaces of NOW, who uses each and what it is for</caption>
            <thead class="max-sm:hidden">
              <tr class="border-b border-rule">
                <th scope="col" class="label py-3 pr-4">Surface</th>
                <th scope="col" class="label py-3 pr-4">For</th>
                <th scope="col" class="label py-3">What it is for</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="surface in surfaces" :key="surface.name" class="border-b border-rule align-top max-sm:grid max-sm:py-3">
                <th scope="row" class="pr-4 font-semibold sm:py-3 sm:whitespace-nowrap">{{ surface.name }}</th>
                <td class="pr-4 max-sm:text-muted sm:py-3">{{ surface.who }}</td>
                <td class="sm:py-3">{{ surface.role }}</td>
              </tr>
            </tbody>
          </table>
          <p class="small mt-3.5">
            Each surface is at a different stage. <a href="#state">Chapter 13</a> says which are
            published.
          </p>
        </CaseChapter>

        <!-- 04 -->
        <CaseChapter
          id="strategy"
          theme="theme-leather"
          number="04"
          title="Product strategy"
          claim="Each step gets serious investment only when the step before it already happens without being pushed."
        >
          <div class="prose">
            <p>
              I drew the strategy as a ladder of seven rungs, from individual utility to a social
              protocol. It is mainly a tool for saying no. Supporting a third watch brand, a
              marketplace, a social feed and paid billing were all proposed at some point, and all
              of them wait, because the rung they belong to has not been earned.
            </p>
            <p>
              The same logic applies to money. Sending a workout is free today, and charging is
              deliberately not being built before the product has shown that it is wanted.
            </p>
            <p>
              Every piece of work has to state a goal, a method and a measure. Any proposal faces
              three questions: does it strengthen a growth loop or remove a limit, does it have a
              measure, and does it answer the current horizon? Three yeses and it enters. One no
              and it waits, written down.
            </p>
            <p>
              The honest part of the strategic map is its assessment of itself. Rung one works.
              Rung two is built, and I cannot yet call it proven, because the numbers that would
              prove it are not being read every week. I wrote that the strategic phase was “being
              done in the dark”, and measurement moved to the top of the development list.
            </p>
          </div>

          <CaseFigure
            number="3"
            caption="The ladder is a rule for investment, not a roadmap. NOW stands between the first rung and the start of the second."
            :note="`Position as of ${asOf}.`"
          >
            <ol class="border-t border-ink">
              <li
                v-for="step in ladder"
                :key="step.rung"
                class="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-0.5 border-b border-rule px-3.5 py-3.5 text-small md:grid-cols-[2rem_12rem_minmax(0,1fr)_13rem] md:items-baseline"
                :class="{ 'bg-paper-2 shadow-[inset_3px_0_0_var(--accent)]': step.rung === '1' || step.rung === '2' }"
              >
                <span class="row-span-3 pt-0.5 font-mono text-micro text-muted md:row-span-1">{{ step.rung }}</span>
                <span :class="titleSmall">{{ step.name }}</span>
                <span class="text-ink-2">{{ step.line }}</span>
                <span :class="monoNote">{{ step.state }}</span>
              </li>
            </ol>
          </CaseFigure>
        </CaseChapter>

        <!-- 05 -->
        <CaseChapter
          id="experience"
          theme="theme-now"
          number="05"
          title="Experience design"
          claim="Consistency across seven surfaces is not a styling problem. It is a set of rules about what a workout is and who may change it."
        >
          <div class="prose">
            <p>
              The visible design is deliberately quiet: a dark ground, one action colour, a bar
              chart that shows the shape of a session at a glance. The harder design work is in
              rules of behaviour, each written after a real inconsistency appeared.
            </p>
            <ul>
              <li>
                <strong>One workout component.</strong> Showing and editing a workout is a single
                shared component. A defect is fixed there, never in a copy on one screen.
              </li>
              <li>
                <strong>No silent effects.</strong> Nothing changes for an athlete without the
                trainer knowing, and the reverse. Every change answers with its effect.
              </li>
              <li>
                <strong>Editing edits that workout.</strong> An athlete who edits a session a
                trainer sent is editing that session, not a copy. The trainer is told and can adopt
                the change.
              </li>
              <li>
                <strong>Actions end where the result is.</strong> After an action the product goes
                to the result and marks it. No screen opens on a question.
              </li>
              <li>
                <strong>Limits are said, not enforced by refusing.</strong> If a watch cannot run
                part of a session, the product says which part and delivers the rest.
              </li>
            </ul>
            <p>
              Words are part of the interface. A writing guide asks three questions of every
              sentence: is it about the person, would they say this word, is it true for them right
              now? It came from a loading message that was accurate about the system and said
              nothing about the person’s workout. The same care decided vocabulary. In Brazil, the
              first market, the product avoids the English loanword for a trainer, because there it
              carries the wrong meaning.
            </p>
            <p>
              The brand follows the same discipline. Its manual gives every element a job: the
              mark is never redrawn, the step chart appears only where a workout exists, a sport
              pictogram names a sport and is never decoration. Colour tokens are tested for drift
              across web, iPhone and Android.
            </p>
          </div>

          <CaseFigure
            number="4"
            caption="One object, three views. The same six-by-400-metre session on the home screen, as a workout and in the editor."
            note="iPhone app, App Store screenshots, sample data."
           
          >
            <div class="grid grid-cols-3 items-center justify-items-center gap-[clamp(0.75rem,0.5rem+1.5vw,2rem)] bg-now-ink p-[clamp(1.25rem,1rem+2vw,3rem)] *:rounded-[clamp(0.5rem,2.4vw,1.75rem)] *:border *:border-now-graphite">
              <img :src="asset('iphone-01-home.webp')" width="720" height="1566" loading="lazy" alt="NOW home screen on iPhone. Today’s session appears as a card with a step chart, above a field that reads ‘Describe a workout or a plan’.">
              <img :src="asset('iphone-03-workout.webp')" width="720" height="1566" loading="lazy" alt="Workout page for ‘6 × 400 m Intervals’. A coloured bar shows warm-up, six fast and easy repeats, and cool-down, with the pace target for the fast part and a button to send it to the watch.">
              <img :src="asset('iphone-04-editor.webp')" width="720" height="1566" loading="lazy" alt="The step editor for the same workout, with an interval block, a pace range and controls to add a step or an interval.">
            </div>
          </CaseFigure>

          <CaseFigure
            number="5"
            caption="On the wrist NOW shows what is next and hands over. The maker’s own player runs the session."
            note="Apple Watch: App Store screenshot. Garmin: Connect IQ simulator capture from the store submission, with sample data in Portuguese."
          >
            <div class="grid grid-cols-2 items-center justify-items-center gap-[clamp(0.75rem,0.5rem+1.5vw,2rem)] bg-now-ink p-[clamp(1.25rem,1rem+2vw,3rem)]">
              <img class="max-w-[min(100%,13rem)] rounded-[18%]" :src="asset('watch-workouts.webp')" width="416" height="496" loading="lazy" alt="NOW on Apple Watch, listing today’s interval session and a strength session.">
              <img class="max-w-[min(100%,13rem)] rounded-full" :src="asset('garmin-list-today.webp')" width="454" height="454" loading="lazy" alt="NOW on a round Garmin watch, showing today’s easy run as the first of six items.">
            </div>
          </CaseFigure>
        </CaseChapter>

        <!-- 06 -->
        <CaseChapter
          id="conversation"
          theme="theme-navy"
          number="06"
          title="Conversational interfaces"
          claim="Language is the input. A validated structure is the only output that counts."
        >
          <div class="prose">
            <p>
              People describe training in sentences: “ten minutes easy, then six times 400 metres
              hard with 90 seconds jogging”. NOW accepts that sentence, and since November a PDF or
              a photo, and returns a structured workout. The interesting decisions are about what
              happens between the two.
            </p>
            <p>
              <strong>The model’s answer is treated as untrusted input.</strong> It must fit a
              schema, pass the server’s parser, and then pass the same contract a hand-built
              workout passes. The person reviews it before anything is saved. A cancelled or failed
              generation costs them nothing from their daily allowance.
            </p>
            <p>
              <strong>Valid is not the same as faithful.</strong> An answer can be well formed and
              still be a wrong reading of what the person wrote. So syntax and meaning are checked
              separately, and when something has to be adapted the product reports it. It never
              quietly swaps a range for a single value.
            </p>
            <p>
              <strong>Assistants are a way in.</strong> For people who already plan their training
              in an AI assistant, NOW exposes one bridge that several assistants can call. The
              assistant interprets the request on the person’s own subscription. NOW owns
              structure, validation, conversion and delivery, and returns a link that opens ready
              for the watch. NOW never pays for inference in that path, and there is deliberately
              no NOW chat interface.
            </p>
          </div>

          <CaseFigure
            number="6"
            caption="Two entrances, one door. Whether the sentence is read by NOW’s generator or by someone’s assistant, the result faces the same validation as a workout built by hand."
           
          >
            <div
              :class="[box, 'grid divide-y divide-ink']"
              role="img"
              aria-label="Flow diagram with two paths. Path one, inside NOW: the person describes a session, a model answers in a fixed structure, the server parses and validates it against the workout contract, the person reviews it, and it is saved and sent to the watch. Path two, from an AI assistant: the person asks the assistant, the assistant interprets and calls NOW, NOW validates and converts, and returns a link that opens in the app or the site, ready for the watch."
            >
              <div v-for="path in paths" :key="path.label" class="p-[clamp(1.25rem,1rem+1vw,1.75rem)]" aria-hidden="true">
                <p class="label">{{ path.label }}</p>
                <ol class="mt-4 grid gap-2 lg:grid-cols-5">
                  <li
                    v-for="(step, i) in path.steps"
                    :key="step.name"
                    class="grid gap-0.5 border border-ink px-3.5 py-3 text-small leading-snug"
                    :class="step.gate ? inverse : ''"
                  >
                    <span class="font-mono text-micro" :class="step.gate ? onInverse : 'text-muted'">{{ String(i + 1).padStart(2, '0') }}</span>
                    <strong class="font-semibold">{{ step.name }}</strong>
                    <span :class="step.gate ? onInverse : 'text-ink-2'">{{ step.text }}</span>
                  </li>
                </ol>
              </div>
            </div>
          </CaseFigure>

          <div class="prose">
            <p>
              I did not want to judge the generator by impression, so in September I built an
              evaluation: a set of requests in Portuguese, English and a mix of both, covering the
              cases that tend to go wrong, such as run-walk totals, an invented warm-up, recovery
              by distance, decimal commas. The answers are judged by deterministic checks, not by a
              second model.
            </p>
          </div>

          <CaseFigure
            number="7"
            caption="Rewriting the prompt was not enough. The battery passed only after the model and its reasoning settings changed too."
            note="Evaluation of 20 September 2026. Small samples; wording checks only; it did not cover documents, photos or whole plans. A change of prompt or model requires a new run."
          >
            <dl class="grid gap-4 border-t border-ink pt-5">
              <div v-for="row in evaluation" :key="row.label">
                <dt class="text-small text-ink-2">{{ row.label }}</dt>
                <dd class="mt-1.5 grid grid-cols-[minmax(0,1fr)_4.75rem] items-center gap-3.5">
                  <span class="block h-3.5 border border-ink bg-paper-2">
                    <span class="block h-full bg-ink" :style="{ width: `${row.share}%` }" />
                  </span>
                  <span class="font-mono text-small tabular-nums">{{ row.value }}</span>
                </dd>
              </div>
            </dl>
          </CaseFigure>
        </CaseChapter>

        <!-- 07 -->
        <CaseChapter
          id="engineering"
          theme="theme-pine"
          number="07"
          title="Engineering and interoperability"
          claim="“Created, but does not open” is a defect. The architecture exists to make that sentence impossible."
        >
          <div class="prose">
            <p>
              Apple and Garmin describe a workout differently and can do different things. Early
              on, NOW stored sessions in Apple’s shape. In September I replaced that with a
              canonical workout that belongs to neither, and made each watch an adapter that
              declares what it preserves, what it transforms, what it can only show as text and
              what it cannot run. NOW does not replace the native player on either watch.
            </p>
            <p>
              The apps are native on every platform and share no UI code, by choice. What they
              share is a contract: a single version number that every client sends and the server
              answers to. An older app is served conservatively. An app that is ahead of production
              fails a check before it can ship.
            </p>
            <p>
              Interoperability is a rule with a procedure behind it. A workout or plan of any
              sport, created on any surface, opens and works on every surface. A feature is not
              done until a shared fixture exists for it and the server, the site, the iPhone suite
              and the Android suite all read that same file. A compatibility monitor is generated
              from the code and shows, for each feature and surface, whether it is built, tested on
              a device, or released.
            </p>
            <p>
              Forward compatibility came from an incident. An older build could not open a plan
              that contained a swim. The rule that followed: a client never refuses and never
              destroys what it does not understand.
            </p>
          </div>

          <CaseFigure
            number="8"
            caption="The contract moved eighteen times in three weeks, and the release never closed. Freezing it was a product decision as much as a technical one."
            :note="`Contract 19 is the frozen contract of release 1.4, as of ${asOf}.`"
          >
            <div
              class="flex flex-wrap gap-1.5"
              role="img"
              aria-label="A row of nineteen marks, one per contract version. Versions 1 to 18 arrived over about three weeks. Version 19 is marked as frozen."
            >
              <span
                v-for="n in 19"
                :key="n"
                class="grid h-10.5 place-items-center border border-ink font-mono text-micro leading-tight"
                :class="n === 19 ? [inverse, 'w-18'] : 'w-8.5 text-ink-2'"
                aria-hidden="true"
              >
                {{ n }}<span v-if="n === 19" class="text-[0.625rem] uppercase tracking-label">frozen</span>
              </span>
            </div>
          </CaseFigure>

          <dl class="mt-10 grid grid-cols-2 gap-x-gutter border-t border-ink lg:grid-cols-4">
            <div v-for="fact in facts" :key="fact.value" class="border-b border-rule py-4.5">
              <dt class="font-display text-h2 leading-none tracking-tight">{{ fact.value }}</dt>
              <dd class="mt-2 max-w-88 text-small leading-snug text-ink-2">{{ fact.text }}</dd>
            </div>
          </dl>
          <p class="small mt-3.5">
            Counted in the repository on {{ asOf }}. The parity figure comes from a generated table
            that was itself audited (see chapter 9).
          </p>
        </CaseChapter>

        <!-- 08 -->
        <CaseChapter
          id="agents"
          theme="theme-wine"
          number="08"
          title="AI-enabled product development"
          claim="I am the only person on the team. The agents do most of the implementation. The work that stayed mine is deciding, validating and publishing."
        >
          <div class="prose">
            <p>
              NOW is built by one person directing AI coding agents. The repository shows it:
              2,069 commits between 23 July and 14 December 2026, almost all under one human identity, and
              about 83% of them carrying an AI co-author line. That number measures orchestration,
              not typing, and I would not present it as personal output.
            </p>
            <p>
              The useful question is how the work is organised so that it stays coherent.
            </p>
            <ul>
              <li>
                <strong>One working copy per platform.</strong> Web, iPhone, Android, Apple Watch
                and Garmin each have their own, with one agent context at a time. The main branch
                means “decided” and is the single home of the documentation.
              </li>
              <li>
                <strong>Clear ownership.</strong> The server, the shared model and the contract
                number belong to the web copy. A native agent that needs a server change writes it
                in its hand-back.
              </li>
              <li>
                <strong>A hand-back at the end of every task.</strong> What was verified, what was
                not, and what the next person needs to know.
              </li>
              <li>
                <strong>Documentation as memory.</strong> Agents start each conversation with no
                memory, so the rules, decisions and status live in dated documents. Generated pages
                are marked “do not edit by hand”, and superseded pages say so.
              </li>
            </ul>
            <p>
              The limits of autonomy are written down. An agent does not submit to a store, spend
              money or accept a risk on its own authority. It never writes “tested” for
              something that was not run. Anything that depends on a device counts as verified only
              after I have run it on a physical device with the store build. Decisions reach me as
              numbered questions with the recommended option first, and my answers are recorded.
            </p>
          </div>

          <CaseFigure
            number="9"
            caption="The agents work in parallel and stay in their lane. Everything that is irreversible or outward-facing goes through one person."
           
          >
            <div
              :class="[box, 'grid gap-3.5 p-[clamp(1.25rem,1rem+1.5vw,2.25rem)] text-small leading-snug']"
              role="img"
              aria-label="Organisation diagram. At the top, the founder decides, validates on real devices, publishes and accepts risk. In the middle, the main branch holds what is decided, along with the documentation. Below it, five platform working copies: web, which also owns the server and the contract; iPhone; Android; Apple Watch; and Garmin. Each returns a hand-back stating what was verified and what was not."
            >
              <div :class="[inverse, 'grid gap-1 px-4.5 py-4 text-center']" aria-hidden="true">
                <p :class="['label', onInverse]">Founder</p>
                <p>Decides · validates on real devices · publishes · accepts risk</p>
              </div>
              <div class="grid gap-1 border border-ink px-4.5 py-4 text-center" aria-hidden="true">
                <p class="label">Main branch</p>
                <p>What is decided · documentation as the source of truth</p>
              </div>
              <ul class="grid grid-cols-2 gap-2.5 lg:grid-cols-5" aria-hidden="true">
                <li v-for="lane in lanes" :key="lane.name" class="grid gap-1 border border-dashed border-ink px-3.5 py-3">
                  <strong class="font-semibold">{{ lane.name }}</strong>
                  <span class="text-ink-2">{{ lane.text }}</span>
                </li>
              </ul>
              <p class="small text-center" aria-hidden="true">
                Every task ends with a hand-back: verified, not verified, needed from others.
              </p>
            </div>
          </CaseFigure>
        </CaseChapter>

        <!-- 09 -->
        <CaseChapter
          id="quality"
          theme="theme-night"
          number="09"
          title="Quality and governance"
          claim="When code is cheap to produce, quality stops being a craft problem and becomes a management one."
        >
          <div class="prose">
            <p>
              Agents can produce a feature on five surfaces in a day. They can also produce five
              slightly different features. By December the product had grown faster than my
              ability to know whether it was coherent, so I stopped adding and set up a
              stabilisation programme: seven initiatives, each with a question to answer, a method
              and a measure.
            </p>
          </div>

          <CaseFigure
            number="10"
            caption="Seven initiatives, each owning one question. Most have delivered their investigation; fewer have delivered their fixes."
            :note="`Status as of ${asOf}. Nothing here is presented as finished unless it says so.`"
           
          >
            <ol class="border-t border-ink">
              <li
                v-for="item in program"
                :key="item.number"
                class="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-b border-rule py-4 text-small lg:grid-cols-[2.25rem_13rem_minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline lg:gap-x-5"
              >
                <span class="row-span-3 pt-1 font-mono text-micro text-muted lg:row-span-1">{{ item.number }}</span>
                <span :class="titleSmall">{{ item.name }}</span>
                <span class="text-ink-2 italic">{{ item.question }}</span>
                <span>{{ item.state }}</span>
              </li>
            </ol>
          </CaseFigure>

          <div class="prose">
            <p>A few mechanisms matter more than the list.</p>
            <ul>
              <li>
                <strong>An evidence standard.</strong> Every report separates what was observed,
                what was inferred and what was not verified, and names the command that reproduces
                it.
              </li>
              <li>
                <strong>Metrics that are allowed to go down.</strong> The parity table said 95.8%.
                An audit sampled about a third of it and found that seven of the eight wrong cells
                flattered the product. The score was corrected downward, and intended differences
                now count as differences.
              </li>
              <li>
                <strong>Three states, no percentages.</strong> A readiness criterion is met, not
                met or not verified, and not verified is the default.
              </li>
              <li>
                <strong>A report that can say no.</strong> The readiness report recommended
                approving none of the four launch milestones. I count that as the system working.
              </li>
            </ul>
            <p>
              The definition of launch is one sentence: a stranger, with nobody helping, goes from
              hearing about NOW to running a workout on their watch, and can leave, without meeting
              a dead end or a promise the product does not keep.
            </p>
          </div>
        </CaseChapter>

        <!-- 10 -->
        <CaseChapter
          id="operations"
          theme="theme-forest"
          number="10"
          title="Operational maturity"
          claim="A product that only its founder can operate, from a terminal, is not ready to grow."
        >
          <div class="prose">
            <p>
              Today every operational act is still a command I run myself: approving a trainer,
              changing a limit, looking into a support question, reviewing a reported workout.
              That is acceptable for a pilot and a liability for anything larger.
            </p>
            <p>
              The work on operations has four parts, and they are at different stages.
            </p>
            <ul>
              <li>
                <strong>Cost.</strong> Rule 1 is enforced in code and in the deploy script, and a
                cost check runs at the end of every deploy. Any server work must first answer five
                questions with numbers, including what it costs at scale and in the worst
                case.
              </li>
              <li>
                <strong>Capacity.</strong> Sign-ups, invitations and AI usage can be paused or
                capped through configuration, with no deploy. These switches have been rehearsed
                in a test environment and not yet exercised in production.
              </li>
              <li>
                <strong>Administration, support and moderation.</strong> NOW Control brings the
                terminal commands into a guarded admin area with its own identity and an
                append-only log of every action. It is built on a branch and switched off until I
                enable it.
              </li>
              <li>
                <strong>Observability and recovery.</strong> Restoring from a backup has been
                rehearsed end to end in a test environment. Monitoring and alerting are the least
                mature part and are tracked as release blockers, not as nice-to-haves.
              </li>
            </ul>
            <p>
              I would rather show this as unfinished than tidy it up. The point of the readiness
              work is that operational gaps are listed, owned and block a launch, instead of being
              discovered by users.
            </p>
          </div>
        </CaseChapter>

        <!-- 11 -->
        <CaseChapter
          id="growth"
          theme="theme-leather"
          number="11"
          title="Growth and community"
          claim="Growth should come from loops that feed themselves, and from trainers who have their own reason for NOW to continue."
        >
          <div class="prose">
            <p>
              I planned growth with the vocabulary of systems thinking: stocks, flows, reinforcing
              and balancing loops. Five loops are named in the product: the link someone shares,
              the image that travels with it, the assistant that hands over a workout, the trainer
              who brings a group, and the public library. Each has a stated measure and an honest
              note on whether that measure is being read today.
            </p>
            <p>
              The trainer loop matters most, because one trainer brings a group. NOW Studio exists
              for it, with a deliberately narrow scope: build a week, send it to a group,
              personalise for one athlete, see what was done. It stops where established tools are
              already strong, such as billing and client management, so a trainer can use it
              beside what they have.
            </p>
            <p>
              The community plan is a sequence. Trainers first try the product as
              <strong>pioneers</strong>, and nothing is asked of them: no followers, no publicity.
              Those who adopt it with their own athletes may become
              <strong>ambassadors</strong>. Commercial partnership is named only as a
              possibility. The invitation page was reviewed line by line to remove anything that
              could read as a promise.
            </p>
            <p>
              The principle behind it: NOW should help people
              grow through it, and not simply use them to grow.
            </p>
          </div>

          <CaseFigure
            number="11"
            caption="The trainer’s promise in one image: the workout you prescribe, on every athlete’s watch."
            note="Public share image for NOW Studio, in Brazilian Portuguese, the product’s first market. Names and data are fictional samples. The phone view is a design: the Studio apps are not in the stores yet."
           
          >
            <img :src="asset('studio-share.webp')" width="1200" height="630" loading="lazy" alt="NOW Studio share image. A headline in Portuguese above a weekly planning grid for a running group, with an Apple Watch, a Garmin watch and a phone showing the trainer’s dashboard.">
          </CaseFigure>
        </CaseChapter>

        <!-- 12 -->
        <CaseChapter
          id="decisions"
          theme="theme-bone"
          number="12"
          title="Decisions and trade-offs"
          claim="Most of these are decisions not to build, to wait, or to change my mind in writing."
        >
          <CaseDecisionLog :decisions="decisions" />
          <div class="prose mt-8">
            <p>
              Two of these entries are reversals. I keep them in the log on purpose. A superseded
              page in the documentation carries a banner that says so; it is not quietly edited. A
              decision record that only shows the decisions that held is not a record.
            </p>
          </div>
        </CaseChapter>

        <!-- 13 -->
        <CaseChapter
          id="state"
          theme="theme-pine"
          number="13"
          title="Results and current state"
          claim="What exists is a working ecosystem and the system that governs it. What does not exist yet is evidence of adoption."
        >
          <div class="prose">
            <p>
              I separate four things here: what is in people’s hands, what is built and waiting to
              be validated, what is planned, and what is only a target. The list is dated
              {{ asOf }} and will change.
            </p>
          </div>

          <div class="mt-10 border-t border-ink">
            <section
              v-for="group in currentState"
              :key="group.status"
              class="grid gap-3 border-b border-rule py-5.5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
            >
              <h3><StatusTag :status="group.status" /></h3>
              <ul class="grid max-w-measure list-disc gap-2 pl-[1.1em] marker:text-muted">
                <li v-for="item in group.items" :key="item">{{ item }}</li>
              </ul>
            </section>
            <section class="grid gap-3 border-b border-rule py-5.5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
              <h3><StatusTag status="measured" /></h3>
              <ul class="grid max-w-measure list-disc gap-2 pl-[1.1em] marker:text-muted">
                <li>
                  Delivery from the web to an Apple Watch, confirmed on a physical device on 15
                  September 2026.
                </li>
                <li>The AI evaluation in chapter 6 and the engineering counts in chapter 7.</li>
                <li>
                  Users, retention, shared workouts, revenue:
                  <strong class="font-semibold">not measured, and not claimed.</strong>
                </li>
              </ul>
            </section>
          </div>
        </CaseChapter>

        <!-- 14 -->
        <CaseChapter
          id="lessons"
          theme="theme-racing"
          number="14"
          title="Lessons learned"
          claim="Five things this project taught me. Most of them started with something going wrong."
        >
          <ol class="grid max-w-176 gap-9">
            <li v-for="(lesson, i) in lessons" :key="lesson.title" class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 gap-y-2.5">
              <span class="pt-2.5 font-mono text-micro text-muted">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3 class="h3">{{ lesson.title }}</h3>
              <p class="col-start-2 text-pretty text-ink-2">{{ lesson.text }}</p>
            </li>
          </ol>
        </CaseChapter>

        <nav class="theme-night print:hidden" aria-label="Continue">
          <div class="wrap flex flex-wrap gap-x-12 gap-y-6 py-12">
            <NuxtLink class="arrow-link" to="/ai">How I work with AI across products</NuxtLink>
            <NuxtLink class="arrow-link" to="/contact">Talk about this work</NuxtLink>
          </div>
        </nav>
      </div>
    </div>
  </article>
</template>
