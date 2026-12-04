<template>
  <div class="flex h-screen flex-col justify-between">
    <header class="sticky top-0 flex h-20 items-center justify-between bg-neutral-100 px-8 dark:bg-neutral-800">
      <slot name="header" />
    </header>
    <slot />
    <slot name="footer" />
  </div>
</template>
