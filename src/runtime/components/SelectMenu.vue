<script setup lang="ts" generic="T extends string | number">
import {
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'
import type { SelectOption } from '../types'
import Icon from './Icon.vue'

/** Select acessível (Reka UI) a partir de uma lista de opções. */
const props = defineProps<{
  options: SelectOption<T>[]
  placeholder?: string
  disabled?: boolean
  name?: string
  required?: boolean
  class?: HTMLAttributes['class']
}>()

const model = defineModel<T>()

const { t } = useFobosLocale()
</script>

<template>
  <SelectRoot
    v-model="model"
    :disabled="disabled"
    :name="name"
    :required="required"
  >
    <SelectTrigger
      :class="cn(
        'inline-flex min-w-40 items-center justify-between gap-2 rounded-md border border-primary px-3 py-2 text-left outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500/40 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[placeholder]:text-neutral-400 dark:bg-neutral-800',
        props.class,
      )"
    >
      <SelectValue :placeholder="placeholder ?? t('selectPlaceholder')" />
      <SelectIcon as-child>
        <Icon icon="mdi:chevron-down" />
      </SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        :side-offset="4"
        class="z-50 max-h-(--reka-select-content-available-height) min-w-(--reka-select-trigger-width) overflow-hidden rounded-md border border-foreground/25 bg-neutral-100 shadow-lg data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in dark:border-background/25 dark:bg-neutral-800 dark:text-background"
      >
        <SelectViewport class="p-1">
          <SelectItem
            v-for="option in options"
            :key="String(option.value)"
            :value="option.value"
            :disabled="option.disabled"
            class="relative flex cursor-pointer items-center rounded-sm py-1.5 pr-2 pl-7 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-primary-500 data-[highlighted]:text-white"
          >
            <SelectItemIndicator class="absolute left-1.5 inline-flex items-center">
              <Icon icon="mdi:check" />
            </SelectItemIndicator>
            <SelectItemText>{{ option.label }}</SelectItemText>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
