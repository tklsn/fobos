<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { inputVariants, type InputVariants } from '../variants'

const props = defineProps<{
  defaultValue?: string | number
  class?: HTMLAttributes['class']
  variant?: InputVariants['variant']
}>()

const model = defineModel<string | number>()
if (model.value === undefined && props.defaultValue !== undefined) {
  model.value = props.defaultValue
}
</script>

<template>
  <input
    v-model="model"
    :class="cn(inputVariants({ variant }), props.class)"
  />
</template>
