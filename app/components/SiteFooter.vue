<script setup lang="ts">
import { navigation, site } from '~/data/site'
</script>

<template>
  <footer>
    <!-- The close: one surface, one action -->
    <div id="contact" data-ruler="Get in touch" class="theme-signal relative isolate overflow-hidden print:hidden">
      <TerrainContours
        class="pointer-events-none absolute top-[42%] right-[-12%] -z-10 h-[230%] -translate-y-1/2 text-ink/25 max-md:right-[-80%]"
        :seed="4"
        :rings="14"
      />
      <div class="wrap pt-section-tight pb-[clamp(2rem,1.5rem+2vw,3.5rem)]">
        <p class="label text-ink-2">Contact</p>
        <p class="mega mt-4" aria-hidden="true">Let’s talk.</p>
        <div class="mt-[clamp(1.5rem,1rem+2vw,3rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-6 border-t border-ink pt-6 md:grid-cols-12">
          <p class="text-lead text-ink md:col-span-6">
            Product leadership, design leadership and AI product work.
          </p>
          <a
            class="font-display text-[clamp(1.5rem,1rem+2.4vw,3rem)] leading-none font-semibold tracking-[-0.03em] text-ink md:col-span-6 md:text-right"
            :href="`mailto:${site.email}`"
          >{{ site.email }}</a>
        </div>
      </div>
    </div>

    <div class="theme-night pt-8 pb-8">
      <div class="wrap grid grid-cols-1 gap-x-gutter gap-y-6 md:grid-cols-12 md:items-center">
        <p class="hidden text-small text-ink-2 print:block md:col-span-12">{{ site.email }}</p>
        <nav class="md:col-span-8 print:hidden" aria-label="Footer">
          <ul class="flex flex-wrap gap-x-7 gap-y-1">
            <li v-for="item in navigation" :key="item.to">
              <NuxtLink class="inline-block py-2 font-mono text-micro tracking-label whitespace-nowrap text-ink-2 uppercase no-underline hover:underline" :to="item.to">
                {{ item.label }}
              </NuxtLink>
            </li>
            <li>
              <a class="inline-block py-2 font-mono text-micro tracking-label text-ink-2 uppercase no-underline hover:underline" :href="site.linkedin" rel="noopener">LinkedIn</a>
            </li>
            <li>
              <a class="inline-block py-2 font-mono text-micro tracking-label text-ink-2 uppercase no-underline hover:underline" :href="site.github" rel="noopener">GitHub</a>
            </li>
            <li>
              <LanguageSwitch up />
            </li>
          </ul>
        </nav>
        <p class="small md:col-span-4 md:text-right">
          © {{ new Date().getFullYear() }} {{ site.name }}. {{ site.location }}.
        </p>
      </div>
    </div>
  </footer>
</template>
