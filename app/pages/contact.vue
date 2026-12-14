<script setup lang="ts">
import { site } from '~/data/site'

usePageSeo({
  title: 'Contact',
  description:
    'Contact Maickell Vilela about product leadership, design leadership and AI product roles. Email, LinkedIn and GitHub.',
  path: '/contact',
})

const openTo = [
  'Leading a product: product lead, head of product, technical product management.',
  'Leading design: principal product designer, product design lead, head of design.',
  'AI product work, where the model, the interface and the business case are decided together.',
  'Advisory conversations with founders building products with AI agents.',
]

const channels = [
  { label: 'Email', text: site.email, href: `mailto:${site.email}`, note: 'The fastest way to reach me.' },
  { label: 'LinkedIn', text: 'linkedin.com/in/mvilela', href: site.linkedin, note: 'Full work history.' },
  { label: 'GitHub', text: 'github.com/MaickellVilela', href: site.github, note: 'Public code, including this site.' },
]
</script>

<template>
  <div>
    <PageHead
      theme="theme-forest"
      label="Contact"
      title="Tell me about the problem."
      deck="I am most useful when a product has many moving parts and someone has to make them agree. If that sounds like your situation, write to me."
    />

    <section class="wrap" aria-label="Contact details">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-12 border-t border-ink pt-8 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <a class="h2 break-words" :href="`mailto:${site.email}`">{{ site.email }}</a>
          <dl class="mt-10 border-t border-rule">
            <div
              v-for="channel in channels"
              :key="channel.label"
              class="grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <dt class="label pt-1">{{ channel.label }}</dt>
              <dd><a :href="channel.href" rel="noopener">{{ channel.text }}</a></dd>
              <dd class="text-small text-muted md:pt-1">{{ channel.note }}</dd>
            </div>
            <div class="grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,1fr)]">
              <dt class="label pt-1">Based in</dt>
              <dd>{{ site.location }}</dd>
              <dd class="text-small text-muted md:pt-1">Working remotely with teams in Brazil and the United States.</dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-4 lg:col-start-9">
          <h2 class="label">Open to</h2>
          <ul class="mt-4 grid gap-3">
            <li v-for="item in openTo" :key="item" class="grid grid-cols-[1.25rem_minmax(0,1fr)]">
              <span class="text-muted" aria-hidden="true">—</span><span>{{ item }}</span>
            </li>
          </ul>
          <p class="mt-8"><NuxtLink class="arrow-link" to="/resume">Resume</NuxtLink></p>
        </div>
      </div>
    </section>
  </div>
</template>
