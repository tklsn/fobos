<template>
  <nav class="sticky top-0 z-10 h-svh py-2 pl-2 md:flex print:hidden">
    <div
      class="flex h-full w-72 flex-col justify-between rounded-md border border-neutral-400/30 bg-neutral-100 p-6 backdrop-blur-3xl transition-all dark:border-neutral-900/20 dark:bg-neutral-800"
    >
      <div class="flex flex-col gap-5">
        <div class="flex items-start justify-between gap-2">
          <slot name="top" />
        </div>
        <slot />
      </div>
      <div class="flex h-9 w-full overflow-hidden rounded-md">
        <slot name="bottom" />
      </div>
    </div>
  </nav>
</template>
