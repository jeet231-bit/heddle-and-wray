import type { ReactNode } from 'react'

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap pt-16 pb-14 lg:pt-28 lg:pb-24">
      <h1 className="max-w-[18ch] text-title">{title}</h1>
      <div className="mt-7 max-w-[38rem] text-lede text-slate">{children}</div>
    </div>
  )
}
