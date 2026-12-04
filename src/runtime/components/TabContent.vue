<script setup lang="ts">
import { TabsContent } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  value: string
  forceMount?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <TabsContent
    :value="value"
    :force-mount="forceMount"
    :class="cn('outline-hidden', props.class)"
  >
    <slot />
  </TabsContent>
</template>
