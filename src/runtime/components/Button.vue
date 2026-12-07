<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconSpinner } from '../icons'
import { buttonVariants, type ButtonVariants } from '../variants'

interface ButtonProps extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  /** Mostra o estado de envio e desabilita o botão. */
  sending?: boolean
  /** Texto exibido durante o envio (padrão: "Enviando"). */
  sendingText?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonProps>(), {
  as: 'button',
  type: 'button',
})

const { t } = useFobosLocale()

const isDisabled = computed(() => props.disabled || props.sending)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? type : undefined"
    :disabled="as === 'button' && !asChild ? isDisabled : undefined"
    :aria-disabled="isDisabled || undefined"
    :aria-busy="sending || undefined"
    :data-disabled="isDisabled ? '' : undefined"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <template v-if="sending">
      <IconSpinner class="size-4" />
      {{ sendingText ?? t('sending') }}
    </template>
    <slot v-else />
  </Primitive>
</template>
