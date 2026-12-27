import type { ReactNode } from 'react'

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap pt-14 pb-12 lg:pt-20 lg:pb-16">
      <h1 className="max-w-[22ch] text-title">{title}</h1>
      <div className="mt-6 max-w-[38rem] text-lede text-slate">{children}</div>
    </div>
  )
}
