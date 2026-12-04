<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <div class="overflow-x-auto rounded-sm outline-1 -outline-offset-1 outline-primary/40">
    <table :class="cn('min-w-full divide-y-2 divide-primary/40 text-sm', props.class)">
      <slot />
    </table>
  </div>
</template>
