<script setup lang="ts">
import { navigation, site } from '~/data/site'
</script>

<template>
  <footer class="theme-dark mt-section pt-[clamp(3rem,2rem+4vw,6rem)] pb-8">
    <div class="wrap grid grid-cols-1 gap-x-gutter gap-y-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p class="label">Contact</p>
        <p class="h3 mt-4 max-w-[24ch] font-normal">
          Open to conversations about product leadership, design leadership and AI product roles.
        </p>
        <a class="mt-6 inline-block py-1 text-lead" :href="`mailto:${site.email}`">{{ site.email }}</a>
      </div>

      <nav class="grid grid-cols-2 content-start gap-4 lg:col-span-5 print:hidden" aria-label="Footer">
        <ul>
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink class="inline-block py-1.5 text-small whitespace-nowrap text-ink-2 no-underline hover:underline" :to="item.to">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <ul>
          <li>
            <a class="inline-block py-1.5 text-small text-ink-2 no-underline hover:underline" :href="site.linkedin" rel="noopener">LinkedIn</a>
          </li>
          <li>
            <a class="inline-block py-1.5 text-small text-ink-2 no-underline hover:underline" :href="site.github" rel="noopener">GitHub</a>
          </li>
        </ul>
      </nav>

      <p class="small border-t border-rule pt-5 lg:col-span-12">
        © {{ new Date().getFullYear() }} {{ site.name }}. {{ site.location }}.
      </p>
    </div>
  </footer>
</template>
