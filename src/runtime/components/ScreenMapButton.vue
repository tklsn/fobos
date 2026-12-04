<script setup lang="ts">
import {
  HoverCardContent,
  HoverCardPortal,
  HoverCardRoot,
  HoverCardTrigger,
} from 'reka-ui'
import Button from './Button.vue'

const props = withDefaults(defineProps<{
  name: string
  indx: number
  id: string | number
  openDelay?: number
}>(), {
  openDelay: 1500,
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
      <Button
        class="h-auto flex-col overflow-hidden rounded-lg bg-primary px-4 py-10"
        @click="toScreenMapPage"
      >
        <p class="font-serif text-3xl lg:text-6xl">
          {{ indx + 1 }}
        </p>
        <p class="text-lg lg:text-xl">
          {{ name }}
        </p>
      </Button>
    </HoverCardTrigger>
    <HoverCardPortal v-if="$slots.preview">
      <HoverCardContent
        side="top"
        align="end"
        :side-offset="-20"
        class="z-30 hidden data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in md:block"
      >
        <slot name="preview" />
      </HoverCardContent>
    </HoverCardPortal>
  </HoverCardRoot>
</template>
