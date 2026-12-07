<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { IconAlert, IconCheck, IconClose, IconInfo } from '../icons'

/** Faixa de aviso. `danger` usa `role="alert"`; os demais, `role="status"`. */
const props = withDefaults(defineProps<{
  variant?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  class?: HTMLAttributes['class']
}>(), {
  variant: 'info',
})

const variants = {
  info: { root: 'border-primary/30 bg-primary-soft text-primary-soft-foreground', icon: IconInfo },
  success: { root: 'border-success-soft bg-success-soft text-success-soft-foreground', icon: IconCheck },
  warning: { root: 'border-warning-soft bg-warning-soft text-warning-soft-foreground', icon: IconAlert },
  danger: { root: 'border-danger-soft bg-danger-soft text-danger-soft-foreground', icon: IconClose },
} as const

const current = computed(() => variants[props.variant])
const role = computed(() => (props.variant === 'danger' ? 'alert' : 'status'))
</script>

<template>
  <div
    :role="role"
    :class="cn(
      'flex items-start gap-3 rounded-lg border p-4 text-sm',
      current.root,
      props.class,
    )"
  >
    <component
      :is="current.icon"
      class="mt-0.5 size-4 shrink-0"
    />
    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <p
        v-if="title"
        class="font-medium"
      >
        {{ title }}
      </p>
      <div
        v-if="$slots.default"
        class="leading-relaxed"
      >
        <slot />
      </div>
    </div>
    <div
      v-if="$slots.action"
      class="shrink-0"
    >
      <slot name="action" />
    </div>
  </div>
</template>
