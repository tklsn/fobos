<script setup lang="ts">
import { useRoute } from '#imports'
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconChevronRight } from '../icons'
import type { BreadcrumbItem } from '../types'

const props = defineProps<{ items: BreadcrumbItem[] }>()

const route = useRoute()
const { t } = useFobosLocale()

function isCurrent(item: BreadcrumbItem, index: number) {
  return item.to === route.path || index === props.items.length - 1
}
</script>

<template>
  <nav :aria-label="t('breadcrumb')">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="inline-flex items-center gap-1.5"
      >
        <IconChevronRight
          v-if="index > 0"
          class="size-3.5 text-muted/60"
        />
        <span
          v-if="isCurrent(item, index)"
          class="font-medium text-foreground"
          aria-current="page"
        >
          {{ item.title }}
        </span>
        <NuxtLink
          v-else
          :to="item.to"
          class="rounded-sm text-muted transition-colors outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {{ item.title }}
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
