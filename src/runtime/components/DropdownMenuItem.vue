<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()

const emit = defineEmits<{
  select: [event: Event]
}>()
</script>

<template>
  <DropdownMenuItem
    :disabled="disabled"
    :class="cn(
      'relative flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-surface-muted dark:data-[highlighted]:bg-white/5 [&_svg]:size-4 [&_svg]:shrink-0',
      props.class,
    )"
    @select="emit('select', $event)"
  >
    <slot />
  </DropdownMenuItem>
</template>
