<script setup lang="ts">
import { useColorMode, useCycleList } from '@vueuse/core'
import { computed, watch } from 'vue'
import { useFobosLocale } from '../composables/useFobosLocale'
import Button from './Button.vue'
import Icon from './Icon.vue'
import Tooltip from './Tooltip.vue'

const mode = useColorMode({
  emitAuto: true,
  modes: {
    contrast: 'dark contrast',
    cafe: 'cafe',
  },
})

const { state, next } = useCycleList(['dark', 'light', 'auto'] as const, {
  initialValue: mode.value as 'dark' | 'light' | 'auto',
})

watch(state, value => (mode.value = value), { immediate: false })

const icon = computed(() => {
  if (state.value === 'light') return 'material-symbols:dark-mode-outline-rounded'
  if (state.value === 'auto') return 'fluent-mdl2:system'
  return 'material-symbols:light-mode-outline'
})

const { t } = useFobosLocale()
</script>

<template>
  <Tooltip :message="t('theme')">
    <Button
      size="sm"
      variant="opaque"
      :aria-label="t('theme')"
      @click="next()"
    >
      <ClientOnly>
        <Icon :icon="icon" />
        <template #fallback>
          <Icon icon="fluent-mdl2:system" />
        </template>
      </ClientOnly>
    </Button>
  </Tooltip>
</template>
