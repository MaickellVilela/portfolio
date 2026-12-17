<template>
  <div class="flex min-h-screen flex-col">
    <a class="skip-link" href="#main">Skip to content</a>
    <!-- Safari on iPhone lets the page show through the status bar unless the
         topmost fixed element on the top edge is opaque; this strip sits above
         everything and carries the header's colour up there. -->
    <div class="top-strip fixed inset-x-0 top-0 z-[70] h-1.5 print:hidden" aria-hidden="true" />
    <SiteHeader />
    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <SiteFooter />
    <ScrollRuler />
  </div>
</template>
