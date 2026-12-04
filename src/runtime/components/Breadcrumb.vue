<script setup lang="ts">
import { useRoute } from '#imports'
import { useFobosLocale } from '../composables/useFobosLocale'
import type { BreadcrumbItem } from '../types'
import Icon from './Icon.vue'

defineProps<{ items: BreadcrumbItem[] }>()

const route = useRoute()
const { t } = useFobosLocale()
</script>

<template>
  <nav :aria-label="t('breadcrumb')">
    <ol class="flex items-center gap-1 text-sm font-semibold">
      <li
        v-for="(item, index) in items"
        :key="index"
      >
        <NuxtLink
          :to="item.to"
          class="group flex items-center gap-1"
          :aria-current="item.to === route.path ? 'page' : undefined"
        >
          <Icon icon="mdi:chevron-right" />
          <span
            class="uppercase transition-all group-hover:text-primary"
            :class="item.to === route.path
              ? 'text-foreground underline dark:text-background'
              : 'text-foreground/50 dark:text-background/50'"
          >
            {{ item.title }}
          </span>
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
