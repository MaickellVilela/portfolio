<template>
  <div class="flex min-h-screen flex-col">
    <a class="skip-link" href="#main">Skip to content</a>
    <!-- Safari on iPhone lets the page show through the status bar unless a fixed
         element sits on the top edge; this strip carries the header's colour up there. -->
    <div class="theme-pine fixed inset-x-0 top-0 z-40 h-4 print:hidden" aria-hidden="true" />
    <SiteHeader />
    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <SiteFooter />
    <ScrollRuler />
  </div>
</template>
