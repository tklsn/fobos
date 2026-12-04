<script setup lang="ts">
import {
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperRoot,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from 'reka-ui'
import { computed } from 'vue'
import { IconCheck } from '../icons'
import type { StepItem } from '../types'
import Icon from './Icon.vue'

/**
 * Indicador de passos baseado no Stepper do Reka UI.
 * `v-model` é base 0; `steps.length` representa "concluído" (slot `complete`).
 */
const props = withDefaults(defineProps<{
  steps: StepItem[]
  linear?: boolean
  orientation?: 'horizontal' | 'vertical'
}>(), {
  linear: true,
  orientation: 'horizontal',
})

const model = defineModel<number>({ default: 0 })

const isComplete = computed(() => model.value >= props.steps.length)

// Reka usa passos base 1.
const rekaStep = computed({
  get: () => Math.min(model.value + 1, props.steps.length),
  set: (value: number) => {
    model.value = value - 1
  },
})

function status(index: number) {
  if (index < model.value) return 'completed'
  if (index === model.value) return 'current'
  return 'upcoming'
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <StepperRoot
      v-model="rekaStep"
      :linear="linear"
      :orientation="orientation"
      class="flex w-full"
      :class="orientation === 'vertical' ? 'flex-col gap-2' : 'items-start'"
    >
      <StepperItem
        v-for="(step, index) in steps"
        :key="index"
        :step="index + 1"
        :completed="index < model"
        :data-status="status(index)"
        class="group/step relative flex"
        :class="[
          orientation === 'vertical' ? 'items-start gap-3' : 'flex-col items-center',
          index < steps.length - 1 ? 'flex-1' : orientation === 'horizontal' ? 'flex-1' : '',
        ]"
      >
        <StepperSeparator
          v-if="index < steps.length - 1"
          class="absolute rounded-full bg-border-strong transition-colors duration-300 group-data-[status=completed]/step:bg-primary"
          :class="orientation === 'vertical'
            ? 'top-11 bottom-[-0.25rem] left-[1.1875rem] w-0.5'
            : 'top-5 right-[calc(-50%+1.75rem)] left-[calc(50%+1.75rem)] h-0.5 -translate-y-1/2'"
        />
        <StepperTrigger
          class="group/trigger flex shrink-0 rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-default"
        >
          <StepperIndicator
            class="relative z-10 flex size-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300
              group-data-[status=completed]/step:border-primary group-data-[status=completed]/step:bg-primary group-data-[status=completed]/step:text-primary-foreground
              group-data-[status=current]/step:border-primary group-data-[status=current]/step:bg-surface group-data-[status=current]/step:text-primary group-data-[status=current]/step:ring-4 group-data-[status=current]/step:ring-primary/15
              group-data-[status=upcoming]/step:border-border-strong group-data-[status=upcoming]/step:bg-surface group-data-[status=upcoming]/step:text-muted"
          >
            <IconCheck
              v-if="index < model && !step.iconRef"
              class="size-5"
            />
            <Icon
              v-else-if="step.iconRef"
              :icon="step.iconRef"
              class="text-lg"
            />
            <span
              v-else
              class="tabular-nums"
            >{{ index + 1 }}</span>
          </StepperIndicator>
        </StepperTrigger>
        <div
          class="flex flex-col gap-0.5"
          :class="orientation === 'vertical' ? 'pt-2 pb-6' : 'mt-3 items-center px-2 text-center'"
        >
          <StepperTitle
            class="text-sm font-medium transition-colors group-data-[status=upcoming]/step:text-muted"
          >
            {{ step.title }}
          </StepperTitle>
          <StepperDescription
            v-if="step.description"
            class="text-xs text-muted"
          >
            {{ step.description }}
          </StepperDescription>
        </div>
      </StepperItem>
    </StepperRoot>

    <slot
      v-if="!isComplete"
      :step="model"
    />
    <slot
      v-else
      name="complete"
    />
  </div>
</template>
