import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea data-slot="textarea" className={cn('min-h-24 w-full border border-input bg-card px-[0.9rem] pt-[0.7rem] pb-[0.6rem] font-sans text-[1.125rem] leading-[1.4] text-foreground disabled:opacity-50 aria-invalid:border-2 aria-invalid:border-destructive', className)} {...props} />
}
