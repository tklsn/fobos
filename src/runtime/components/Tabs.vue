<script setup lang="ts">
import { TabsList, TabsRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/**
 * Abas. Use `<Tab value>` como gatilhos no slot padrão e `<TabContent value>`
 * no slot `content` para os painéis.
 */
const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
  activationMode?: 'automatic' | 'manual'
  class?: HTMLAttributes['class']
  listClass?: HTMLAttributes['class']
}>(), {
  orientation: 'horizontal',
  activationMode: 'automatic',
})

const model = defineModel<string>()
</script>

<template>
  <TabsRoot
    v-model="model"
    :orientation="orientation"
    :activation-mode="activationMode"
    :class="props.class"
  >
    <div class="border-b border-foreground/25 dark:border-background/25">
      <TabsList :class="cn('container mx-auto -mb-px flex gap-2', listClass)">
        <slot />
      </TabsList>
    </div>
    <slot name="content" />
  </TabsRoot>
</template>
