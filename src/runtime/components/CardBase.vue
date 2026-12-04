<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { cardVariants, type CardVariants } from '../variants'

interface CardBaseProps extends PrimitiveProps {
  variant?: CardVariants['variant']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<CardBaseProps>(), {
  as: 'article',
})
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="cn(cardVariants({ variant }), props.class)"
  >
    <slot />
  </Primitive>
</template>
