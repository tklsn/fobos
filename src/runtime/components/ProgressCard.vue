<script setup lang="ts">
import { ProgressIndicator, ProgressRoot } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Cartão de progresso. Sem `value`, a barra fica indeterminada. */
const props = withDefaults(defineProps<{
  title: string
  value?: number | null
  max?: number
  caption?: string
  class?: HTMLAttributes['class']
}>(), {
  value: null,
  max: 100,
})

const percent = computed(() =>
  props.value == null ? null : Math.round((props.value / props.max) * 100),
)
</script>

<template>
  <section
    :class="cn('flex flex-col gap-4 rounded-xl border border-border bg-surface p-5', props.class)"
  >
    <header class="flex items-center justify-between gap-4">
      <h3 class="text-sm font-semibold text-foreground">
        {{ title }}
      </h3>
      <span
        v-if="percent !== null"
        class="text-sm font-medium text-muted tabular-nums"
      >{{ percent }}%</span>
    </header>
    <ProgressRoot
      :model-value="value"
      :max="max"
      :aria-label="title"
      class="relative h-2 w-full overflow-hidden rounded-full bg-surface-muted"
    >
      <ProgressIndicator
        class="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
        :style="{ width: `${percent ?? 30}%` }"
        :class="{ 'animate-pulse': percent === null }"
      />
    </ProgressRoot>
    <p
      v-if="caption"
      class="text-xs text-muted"
    >
      {{ caption }}
    </p>
    <div
      v-if="$slots.meta"
      class="text-sm text-muted"
    >
      <slot name="meta" />
    </div>
  </section>
</template>
