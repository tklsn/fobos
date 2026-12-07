<script setup lang="ts">
const section = ref('forms')
const nav = ref('Componentes')
const segment = ref('week')
const name = ref('')
const email = ref('')
const pin = ref<string[]>([])
const fruit = ref<string>()
const city = ref('sp')
const bio = ref('')
const files = ref<File[]>([])
const modalOpen = ref(false)
const sending = ref(false)
const accordionOpen = ref<string>('a')
const navActive = ref('home')

const { Component: ConfirmModal, openModal, closeModal } = useModal()
const { Component: MobileNav, openModal: openNav, closeModal: closeNav } = useSideBarModal()
const { StepsComponent, nextStep, prevStep, hasPrevStep, hasNextStep, reset } = useSteps([
  { title: 'Conta', description: 'Dados de acesso' },
  { title: 'Endereço', description: 'Onde entregar' },
  { title: 'Pagamento', description: 'Forma de pagamento' },
])
const footer = useFooterDate()

const fruits = [
  { label: 'Maçã', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Laranja', value: 'orange' },
  { label: 'Uva (esgotada)', value: 'grape', disabled: true },
]

const navItems = [
  { name: 'Visão geral', icon: 'lucide:layout-dashboard' },
  { name: 'Componentes', icon: 'lucide:component' },
  { name: 'Projetos', icon: 'lucide:folder' },
  { name: 'Equipe', icon: 'lucide:users' },
  { name: 'Ajustes', icon: 'lucide:settings' },
]

const rows = [
  { name: 'Moon', base: 'zag-js', nuxt: '3', status: 'Legado' },
  { name: 'Fobos', base: 'Reka UI', nuxt: '4 / 5', status: 'Ativo' },
  { name: 'Deimos', base: '—', nuxt: '—', status: 'Planejado' },
]

function fakeSend() {
  sending.value = true
  setTimeout(() => (sending.value = false), 1500)
}
</script>

<template>
  <AppBaseLayout>
    <template #sidebar>
      <SideBarBase>
        <template #top>
          <span class="font-logo text-2xl tracking-tight">fobos</span>
          <ButtonTheme />
        </template>
        <p class="px-3 pb-1 text-[11px] font-medium tracking-wider text-muted uppercase">
          Menu
        </p>
        <SideBarTabs
          v-model="nav"
          orientation="vertical"
          :data="navItems"
        />
        <template #bottom>
          <Avatar
            name="Koala Solution"
            size="sm"
          />
          <div class="flex min-w-0 flex-1 flex-col">
            <span class="truncate text-sm font-medium">Koala Solution</span>
            <span class="truncate text-xs text-muted">time@koala.dev</span>
          </div>
          <Tooltip message="Sair">
            <Button
              size="icon"
              variant="ghost"
              class="size-8"
              aria-label="Sair"
            >
              <Icon icon="lucide:log-out" />
            </Button>
          </Tooltip>
        </template>
      </SideBarBase>
    </template>

    <template #mobile-sidebar>
      <NewNav>
        <span class="font-logo text-xl">fobos</span>
        <template #right>
          <ButtonTheme />
          <Button
            size="icon"
            variant="ghost"
            aria-label="Menu"
            @click="openNav"
          >
            <Icon icon="lucide:menu" />
          </Button>
        </template>
      </NewNav>
      <MobileNav>
        <div class="flex flex-col gap-6 p-4">
          <div class="flex h-9 items-center justify-between px-1">
            <span class="font-logo text-2xl">fobos</span>
            <Button
              size="icon"
              variant="ghost"
              class="size-8"
              aria-label="Fechar"
              @click="closeNav"
            >
              <Icon icon="lucide:x" />
            </Button>
          </div>
          <SideBarTabs
            v-model="nav"
            orientation="vertical"
            :data="navItems"
          />
        </div>
      </MobileNav>
    </template>

    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-6 md:px-10 md:py-10">
      <header class="flex flex-col gap-4">
        <Breadcrumb :items="[{ title: 'Início', to: '/home' }, { title: 'Design System', to: '/ds' }, { title: 'Componentes', to: '/' }]" />
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-col gap-1.5">
            <h1 class="font-serif text-3xl font-semibold tracking-tight">
              Componentes
            </h1>
            <p class="max-w-xl text-sm text-muted">
              Os blocos de interface da The Koala Solution, construídos sobre o Reka UI para Nuxt 4 e 5.
            </p>
          </div>
          <div class="flex gap-2">
            <Button
              variant="outlined"
              as="a"
              href="https://reka-ui.com"
              target="_blank"
            >
              <Icon icon="lucide:book-open" />
              Reka UI
            </Button>
            <Button
              :sending="sending"
              @click="fakeSend"
            >
              <Icon icon="lucide:rocket" />
              Publicar
            </Button>
          </div>
        </div>
      </header>

      <Tabs v-model="section">
        <Tab value="forms">
          <Icon icon="lucide:text-cursor-input" />
          Formulários
        </Tab>
        <Tab value="overlays">
          <Icon icon="lucide:layers" />
          Overlays
        </Tab>
        <Tab value="navigation">
          <Icon icon="lucide:compass" />
          Navegação
        </Tab>
        <Tab value="data">
          <Icon icon="lucide:table" />
          Dados
        </Tab>
        <Tab
          value="estados"
          :count="3"
        >
          <template #icon>
            <Icon icon="lucide:activity" />
          </template>
          Estados
        </Tab>
        <Tab value="conteudo">
          <Icon icon="lucide:book-open" />
          Conteúdo
        </Tab>

        <template #content>
          <TabContent value="estados">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Alert"
                description="Variantes info, success, warning e danger (role=alert)."
                wide
              >
                <Alert title="Projeto salvo">
                  Suas alterações foram salvas automaticamente.
                </Alert>
                <Alert
                  variant="success"
                  title="Geração concluída"
                >
                  Os artefatos já estão disponíveis.
                </Alert>
                <Alert
                  variant="warning"
                  title="Créditos baixos"
                >
                  Restam poucos créditos nesta conta.
                  <template #action>
                    <Button
                      size="sm"
                      variant="outlined"
                    >
                      Ver saldo
                    </Button>
                  </template>
                </Alert>
                <Alert
                  variant="danger"
                  title="Falha na geração"
                >
                  Não foi possível gerar as histórias. Tente novamente.
                </Alert>
              </Demo>

              <Demo
                title="StatusBadge"
                description="Sempre com ícone e texto."
              >
                <div class="flex flex-wrap gap-2">
                  <StatusBadge
                    status="success"
                    label="Concluído"
                  />
                  <StatusBadge
                    status="progress"
                    label="Gerando"
                  />
                  <StatusBadge
                    status="pending"
                    label="Na fila"
                  />
                  <StatusBadge
                    status="warning"
                    label="Revisar"
                  />
                  <StatusBadge
                    status="failure"
                    label="Falhou"
                  />
                </div>
              </Demo>

              <Demo
                title="ProgressCard"
                description="Com valor, indeterminado e slot meta."
              >
                <ProgressCard
                  title="Gerando seu projeto"
                  :value="42"
                  :max="100"
                  caption="Etapa 3 de 7: épicos"
                >
                  <template #meta>
                    Tempo estimado: 2 min
                  </template>
                </ProgressCard>
                <ProgressCard title="Aguardando a fila" />
              </Demo>

              <Demo
                title="Skeleton"
                description="Linhas, bloco e círculo; anunciado com aria-busy."
              >
                <div class="flex items-center gap-3">
                  <Skeleton
                    variant="circle"
                    width="2.5rem"
                  />
                  <div class="flex flex-1 flex-col gap-2">
                    <Skeleton width="60%" />
                    <Skeleton width="40%" />
                  </div>
                </div>
                <Skeleton
                  variant="block"
                  height="6rem"
                />
              </Demo>

              <EmptyState
                class="lg:col-span-2"
                title="Nenhum projeto ainda"
                description="Crie um projeto para começar a gerar artefatos."
              >
                <template #icon>
                  <Icon icon="lucide:folder-plus" />
                </template>
                <template #action>
                  <Button>Criar projeto</Button>
                </template>
              </EmptyState>
            </div>
          </TabContent>

          <TabContent value="conteudo">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Accordion"
                description="Seções recolhíveis (type single)."
              >
                <Accordion v-model="accordionOpen">
                  <AccordionItem
                    value="a"
                    title="Como funciona a geração?"
                  >
                    Cada etapa gera um artefato a partir do anterior.
                  </AccordionItem>
                  <AccordionItem value="b">
                    <template #trigger>
                      Quais formatos são exportados?
                    </template>
                    Markdown e PDF.
                  </AccordionItem>
                </Accordion>
              </Demo>

              <Demo
                title="TocList"
                description="Clique para rolar até a seção."
              >
                <TocList
                  :items="[
                    { id: 'sec-1', label: 'Contexto' },
                    { id: 'sec-2', label: 'Requisitos', level: 2 },
                    { id: 'sec-3', label: 'Arquitetura' },
                  ]"
                  active="sec-1"
                />
              </Demo>

              <Demo
                title="Pager"
                description="Anterior e próximo; o próximo pode estar desabilitado."
              >
                <Pager
                  :prev="{ label: 'Contexto estendido', to: '/' }"
                  :next="{ label: 'Requisitos', to: '/', disabled: false }"
                />
                <Pager
                  :prev="{ label: 'Visão geral', to: '/' }"
                  :next="{ label: 'Publicação', to: '/', disabled: true }"
                />
              </Demo>

              <Demo
                title="BottomNav"
                description="Barra do celular (aqui fixada no próprio bloco)."
              >
                <div class="relative h-16 overflow-hidden rounded-lg">
                  <BottomNav
                    class="absolute! inset-x-0 bottom-0 rounded-b-lg"
                    :items="[
                      { label: 'Início', icon: 'lucide:home', to: '/', active: navActive === 'home' },
                      { label: 'Projetos', icon: 'lucide:folder', to: '/', dot: true, active: navActive === 'projects' },
                      { label: 'Conta', icon: 'lucide:user', to: '/', active: navActive === 'account' },
                    ]"
                  />
                </div>
              </Demo>
            </div>
          </TabContent>

          <TabContent value="forms">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Botões"
                description="Variantes, tamanhos e estado de envio."
                wide
              >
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
                  <Button variant="ghost">
                    Ghost
                  </Button>
                  <Button variant="danger">
                    <Icon icon="lucide:trash-2" />
                    Danger
                  </Button>
                  <Button variant="link">
                    Link
                  </Button>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <Button size="xs">
                    Extra small
                  </Button>
                  <Button size="sm">
                    Small
                  </Button>
                  <Button>Default</Button>
                  <Button size="lg">
                    Large
                  </Button>
                  <Button
                    size="icon"
                    variant="outlined"
                    aria-label="Favoritar"
                  >
                    <Icon icon="lucide:star" />
                  </Button>
                  <Button sending>
                    Enviar
                  </Button>
                  <Button disabled>
                    Desabilitado
                  </Button>
                  <Button
                    variant="dangerOutlined"
                    size="iconSm"
                    aria-label="Remover"
                  >
                    <Icon icon="lucide:x" />
                  </Button>
                </div>
              </Demo>

              <Demo
                title="Menu"
                description="DropdownMenu com ícones e item desabilitado."
              >
                <DropdownMenu>
                  <DropdownMenuTrigger as-child>
                    <Button variant="outlined">
                      Ações
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>
                      <Icon icon="lucide:pencil" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                      Arquivar
                    </DropdownMenuItem>
                    <DropdownMenuItem class="text-danger">
                      <Icon icon="lucide:trash-2" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </Demo>

              <Demo
                title="Campos"
                description="Input, select nativo, SelectMenu e textarea."
              >
                <FormGroup hint="Como aparece no seu perfil.">
                  <Label
                    for="name"
                    required
                  >Nome</Label>
                  <Input
                    id="name"
                    v-model="name"
                    placeholder="Ex.: Ana Souza"
                  />
                </FormGroup>
                <FormGroup error="Informe um e-mail válido.">
                  <Label for="email">E-mail</Label>
                  <Input
                    id="email"
                    v-model="email"
                    type="email"
                    placeholder="voce@empresa.com"
                    aria-invalid="true"
                  />
                </FormGroup>
                <div class="grid gap-4 sm:grid-cols-2">
                  <FormGroup>
                    <Label>Fruta</Label>
                    <SelectMenu
                      v-model="fruit"
                      :options="fruits"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label for="city">Cidade</Label>
                    <Select
                      id="city"
                      v-model="city"
                    >
                      <option value="sp">
                        São Paulo
                      </option>
                      <option value="rj">
                        Rio de Janeiro
                      </option>
                      <option value="bh">
                        Belo Horizonte
                      </option>
                    </Select>
                  </FormGroup>
                </div>
                <FormGroup>
                  <Label for="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    v-model="bio"
                    placeholder="Conte um pouco sobre você…"
                  />
                </FormGroup>
              </Demo>

              <div class="flex flex-col gap-5">
                <Demo
                  title="Código de verificação"
                  description="PinInput com 6 dígitos."
                >
                  <PinInput
                    v-model="pin"
                    otp
                  />
                  <p class="text-xs text-muted">
                    Digitado: <span class="font-medium text-foreground tabular-nums">{{ pin.join('') || '—' }}</span>
                  </p>
                </Demo>
                <Demo
                  title="Segmented control"
                  description="RadioGroup estilizado."
                >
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
                    <SegmentControlItem value="year">
                      Ano
                    </SegmentControlItem>
                  </SegmentedControl>
                </Demo>
              </div>

              <Demo
                title="Upload de arquivos"
                description="Arrastar e soltar, com lista de arquivos."
                wide
              >
                <FileUpload
                  v-model="files"
                  :max-files="5"
                  hint="PNG, JPG ou PDF até 10 MB"
                />
              </Demo>
            </div>
          </TabContent>

          <TabContent value="overlays">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Modal"
                description="Dialog com título, descrição e rodapé."
              >
                <div class="flex flex-wrap gap-2">
                  <Modal
                    v-model:open="modalOpen"
                    title="Convidar pessoas"
                    description="Elas receberão um e-mail com o link de acesso."
                  >
                    <template #trigger>
                      <Button>
                        <Icon icon="lucide:user-plus" />
                        Convidar
                      </Button>
                    </template>
                    <FormGroup>
                      <Label for="invite">E-mails</Label>
                      <Input
                        id="invite"
                        placeholder="ana@empresa.com, joao@empresa.com"
                      />
                    </FormGroup>
                    <template #footer>
                      <Button
                        variant="outlined"
                        @click="modalOpen = false"
                      >
                        Cancelar
                      </Button>
                      <Button @click="modalOpen = false">
                        Enviar convites
                      </Button>
                    </template>
                  </Modal>

                  <Button
                    variant="outlined"
                    @click="openModal"
                  >
                    useModal()
                  </Button>
                  <ConfirmModal
                    title="Excluir projeto?"
                    description="Esta ação não pode ser desfeita."
                    size="sm"
                  >
                    O projeto <strong>Fobos</strong> e todos os seus arquivos serão removidos permanentemente.
                    <template #footer>
                      <Button
                        variant="outlined"
                        @click="closeModal"
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant="danger"
                        @click="closeModal"
                      >
                        Excluir
                      </Button>
                    </template>
                  </ConfirmModal>
                </div>
              </Demo>

              <Demo
                title="Tooltip e Popover"
                description="Conteúdo flutuante posicionado."
              >
                <div class="flex flex-wrap gap-2">
                  <Tooltip message="Copiar link">
                    <Button
                      size="icon"
                      variant="outlined"
                      aria-label="Copiar"
                    >
                      <Icon icon="lucide:copy" />
                    </Button>
                  </Tooltip>
                  <PopoverBase
                    placement="bottom-start"
                    arrow
                  >
                    <Button variant="outlined">
                      <Icon icon="lucide:sliders-horizontal" />
                      Filtros
                    </Button>
                    <template #content>
                      <div class="flex w-64 flex-col gap-3">
                        <strong class="text-sm font-semibold">Filtrar por</strong>
                        <FormGroup>
                          <Label>Período</Label>
                          <SegmentedControl
                            v-model="segment"
                            block
                          >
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
                        </FormGroup>
                        <Button size="sm">
                          Aplicar
                        </Button>
                      </div>
                    </template>
                  </PopoverBase>
                  <PopoverBase
                    placement="bottom"
                    tooltip-message="Popover só com texto (compatível com o moon)."
                  >
                    <Button variant="ghost">
                      Texto
                    </Button>
                  </PopoverBase>
                </div>
              </Demo>

              <Demo
                title="ScreenMapButton"
                description="Atalhos com prévia ao passar o mouse."
                wide
              >
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <ScreenMapButton
                    v-for="(screen, i) in ['Início', 'Catálogo', 'Carrinho', 'Checkout']"
                    :id="i"
                    :key="screen"
                    :name="screen"
                    :indx="i"
                  >
                    <template #preview>
                      <p class="text-sm font-medium">
                        {{ screen }}
                      </p>
                      <p class="text-xs text-muted">
                        Tela {{ i + 1 }} do fluxo de compra.
                      </p>
                    </template>
                  </ScreenMapButton>
                </div>
              </Demo>
            </div>
          </TabContent>

          <TabContent value="navigation">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Steps"
                description="Wizard com useSteps()."
                wide
              >
                <StepsComponent>
                  <template #default="{ step }">
                    <CardBase
                      variant="ghost"
                      class="items-center justify-center p-8 text-sm text-muted"
                    >
                      Conteúdo do passo {{ step + 1 }}
                    </CardBase>
                  </template>
                  <template #complete>
                    <CardBase
                      variant="success"
                      class="items-center justify-center gap-2 p-8 text-sm font-medium"
                    >
                      <Icon icon="lucide:party-popper" />
                      Cadastro concluído!
                    </CardBase>
                  </template>
                </StepsComponent>
                <div class="flex justify-between gap-2">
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
                    variant="opaque"
                    @click="reset"
                  >
                    Recomeçar
                  </Button>
                </div>
              </Demo>

              <Demo
                title="Tabs em pílula"
                description="Variante pills."
              >
                <Tabs
                  variant="pills"
                  default-value="a"
                >
                  <Tab value="a">
                    Conta
                  </Tab>
                  <Tab value="b">
                    Senha
                  </Tab>
                  <Tab value="c">
                    Avisos
                  </Tab>
                </Tabs>
              </Demo>

              <Demo
                title="Splitter"
                description="Painéis redimensionáveis."
              >
                <div class="h-40 overflow-hidden rounded-lg border border-border">
                  <Splitter>
                    <template #a>
                      <div class="flex size-full items-center justify-center bg-surface-muted text-sm text-muted">
                        Painel A
                      </div>
                    </template>
                    <template #b>
                      <div class="flex size-full items-center justify-center text-sm text-muted">
                        Painel B
                      </div>
                    </template>
                  </Splitter>
                </div>
              </Demo>
            </div>
          </TabContent>

          <TabContent value="data">
            <div class="grid gap-5 lg:grid-cols-2">
              <Demo
                title="Tabela"
                wide
              >
                <Table>
                  <thead>
                    <Tr>
                      <Th>Projeto</Th>
                      <Th>Base</Th>
                      <Th>Nuxt</Th>
                      <Th>Status</Th>
                    </Tr>
                  </thead>
                  <tbody>
                    <Tr
                      v-for="row in rows"
                      :key="row.name"
                    >
                      <Td class="font-medium">
                        {{ row.name }}
                      </Td>
                      <Td class="text-muted">
                        {{ row.base }}
                      </Td>
                      <Td class="tabular-nums">
                        {{ row.nuxt }}
                      </Td>
                      <Td>
                        <span
                          class="inline-flex rounded-full px-2 py-0.5 text-xs font-medium"
                          :class="{
                            'bg-success-soft text-success-soft-foreground': row.status === 'Ativo',
                            'bg-warning-soft text-warning-soft-foreground': row.status === 'Planejado',
                            'bg-surface-muted text-muted ring-1 ring-border': row.status === 'Legado',
                          }"
                        >{{ row.status }}</span>
                      </Td>
                    </Tr>
                  </tbody>
                </Table>
              </Demo>

              <Demo
                title="Cards"
                description="Variantes do CardBase."
              >
                <div class="grid grid-cols-2 gap-3 text-sm">
                  <CardBase class="p-4">
                    Default
                  </CardBase>
                  <CardBase
                    variant="primary"
                    class="p-4"
                  >
                    Primary
                  </CardBase>
                  <CardBase
                    variant="success"
                    class="p-4"
                  >
                    Success
                  </CardBase>
                  <CardBase
                    variant="warning"
                    class="p-4"
                  >
                    Warning
                  </CardBase>
                  <CardBase
                    variant="danger"
                    class="p-4"
                  >
                    Danger
                  </CardBase>
                  <CardBase
                    variant="ghost"
                    class="p-4 text-muted"
                  >
                    Ghost
                  </CardBase>
                </div>
              </Demo>

              <Demo
                title="Avatares e carregamento"
              >
                <div class="flex items-center -space-x-2">
                  <Avatar
                    name="Ana Souza"
                    size="lg"
                  />
                  <Avatar
                    name="João Lima"
                    size="lg"
                  />
                  <Avatar
                    name="Koala Solution"
                    size="lg"
                  />
                </div>
                <div class="flex items-end gap-3">
                  <Avatar
                    name="Extra Small"
                    size="xs"
                  />
                  <Avatar
                    name="Small"
                    size="sm"
                  />
                  <Avatar name="Medium" />
                  <Avatar
                    name="Large"
                    size="lg"
                  />
                  <Avatar
                    name="Extra Large"
                    size="xl"
                  />
                </div>
                <div class="h-24 rounded-lg border border-dashed border-border-strong">
                  <Loading label="Carregando dados…" />
                </div>
              </Demo>

              <ArticleBase class="lg:col-span-2">
                <div class="flex items-center gap-4">
                  <div class="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon icon="lucide:file-text" />
                  </div>
                  <div class="flex flex-col">
                    <span class="text-sm font-medium">Relatório mensal.pdf</span>
                    <span class="text-xs text-muted">Atualizado há 2 horas · ArticleBase</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outlined"
                >
                  Abrir
                </Button>
              </ArticleBase>
            </div>
          </TabContent>
        </template>
      </Tabs>

      <footer class="border-t border-border pt-6 text-center text-xs text-muted">
        © {{ footer }} The Koala Solution
      </footer>
    </div>
  </AppBaseLayout>
</template>
