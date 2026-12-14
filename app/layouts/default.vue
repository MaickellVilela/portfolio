<template>
  <div class="flex min-h-screen flex-col">
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <SiteFooter />
    <ScrollRuler />
  </div>
</template>
