<script setup lang="ts">
import { AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { IconChevronDown } from '../icons'

/** Seção do `<Accordion>`. O título vem da prop `title` ou do slot `trigger`. */
const props = defineProps<{
  value: string
  title?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <AccordionItem
    :value="value"
    :disabled="disabled"
    :class="cn('group', props.class)"
  >
    <AccordionHeader class="flex">
      <AccordionTrigger
        class="group flex flex-1 items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-foreground outline-hidden transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
      >
        <slot name="trigger">
          {{ title }}
        </slot>
        <IconChevronDown class="size-4 shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionContent class="overflow-hidden text-sm text-muted">
      <div class="px-4 pt-1 pb-4 leading-relaxed">
        <slot />
      </div>
    </AccordionContent>
  </AccordionItem>
</template>
