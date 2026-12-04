import { computed, defineComponent, h, ref } from 'vue'
import Steps from '../components/Steps.vue'
import type { StepItem } from '../types'

/**
 * Estado + componente de passos (wizard).
 * `actualStep` é base 0; quando igual a `steps.length`, o fluxo está completo
 * e o slot `complete` é exibido.
 */
export function useSteps(steps: StepItem[], options: { linear?: boolean, initialStep?: number } = {}) {
  const step = ref(options.initialStep ?? 0)

  const hasNextStep = computed(() => step.value < steps.length)
  const hasPrevStep = computed(() => step.value > 0)
  const isComplete = computed(() => step.value >= steps.length)

  function nextStep() {
    if (hasNextStep.value) step.value++
  }
  function prevStep() {
    if (hasPrevStep.value) step.value--
  }
  function goToStep(index: number) {
    step.value = Math.max(0, Math.min(index, steps.length))
  }
  function reset() {
    step.value = 0
  }

  const StepsComponent = defineComponent({
    name: 'FobosUseSteps',
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      return () =>
        h(
          Steps,
          {
            ...attrs,
            'steps': steps,
            'linear': options.linear ?? true,
            'modelValue': step.value,
            'onUpdate:modelValue': (value: number) => {
              step.value = value
            },
          },
          { default: slots.default, complete: slots.complete },
        )
    },
  })

  return {
    StepsComponent,
    actualStep: computed(() => step.value),
    isComplete,
    nextStep,
    prevStep,
    goToStep,
    reset,
    hasNextStep,
    hasPrevStep,
  }
}
