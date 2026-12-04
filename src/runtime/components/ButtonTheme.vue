<script setup lang="ts">
import { useColorMode, useCycleList } from '@vueuse/core'
import { computed, watch } from 'vue'
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconMonitor, IconMoon, IconSun } from '../icons'
import Button from './Button.vue'
import Tooltip from './Tooltip.vue'

const mode = useColorMode({
  emitAuto: true,
  modes: {
    contrast: 'dark contrast',
    cafe: 'cafe',
  },
})

const { state, next } = useCycleList(['light', 'dark', 'auto'] as const, {
  initialValue: mode.value as 'dark' | 'light' | 'auto',
})

watch(state, value => (mode.value = value))

const icon = computed(() => {
  if (state.value === 'light') return IconSun
  if (state.value === 'dark') return IconMoon
  return IconMonitor
})

const { t } = useFobosLocale()
</script>

<template>
  <Tooltip :message="t('theme')">
    <Button
      size="icon"
      variant="ghost"
      class="size-8"
      :aria-label="t('theme')"
      @click="next()"
    >
      <ClientOnly>
        <Transition
          mode="out-in"
          enter-from-class="opacity-0 rotate-45 scale-75"
          enter-active-class="transition duration-200"
          leave-to-class="opacity-0 -rotate-45 scale-75"
          leave-active-class="transition duration-150"
        >
          <component
            :is="icon"
            :key="state"
            class="size-4"
          />
        </Transition>
        <template #fallback>
          <IconMonitor class="size-4" />
        </template>
      </ClientOnly>
    </Button>
  </Tooltip>
</template>
