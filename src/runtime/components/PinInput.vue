<script setup lang="ts">
import { PinInputInput, PinInputRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { inputVariants } from '../variants'

const props = withDefaults(defineProps<{
  length?: number
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  mask?: boolean
  otp?: boolean
  placeholder?: string
  /** Campo para envio em formulários nativos. */
  name?: string
  inputClass?: HTMLAttributes['class']
}>(), {
  length: 6,
  size: 'md',
  placeholder: '',
})

const emit = defineEmits<{ complete: [value: string[]] }>()

const model = defineModel<string[]>({ default: () => [] })

const sizes = {
  sm: 'h-9 w-8 text-base',
  md: 'h-12 w-10 text-xl',
  lg: 'h-16 w-13 text-3xl',
}
</script>

<template>
  <PinInputRoot
    v-model="model"
    class="flex items-center gap-2"
    :disabled="disabled"
    :mask="mask"
    :otp="otp"
    :name="name"
    :placeholder="placeholder"
    @complete="emit('complete', $event)"
  >
    <PinInputInput
      v-for="(_, index) in length"
      :key="index"
      :index="index"
      :class="cn(
        inputVariants(),
        'px-0 text-center font-semibold uppercase tabular-nums caret-primary',
        sizes[props.size],
        inputClass,
      )"
    />
  </PinInputRoot>
</template>
