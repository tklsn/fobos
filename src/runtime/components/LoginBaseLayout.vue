<template>
  <div class="flex min-h-svh flex-col bg-background">
    <header class="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-surface/80 px-6 backdrop-blur-md md:px-8">
      <slot name="header" />
    </header>
    <main class="flex flex-1 flex-col">
      <slot />
    </main>
    <footer
      v-if="$slots.footer"
      class="border-t border-border px-6 py-4 text-sm text-muted md:px-8"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>
