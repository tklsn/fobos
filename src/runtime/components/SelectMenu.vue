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
import { IconCheck, IconChevronDown } from '../icons'
import type { SelectOption } from '../types'
import { floatingPanel, inputVariants, type InputVariants } from '../variants'

/** Select acessível (Reka UI) a partir de uma lista de opções. */
const props = defineProps<{
  options: SelectOption<T>[]
  placeholder?: string
  disabled?: boolean
  name?: string
  required?: boolean
  size?: InputVariants['size']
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
        inputVariants({ size }),
        'inline-flex cursor-pointer items-center justify-between gap-2 text-left data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[placeholder]:text-muted data-[state=open]:border-primary data-[state=open]:ring-3 data-[state=open]:ring-ring/20',
        props.class,
      )"
    >
      <SelectValue
        class="truncate"
        :placeholder="placeholder ?? t('selectPlaceholder')"
      />
      <SelectIcon as-child>
        <IconChevronDown class="size-4 text-muted transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
      </SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        :side-offset="6"
        :collision-padding="8"
        :class="cn(
          floatingPanel,
          'max-h-(--reka-select-content-available-height) min-w-(--reka-select-trigger-width) origin-(--reka-select-content-transform-origin) overflow-hidden data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
        )"
      >
        <SelectViewport class="p-1">
          <SelectItem
            v-for="option in options"
            :key="String(option.value)"
            :value="option.value"
            :disabled="option.disabled"
            class="relative flex h-8 cursor-pointer items-center rounded-md pr-8 pl-2.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-surface-muted data-[state=checked]:font-medium data-[state=checked]:text-primary-soft-foreground dark:data-[highlighted]:bg-white/5"
          >
            <SelectItemText>{{ option.label }}</SelectItemText>
            <SelectItemIndicator class="absolute right-2.5 inline-flex items-center text-primary">
              <IconCheck class="size-4" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
