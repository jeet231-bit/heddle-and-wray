import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'min-h-13 w-full border border-input bg-card px-[0.9rem] pt-[0.7rem] pb-[0.6rem] font-sans text-[1.125rem] leading-[1.4] text-foreground disabled:opacity-50 aria-invalid:border-2 aria-invalid:border-destructive',
        'file:mr-4 file:cursor-pointer file:border-0 file:bg-muted file:px-4 file:pt-1.5 file:pb-1 file:font-sans file:font-medium file:text-foreground',
        className,
      )}
      {...props}
    />
  )
}
