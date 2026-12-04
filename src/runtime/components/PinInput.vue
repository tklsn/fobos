<script setup lang="ts">
import { PinInputInput, PinInputRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { inputVariants } from '../variants'

withDefaults(defineProps<{
  length?: number
  disabled?: boolean
  mask?: boolean
  otp?: boolean
  placeholder?: string
  /** Campo para envio em formulários nativos. */
  name?: string
  inputClass?: HTMLAttributes['class']
}>(), {
  length: 6,
  placeholder: '',
})

const emit = defineEmits<{ complete: [value: string[]] }>()

const model = defineModel<string[]>({ default: () => [] })
</script>

<template>
  <PinInputRoot
    v-model="model"
    class="flex gap-2"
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
      :class="cn(inputVariants(), 'h-24 w-16 text-center text-6xl uppercase', inputClass)"
    />
  </PinInputRoot>
</template>
