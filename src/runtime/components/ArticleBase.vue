<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import CardBase from './CardBase.vue'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <CardBase :class="cn('items-center justify-between rounded-lg p-5', props.class)">
    <slot />
  </CardBase>
</template>
