<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { inputVariants, type InputVariants } from '../variants'

const props = defineProps<{
  class?: HTMLAttributes['class']
  variant?: InputVariants['variant']
}>()

const model = defineModel<string>()
</script>

<template>
  <textarea
    v-model="model"
    :class="cn(inputVariants({ variant }), 'field-sizing-content h-auto min-h-20 py-2 leading-relaxed', props.class)"
  />
</template>
