<template>
  <div class="flex min-h-svh w-full flex-col bg-background md:h-svh md:flex-row">
    <div class="sticky top-0 z-30 block md:hidden">
      <slot name="mobile-sidebar" />
    </div>
    <div class="hidden md:block">
      <slot name="sidebar" />
    </div>
    <main class="min-w-0 flex-1 md:p-2">
      <div class="size-full overflow-auto bg-surface md:rounded-xl md:border md:border-border md:shadow-xs">
        <slot />
      </div>
    </main>
  </div>
</template>
