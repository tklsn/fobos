<script setup lang="ts">
import {
  HoverCardContent,
  HoverCardPortal,
  HoverCardRoot,
  HoverCardTrigger,
} from 'reka-ui'
import { cn } from '../composables/cn'
import { floatingPanel, focusRing } from '../variants'

const props = withDefaults(defineProps<{
  name: string
  indx: number
  id: string | number
  openDelay?: number
}>(), {
  openDelay: 700,
})

const emit = defineEmits<{ navigate: [id: string | number] }>()

function toScreenMapPage() {
  emit('navigate', props.id)
}
</script>

<template>
  <HoverCardRoot
    :open-delay="openDelay"
    :close-delay="100"
  >
    <HoverCardTrigger as-child>
      <button
        type="button"
        :class="cn(
          'group relative flex min-w-40 flex-col items-start gap-6 overflow-hidden rounded-xl bg-primary p-5 text-left text-primary-foreground shadow-sm shadow-primary-900/20',
          'transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary-900/25 active:translate-y-0',
          focusRing,
        )"
        @click="toScreenMapPage"
      >
        <span
          class="pointer-events-none absolute -top-8 -right-8 size-28 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-125"
          aria-hidden="true"
        />
        <span class="font-serif text-4xl leading-none font-semibold tabular-nums lg:text-5xl">
          {{ String(indx + 1).padStart(2, '0') }}
        </span>
        <span class="text-sm font-medium text-white/90 lg:text-base">
          {{ name }}
        </span>
      </button>
    </HoverCardTrigger>
    <HoverCardPortal v-if="$slots.preview">
      <HoverCardContent
        side="top"
        align="start"
        :side-offset="8"
        :class="cn(floatingPanel, 'hidden w-72 p-4 data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in md:block')"
      >
        <slot name="preview" />
      </HoverCardContent>
    </HoverCardPortal>
  </HoverCardRoot>
</template>
