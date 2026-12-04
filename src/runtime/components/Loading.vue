<script setup lang="ts">
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconSpinner } from '../icons'

defineProps<{ label?: string }>()

const { t } = useFobosLocale()
</script>

<template>
  <div
    class="flex size-full flex-col items-center justify-center gap-3 text-muted"
    role="status"
    :aria-label="label ?? t('loading')"
  >
    <IconSpinner class="size-8 text-primary" />
    <span
      v-if="label"
      class="text-sm"
    >{{ label }}</span>
  </div>
</template>
