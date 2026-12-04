<script setup lang="ts">
import { Icon as IconifyIcon, type IconifyIcon as IconData } from '@iconify/vue'

withDefaults(defineProps<{
  icon: string | IconData
  width?: string | number
  height?: string | number
  inline?: boolean
}>(), {
  width: '1em',
  height: '1em',
})
</script>

<template>
  <IconifyIcon
    :icon="icon"
    :width="width"
    :height="height"
    :inline="inline"
    aria-hidden="true"
  />
</template>
