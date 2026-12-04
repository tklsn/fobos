export type Side = 'top' | 'right' | 'bottom' | 'left'
export type Align = 'start' | 'center' | 'end'

/** Posicionamento no formato do moon/zag (`top-start`, `bottom`, ...). */
export type PopoverPlacement = Side | `${Side}-${Align}`

export function parsePlacement(placement: PopoverPlacement): { side: Side, align: Align } {
  const [side, align] = placement.split('-') as [Side, Align | undefined]
  return { side, align: align ?? 'center' }
}

export interface StepItem {
  title: string
  description?: string
  /** Ícone Iconify, ex.: `mdi:account` */
  iconRef?: string
}

export interface BreadcrumbItem {
  title: string
  to: string
}

export interface SelectOption<T = string> {
  label: string
  value: T
  disabled?: boolean
}

export interface TabItem {
  name: string
  value?: string
  icon?: string
  disabled?: boolean
}
