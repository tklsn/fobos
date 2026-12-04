import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
  'box-border inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary-800 text-white hover:bg-primary-600',
        solid: 'bg-primary-700 text-white hover:bg-primary-600',
        opaque: 'text-primary-900 hover:bg-primary-100 dark:text-white dark:hover:bg-neutral-600',
        outlined:
          'border border-primary-500 bg-neutral-100 text-primary-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-background dark:hover:bg-neutral-900',
        danger: 'bg-red-600 text-white hover:bg-red-500',
        ghost: 'bg-transparent text-foreground hover:bg-neutral-200 dark:text-background dark:hover:bg-neutral-700',
      },
      size: {
        default: 'h-10 px-4 py-2',
        xs: 'h-7 rounded px-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export const inputVariants = cva(
  'text-md rounded-md border border-primary px-3 py-2 outline-hidden transition-colors focus:border-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-500 dark:bg-neutral-800',
  {
    variants: {
      variant: {
        default: '',
        solid: 'bg-primary-700 text-white placeholder:text-white/70 hover:bg-primary-600',
        opaque: 'border-transparent text-primary-900 hover:bg-primary-100 dark:text-white dark:hover:bg-neutral-600',
        outlined:
          'border-primary-500 bg-neutral-100 text-primary-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-background dark:hover:bg-neutral-900',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export type InputVariants = VariantProps<typeof inputVariants>
