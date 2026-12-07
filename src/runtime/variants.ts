import { cva, type VariantProps } from 'class-variance-authority'

/** Anel de foco padrão para elementos interativos. */
export const focusRing
  = 'outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** Painel flutuante (popover, hover card, select). */
export const floatingPanel
  = 'z-50 rounded-lg border border-border bg-surface text-foreground shadow-lg shadow-black/5 dark:shadow-black/40'

export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap select-none',
    'transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:translate-y-px',
    'disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    '[&_svg]:shrink-0',
    focusRing,
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-xs shadow-primary-900/20 hover:bg-primary-hover',
        solid: 'bg-primary-800 text-white shadow-xs hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600',
        opaque: 'bg-primary-soft text-primary-soft-foreground hover:bg-primary-100 dark:hover:bg-primary-500/25',
        outlined: 'border border-border-strong bg-surface text-foreground shadow-xs hover:border-input hover:bg-surface-muted',
        danger: 'bg-danger text-white shadow-xs hover:bg-danger-hover',
        dangerOutlined: 'border border-danger bg-transparent text-danger shadow-xs hover:bg-danger-soft',
        ghost: 'text-foreground hover:bg-surface-muted dark:hover:bg-white/5',
        link: 'text-primary underline-offset-4 hover:underline active:translate-y-0',
      },
      size: {
        xs: 'h-7 gap-1.5 rounded-md px-2.5 text-xs',
        sm: 'h-8 gap-1.5 rounded-md px-3',
        default: 'h-9 px-4',
        lg: 'h-11 rounded-lg px-6 text-base',
        icon: 'size-9',
        iconSm: 'size-8',
      },
    },
    compoundVariants: [
      { variant: 'link', class: 'h-auto px-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export const inputVariants = cva(
  [
    'w-full min-w-0 rounded-md border px-3 text-sm text-foreground shadow-xs transition-[color,border-color,box-shadow]',
    'placeholder:text-muted outline-hidden',
    'focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/20',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger/20',
  ],
  {
    variants: {
      variant: {
        default: 'border-input bg-surface',
        solid: 'border-transparent bg-primary-soft text-primary-soft-foreground placeholder:text-primary-soft-foreground/60',
        opaque: 'border-transparent bg-surface-muted shadow-none hover:bg-background',
        outlined: 'border-border-strong bg-transparent shadow-none',
      },
      size: {
        sm: 'h-8 text-xs',
        default: 'h-9',
        lg: 'h-11 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type InputVariants = VariantProps<typeof inputVariants>

export const cardVariants = cva('flex rounded-xl border transition-colors', {
  variants: {
    variant: {
      default: 'border-border bg-surface text-foreground shadow-xs',
      primary: 'border-primary-200 bg-primary-soft text-primary-soft-foreground dark:border-primary-500/30',
      danger: 'border-red-200 bg-danger-soft text-danger-soft-foreground dark:border-red-500/30',
      success: 'border-emerald-200 bg-success-soft text-success-soft-foreground dark:border-emerald-500/30',
      warning: 'border-amber-200 bg-warning-soft text-warning-soft-foreground dark:border-amber-500/30',
      ghost: 'border-dashed border-border-strong bg-transparent',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export type CardVariants = VariantProps<typeof cardVariants>
