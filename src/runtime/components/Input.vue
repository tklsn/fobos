<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { inputVariants, type InputVariants } from '../variants'

const props = defineProps<{
  defaultValue?: string | number
  class?: HTMLAttributes['class']
  variant?: InputVariants['variant']
  size?: InputVariants['size']
}>()

const model = defineModel<string | number>()
if (model.value === undefined && props.defaultValue !== undefined) {
  model.value = props.defaultValue
}
</script>

<template>
  <input
    v-model="model"
    :class="cn(inputVariants({ variant, size }), 'file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium', props.class)"
  />
</template>
