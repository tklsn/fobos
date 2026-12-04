<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { watch } from 'vue'
import type { TabItem } from '../types'
import Icon from './Icon.vue'
import SideBarButton from './SideBarButton.vue'

const props = withDefaults(defineProps<{
  data: TabItem[]
  orientation?: 'horizontal' | 'vertical'
}>(), {
  orientation: 'horizontal',
})

const emit = defineEmits<{ change: [value: string] }>()

const model = defineModel<string>()

if (!model.value) model.value = props.data[0]?.value ?? props.data[0]?.name

watch(model, value => emit('change', value ?? ''), { immediate: true })
</script>

<template>
  <TabsRoot
    v-model="model"
    :orientation="orientation"
  >
    <TabsList
      class="flex gap-2 pl-5"
      :class="{ 'flex-col': orientation === 'vertical' }"
    >
      <TabsTrigger
        v-for="item in data"
        :key="item.value ?? item.name"
        :value="item.value ?? item.name"
        :disabled="item.disabled"
        as-child
      >
        <SideBarButton :variant="model === (item.value ?? item.name) ? 'active' : 'inactive'">
          <Icon
            v-if="item.icon"
            :icon="item.icon"
          />
          {{ item.name }}
        </SideBarButton>
      </TabsTrigger>
    </TabsList>
    <slot :value="model" />
  </TabsRoot>
</template>
