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
</script>

<template>
  <div class="flex flex-col gap-4">
    <StepperRoot
      v-model="rekaStep"
      :linear="linear"
      :orientation="orientation"
      class="flex justify-between"
      :class="{ 'flex-col': orientation === 'vertical' }"
    >
      <StepperItem
        v-for="(step, index) in steps"
        :key="index"
        v-slot="{ state }"
        :step="index + 1"
        :completed="index < model"
        class="group flex items-start"
        :class="{ 'flex-1': index < steps.length - 1 }"
      >
        <StepperTrigger class="flex flex-col items-center gap-1 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500">
          <StepperIndicator
            class="flex size-14 items-center justify-center rounded-full p-2 text-white transition-all"
            :class="state === 'inactive' && !isComplete
              ? 'bg-neutral-400 opacity-50 dark:bg-neutral-200'
              : 'bg-primary'"
          >
            <Icon
              v-if="step.iconRef"
              :icon="step.iconRef"
              class="text-4xl"
            />
            <span
              v-else
              class="text-xl font-bold"
            >{{ index + 1 }}</span>
          </StepperIndicator>
          <StepperTitle class="text-sm font-medium">
            {{ step.title }}
          </StepperTitle>
          <StepperDescription
            v-if="step.description"
            class="text-xs text-neutral-500"
          >
            {{ step.description }}
          </StepperDescription>
        </StepperTrigger>
        <StepperSeparator
          v-if="index < steps.length - 1"
          class="mx-2 mt-6 h-2 flex-1 rounded-full transition-colors"
          :class="index < model ? 'bg-primary' : 'bg-neutral-400 opacity-50 dark:bg-neutral-200'"
        />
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
