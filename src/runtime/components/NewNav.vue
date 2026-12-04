<script setup lang="ts">
import CardBase from './CardBase.vue'
</script>

<template>
  <CardBase
    as="nav"
    class="rounded-none border-x-0 border-t-0 p-3"
  >
    <div class="flex flex-1 items-center justify-between gap-5 md:container md:mx-auto">
      <div class="flex flex-1 items-center gap-5">
        <NuxtLink
          v-if="$slots.logo"
          to="/"
        >
          <slot name="logo" />
        </NuxtLink>
        <slot />
      </div>
      <div class="flex items-center gap-2">
        <slot name="right" />
      </div>
    </div>
  </CardBase>
</template>
