<script setup lang="ts">
const tab = ref('a')
const { Component: TestModal } = useModal(true)
</script>

<template>
  <div>basic</div>
  <Button>fobos-button</Button>
  <FileUpload />
  <Tabs v-model="tab">
    <Tab value="a">
      Aba A
    </Tab>
    <Tab value="b">
      Aba B
    </Tab>
  </Tabs>
  <SegmentedControl model-value="x">
    <SegmentControlItem value="x">
      X
    </SegmentControlItem>
  </SegmentedControl>
  <Avatar name="Koala Solution" />
  <Loading />
  <TestModal title="Modal SSR">
    corpo-do-modal
  </TestModal>
</template>
