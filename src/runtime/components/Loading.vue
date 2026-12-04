<script setup lang="ts">
import { useFobosLocale } from '../composables/useFobosLocale'
import Icon from './Icon.vue'

const { t } = useFobosLocale()
</script>

<template>
  <div
    class="flex size-full items-center justify-center"
    role="status"
    :aria-label="t('loading')"
  >
    <Icon
      icon="ph:spinner-gap-bold"
      class="size-10 animate-spin"
    />
  </div>
</template>
