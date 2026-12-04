<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { buttonVariants, type ButtonVariants } from '../variants'
import { useFobosLocale } from '../composables/useFobosLocale'
import Icon from './Icon.vue'

interface ButtonProps extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  /** Mostra o estado de envio e desabilita o botão. */
  sending?: boolean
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
    :type="as === 'button' ? type : undefined"
    :disabled="as === 'button' ? isDisabled : undefined"
    :aria-disabled="isDisabled || undefined"
    :aria-busy="sending || undefined"
    :data-disabled="isDisabled ? '' : undefined"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <span
      v-if="sending"
      class="flex items-center gap-2"
    >
      <Icon
        icon="eos-icons:loading"
        class="animate-spin"
      />
      {{ t('sending') }}
    </span>
    <slot v-else />
  </Primitive>
</template>
