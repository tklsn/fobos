<script setup lang="ts">
import { AccordionRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Lista de seções recolhíveis sobre o Accordion do Reka UI. Use `<AccordionItem>` como filhos. */
const props = withDefaults(defineProps<{
  type?: 'single' | 'multiple'
  /** Em `single`, permite fechar a seção aberta. */
  collapsible?: boolean
  disabled?: boolean
  class?: HTMLAttributes['class']
}>(), {
  type: 'single',
  collapsible: true,
})

const model = defineModel<string | string[]>()
</script>

<template>
  <AccordionRoot
    v-model="model"
    :type="type as 'single'"
    :collapsible="type === 'single' ? collapsible : undefined"
    :disabled="disabled"
    :class="cn('flex w-full flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface', props.class)"
  >
    <slot />
  </AccordionRoot>
</template>
