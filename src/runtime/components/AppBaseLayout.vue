<template>
  <div class="flex h-svh w-full flex-col gap-0 md:flex-row">
    <div class="sticky top-0 block md:hidden">
      <slot name="mobile-sidebar" />
    </div>
    <div class="hidden md:block">
      <slot name="sidebar" />
    </div>
    <main class="flex-1 md:p-2">
      <div
        class="size-full flex-1 overflow-auto border border-neutral-400/30 bg-neutral-100 md:rounded-md dark:border-neutral-900/60 dark:bg-neutral-600"
      >
        <slot />
      </div>
    </main>
  </div>
</template>
