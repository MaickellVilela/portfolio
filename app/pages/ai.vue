<script setup lang="ts">
usePageSeo({
  title: 'AI & Product',
  description:
    'How Maickell Vilela works with AI in three ways: as an interface, as a product capability and as a way of organising work. With examples from NOW.',
  path: '/ai',
})

const dimensions = [
  {
    id: 'interface',
    kind: 'interface' as const,
    theme: 'theme-racing',
    number: '01',
    name: 'AI as an interface',
    claim: 'When language, context and intent become part of the interaction, the design problem is what happens between the sentence and the result.',
    paragraphs: [
      'A conversational interface is easy to demonstrate and hard to make trustworthy. The person says something loose. The product has to turn it into something exact, show what it understood, and leave the person in control of what is kept.',
    ],
    principles: [
      { name: 'Language in, structure out.', text: 'The sentence is the input. The output is an object the rest of the product already knows how to handle.' },
      { name: 'Show before saving.', text: 'The person reviews what was understood. Nothing is saved, sent or changed without their confirmation.' },
      { name: 'Say what was adapted.', text: 'If the request could not be honoured exactly, the product says where. It does not quietly approximate.' },
      { name: 'An unclear request changes nothing.', text: 'When the intent is ambiguous, the right answer is to say so.' },
    ],
    evidence: [
      { text: 'NOW turns a described session, a PDF or a photo into a structured workout a watch can run.', to: '/work/now#conversation' },
      { text: 'At Zaga Labs in 2024 I designed and built a conversational interface for a stress-management platform, from research to frontend.' },
      { text: 'At SoftExpert in 2018 I prototyped and built a chatbot to validate new product features with users.' },
    ],
  },
  {
    id: 'capability',
    kind: 'capability' as const,
    theme: 'theme-night',
    number: '02',
    name: 'AI as a product capability',
    claim: 'A model inside a product is a component like any other. It needs a contract, a test, a budget and an off switch.',
    paragraphs: [
      'Integrating a model is the short part. The long part is everything a product owes its users around it: answers that can be checked, behaviour that can be measured, costs that cannot run away, and data that stays where it was promised to stay.',
    ],
    principles: [
      { name: 'The model’s answer is untrusted input.', text: 'It passes the same validation as anything a person builds by hand. A well-formed answer can still be a wrong one, so structure and meaning are checked separately.' },
      { name: 'Evaluate with fixed checks.', text: 'A repeatable set of cases, judged by deterministic rules. A change of prompt or model means a new run.' },
      { name: 'Cost has a ceiling.', text: 'A limit per person, a limit for everyone together, and a switch that turns the feature off in about a minute.' },
      { name: 'Meet people in the assistant they use.', text: 'Through an open protocol, an assistant interprets the request and the product validates, converts and delivers. The product pays for no inference on that path.' },
      { name: 'Privacy as a design rule.', text: 'Prompts are kept out of logs and analytics, and health values are not part of what a model receives. The rule is audited, because rules drift.' },
    ],
    evidence: [
      { text: 'NOW’s generator went from 7 of 18 to 18 of 18 evaluation cases, then 10 of 10 on new ones. The sample is small, and the record says what it did not cover.', to: '/work/now#conversation' },
      { text: 'One bridge is built so that several AI assistants can create workouts in NOW. The directory listings are still under review.', to: '/work/now#conversation' },
    ],
  },
  {
    id: 'workforce',
    kind: 'workforce' as const,
    theme: 'theme-wine',
    number: '03',
    name: 'AI as a workforce multiplier',
    claim: 'Agents can do a team’s volume of work. They need what a team needs: ownership, a way to hand work back, and a line they do not cross.',
    paragraphs: [
      'I build NOW alone, with AI coding agents doing most of the implementation across five platforms (about 83% of commits carry an AI co-author line). What makes that work is the organisation around the agents much more than the instructions given to any one of them.',
    ],
    principles: [
      { name: 'One lane per agent.', text: 'Each platform has its own working copy and a clear owner for shared parts, so parallel work does not collide.' },
      { name: 'Every task ends with a hand-back.', text: 'What was verified, what was not, and what someone else needs to do.' },
      { name: 'Documentation is the memory.', text: 'Agents start with none. Rules, decisions and status live in dated documents that say which one is true.' },
      { name: 'Evidence has a standard.', text: 'Observed, inferred and not verified are kept apart. “Tested” is never written for something that was not run.' },
      { name: 'Autonomy has written limits.', text: 'Agents do not publish to a store, spend money or accept a risk on their own authority.' },
    ],
    evidence: [
      { text: 'How NOW’s development is organised, and what the repository shows about it.', to: '/work/now#agents' },
      { text: 'The stabilisation programme that keeps the output coherent.', to: '/work/now#quality' },
    ],
  },
]

const kept = [
  'Deciding what the product is for, and what it will not do.',
  'Validating on a real device, as a real person would use it.',
  'Anything irreversible or outward-facing: publishing, spending, promising.',
  'Accepting a risk, in writing, with a date.',
  'Taste: whether the result is good, and not only correct.',
]
</script>

<template>
  <div>
    <PageHead
      theme="theme-navy"
      label="AI & Product"
      title="AI is not one skill. It shows up in three places."
      deck="In what a person can say to a product, in what the product can do, and in how the work of building it gets done. Each asks for different judgement."
    />

    <nav class="theme-navy print:hidden" aria-label="On this page">
      <ol class="wrap grid border-t border-rule md:grid-cols-3">
        <li v-for="item in dimensions" :key="item.id" class="border-b border-rule md:border-b-0 md:not-last:border-r">
          <a :href="`#${item.id}`" class="grid gap-1 py-4 no-underline md:px-5 md:first:pl-0">
            <span class="font-mono text-micro text-muted">{{ item.number }}</span>
            <span class="font-display text-title-s">{{ item.name }}</span>
          </a>
        </li>
      </ol>
    </nav>

    <section
      v-for="item in dimensions"
      :id="item.id"
      :key="item.id"
      :class="item.theme"
      :aria-labelledby="`${item.id}-title`"
    >
      <div class="wrap grid grid-cols-1 gap-x-gutter gap-y-10 py-section lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="font-display text-[clamp(5rem,3rem+8vw,10rem)] leading-[0.78] font-semibold tracking-[-0.04em] text-accent" aria-hidden="true">{{ Number(item.number) }}</p>
          <h2 :id="`${item.id}-title`" class="h2 mt-6">{{ item.name }}</h2>
          <p class="lead mt-5 text-ink">{{ item.claim }}</p>
          <AiDiagram class="mt-10 max-w-104" :kind="item.kind" />
        </div>
        <div class="lg:col-span-7">
          <div class="prose">
            <p v-for="paragraph in item.paragraphs" :key="paragraph">{{ paragraph }}</p>
          </div>

          <h3 class="label mt-10">What I hold to</h3>
          <dl class="mt-3 border-t border-rule">
            <div
              v-for="principle in item.principles"
              :key="principle.name"
              class="grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            >
              <dt class="font-display text-title-s">{{ principle.name }}</dt>
              <dd class="text-small text-ink-2">{{ principle.text }}</dd>
            </div>
          </dl>

          <h3 class="label mt-10">Where I have done it</h3>
          <ul class="mt-3 grid gap-3 text-small">
            <li v-for="entry in item.evidence" :key="entry.text" class="grid grid-cols-[1.25rem_minmax(0,1fr)]">
              <span class="text-muted" aria-hidden="true">—</span>
              <NuxtLink v-if="entry.to" :to="entry.to">{{ entry.text }}</NuxtLink>
              <span v-else>{{ entry.text }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="theme-signal" aria-labelledby="kept-title">
      <div class="wrap grid grid-cols-1 gap-x-gutter gap-y-8 py-section lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="label">The human part</p>
          <h2 id="kept-title" class="h2 mt-4">What I do not hand over.</h2>
        </div>
        <ol class="border-t border-rule lg:col-span-7">
          <li
            v-for="(line, i) in kept"
            :key="line"
            class="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-rule py-4"
          >
            <span class="pt-1.5 font-mono text-micro text-muted">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="font-display text-title-s">{{ line }}</span>
          </li>
        </ol>
      </div>
    </section>

    <section class="wrap py-section-tight" aria-labelledby="tools-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-6 lg:grid-cols-12">
        <h2 id="tools-title" class="label lg:col-span-5">A note on tools</h2>
        <div class="prose lg:col-span-7">
          <p>
            I use Claude, ChatGPT, Gemini and Cursor, among others, and I expect that list to be
            different a year from now. The tools are replaceable. What carries over is knowing
            where a model belongs in a product, what to ask of it, how to check its work, and what
            has to stay with a person.
          </p>
          <p><NuxtLink class="arrow-link" to="/work/now">See all three at work in the NOW case study</NuxtLink></p>
        </div>
      </div>
    </section>
  </div>
</template>
