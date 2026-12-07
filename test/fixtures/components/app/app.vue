<script setup lang="ts">
const tab = ref('a')
const accordion = ref('a')
</script>

<template>
  <div>
    <Alert
      variant="danger"
      title="Falha na geração"
    >
      alerta-danger
    </Alert>
    <Alert title="Aviso">
      alerta-info
    </Alert>
    <StatusBadge
      status="progress"
      label="Gerando"
    />
    <ProgressCard
      title="Progresso"
      :value="42"
      caption="legenda-progresso"
    />
    <Skeleton variant="block" />
    <EmptyState
      title="Vazio"
      description="descricao-vazia"
    />
    <Accordion v-model="accordion">
      <AccordionItem
        value="a"
        title="Secao A"
      >
        corpo-a
      </AccordionItem>
    </Accordion>
    <BottomNav
      :items="[{ label: 'Início', to: '/', active: true }, { label: 'Gerar', dot: true }]"
    />
    <Pager
      :prev="{ label: 'Anterior-doc', to: '/' }"
      :next="{ label: 'Próximo-doc', to: '/', disabled: true }"
    />
    <TocList
      :items="[{ id: 'sec-1', label: 'Contexto' }, { id: 'sec-2', label: 'Requisitos', level: 2 }]"
      active="sec-2"
    />
    <Tabs v-model="tab">
      <Tab
        value="a"
        :count="7"
      >
        Aba com contagem
      </Tab>
    </Tabs>
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outlined">
          menu-gatilho
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>item-menu</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <Button variant="dangerOutlined">
      botao-perigo
    </Button>
    <Button
      size="iconSm"
      aria-label="fechar-pequeno"
    >
      x
    </Button>
    <SideBarBase variant="flat">
      sidebar-flat
    </SideBarBase>
    <SideBarBase>
      sidebar-card
    </SideBarBase>
  </div>
</template>
