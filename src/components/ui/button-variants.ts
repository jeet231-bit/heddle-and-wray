import { cva } from 'class-variance-authority'

/** Kept apart from the Button component so that plain links can look like buttons without loading it. */
export const buttonVariants = cva('disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      default: 'btn bg-primary text-primary-foreground hover:bg-vat',
      light: 'btn bg-background text-foreground hover:bg-white',
      outline: 'btn border border-input bg-card text-foreground hover:border-primary hover:bg-muted',
      link: 'link inline-flex min-h-11 items-center font-sans font-medium text-primary',
    },
    size: {
      default: 'text-[1.125rem]',
      sm: 'min-h-11 px-5 text-[1.125rem]',
    },
  },
  compoundVariants: [{ variant: 'link', size: 'sm', class: 'px-0' }],
  defaultVariants: { variant: 'default', size: 'default' },
})
