<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { IconAlert, IconCheck, IconClock, IconClose, IconSpinner } from '../icons'

/** Estado com ícone e texto (a cor nunca é o único indicador). */
const props = defineProps<{
  status: 'success' | 'progress' | 'pending' | 'failure' | 'warning'
  label: string
  class?: HTMLAttributes['class']
}>()

const styles = {
  success: { cls: 'bg-success-soft text-success-soft-foreground', icon: IconCheck },
  progress: { cls: 'bg-primary-soft text-primary-soft-foreground', icon: IconSpinner },
  pending: { cls: 'bg-surface-muted text-muted', icon: IconClock },
  failure: { cls: 'bg-danger-soft text-danger-soft-foreground', icon: IconClose },
  warning: { cls: 'bg-warning-soft text-warning-soft-foreground', icon: IconAlert },
} as const

const current = computed(() => styles[props.status])
</script>

<template>
  <span
    :class="cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
      current.cls,
      props.class,
    )"
  >
    <component
      :is="current.icon"
      class="size-3.5 shrink-0"
    />
    {{ label }}
  </span>
</template>
