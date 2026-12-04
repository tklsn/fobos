<script setup lang="ts">
const tab = ref('components')
const segment = ref('week')
const name = ref('')
const pin = ref<string[]>([])
const fruit = ref<string>()
const files = ref<File[]>([])
const modalOpen = ref(false)

const { Component: CodeModal, openModal } = useModal()
const { Component: MobileNav, openModal: openNav, closeModal: closeNav } = useSideBarModal()
const { StepsComponent, nextStep, prevStep, hasPrevStep, hasNextStep, reset } = useSteps([
  { title: 'Conta', iconRef: 'mdi:account' },
  { title: 'Endereço', iconRef: 'mdi:map-marker' },
  { title: 'Pagamento', iconRef: 'mdi:credit-card' },
])
const footer = useFooterDate()

const fruits = [
  { label: 'Maçã', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Uva', value: 'grape', disabled: true },
]
</script>

<template>
  <AppBaseLayout>
    <template #sidebar>
      <SideBarBase>
        <template #top>
          <span class="font-logo text-3xl">fobos</span>
          <ButtonTheme />
        </template>
        <SideBarTabs
          orientation="vertical"
          :data="[
            { name: 'Início', icon: 'mdi:home' },
            { name: 'Projetos', icon: 'mdi:folder' },
            { name: 'Ajustes', icon: 'mdi:cog' },
          ]"
        />
        <template #bottom>
          <Button
            class="w-full"
            variant="outlined"
          >
            Sair
          </Button>
        </template>
      </SideBarBase>
    </template>

    <template #mobile-sidebar>
      <NewNav>
        <span class="font-logo text-2xl">fobos</span>
        <template #right>
          <Button
            size="icon"
            variant="opaque"
            aria-label="Menu"
            @click="openNav"
          >
            <Icon icon="mdi:menu" />
          </Button>
        </template>
      </NewNav>
      <MobileNav>
        <SideBarBase>
          <template #top>
            <span class="font-logo text-3xl">fobos</span>
            <Button
              size="icon"
              variant="opaque"
              @click="closeNav"
            >
              <Icon icon="mdi:close" />
            </Button>
          </template>
        </SideBarBase>
      </MobileNav>
    </template>

    <div class="container mx-auto flex flex-col gap-8 p-6">
      <Breadcrumb :items="[{ title: 'Início', to: '/' }, { title: 'Componentes', to: '/' }]" />

      <Tabs v-model="tab">
        <Tab value="components">
          Componentes
        </Tab>
        <Tab value="overlays">
          Overlays
        </Tab>
        <Tab value="layout">
          Layout
        </Tab>
        <template #content>
          <TabContent value="components">
            <CardBase class="flex-col gap-6 rounded-t-none border-t-0 p-8">
              <div class="flex flex-wrap items-center gap-2">
                <Button>Default</Button>
                <Button variant="solid">
                  Solid
                </Button>
                <Button variant="opaque">
                  Opaque
                </Button>
                <Button variant="outlined">
                  Outlined
                </Button>
                <Button variant="danger">
                  Danger
                </Button>
                <Button sending>
                  Enviar
                </Button>
                <Button
                  as="a"
                  href="https://reka-ui.com"
                  variant="ghost"
                >
                  Link (as="a")
                </Button>
              </div>

              <FormGroup>
                <Label for="name">Nome</Label>
                <Input
                  id="name"
                  v-model="name"
                  placeholder="Seu nome"
                />
              </FormGroup>

              <FormGroup>
                <Label>Fruta</Label>
                <SelectMenu
                  v-model="fruit"
                  :options="fruits"
                />
              </FormGroup>

              <FormGroup>
                <Label>Código ({{ pin.join('') }})</Label>
                <PinInput
                  v-model="pin"
                  :length="4"
                />
              </FormGroup>

              <SegmentedControl v-model="segment">
                <SegmentControlItem value="day">
                  Dia
                </SegmentControlItem>
                <SegmentControlItem value="week">
                  Semana
                </SegmentControlItem>
                <SegmentControlItem value="month">
                  Mês
                </SegmentControlItem>
              </SegmentedControl>

              <div class="flex items-center gap-3">
                <Avatar name="Koala Solution" />
                <Avatar
                  name="Fobos Moon"
                  size="lg"
                  src="https://avatars.githubusercontent.com/u/1?v=4"
                />
              </div>

              <FileUpload
                v-model="files"
                :max-files="3"
              />
            </CardBase>
          </TabContent>

          <TabContent value="overlays">
            <CardBase class="flex-wrap gap-4 rounded-t-none border-t-0 p-8">
              <Tooltip message="Olá do Reka UI">
                <Button variant="outlined">
                  Tooltip
                </Button>
              </Tooltip>

              <PopoverBase placement="bottom-start">
                <Button variant="outlined">
                  Popover
                </Button>
                <template #content>
                  <CardBase class="flex-col gap-2 p-4">
                    <strong>Popover</strong>
                    <span>Conteúdo livre.</span>
                  </CardBase>
                </template>
              </PopoverBase>

              <Modal
                v-model:open="modalOpen"
                title="Modal"
                description="Baseado no Dialog do Reka UI"
              >
                <template #trigger>
                  <Button>Abrir Modal</Button>
                </template>
                <p>Conteúdo do modal.</p>
                <template #footer>
                  <Button
                    variant="outlined"
                    @click="modalOpen = false"
                  >
                    Fechar
                  </Button>
                </template>
              </Modal>

              <Button @click="openModal">
                useModal()
              </Button>
              <CodeModal title="useModal">
                Modal criado por composable.
              </CodeModal>

              <ScreenMapButton
                id="1"
                name="Tela inicial"
                :indx="0"
              />
            </CardBase>
          </TabContent>

          <TabContent value="layout">
            <CardBase class="flex-col gap-6 rounded-t-none border-t-0 p-8">
              <StepsComponent>
                <template #default="{ step }">
                  <p>Passo {{ step + 1 }}</p>
                </template>
                <template #complete>
                  <p>Concluído! 🎉</p>
                </template>
              </StepsComponent>
              <div class="flex gap-2">
                <Button
                  variant="outlined"
                  :disabled="!hasPrevStep"
                  @click="prevStep"
                >
                  Voltar
                </Button>
                <Button
                  v-if="hasNextStep"
                  @click="nextStep"
                >
                  Próximo
                </Button>
                <Button
                  v-else
                  @click="reset"
                >
                  Recomeçar
                </Button>
              </div>

              <div class="h-48 rounded-md border border-neutral-400/30">
                <Splitter>
                  <template #a>
                    <div class="p-4">
                      Painel A
                    </div>
                  </template>
                  <template #b>
                    <div class="p-4">
                      Painel B
                    </div>
                  </template>
                </Splitter>
              </div>

              <Table>
                <thead>
                  <Tr>
                    <Th>Nome</Th>
                    <Th>Status</Th>
                  </Tr>
                </thead>
                <tbody>
                  <Tr>
                    <Td>Moon</Td>
                    <Td>zag-js</Td>
                  </Tr>
                  <Tr>
                    <Td>Fobos</Td>
                    <Td>Reka UI</Td>
                  </Tr>
                </tbody>
              </Table>
            </CardBase>
          </TabContent>
        </template>
      </Tabs>

      <footer class="text-center text-sm opacity-60">
        © {{ footer }} The Koala Solution
      </footer>
    </div>
  </AppBaseLayout>
</template>
