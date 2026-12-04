<template>
  <nav class="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur-md">
    <div class="flex h-14 items-center justify-between gap-4 px-4 md:container md:mx-auto">
      <div class="flex min-w-0 flex-1 items-center gap-6">
        <NuxtLink
          v-if="$slots.logo"
          to="/"
          class="shrink-0 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <slot name="logo" />
        </NuxtLink>
        <slot />
      </div>
      <div class="flex items-center gap-2">
        <slot name="right" />
      </div>
    </div>
  </nav>
</template>
