import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Tells the merger that these are sizes from our own type scale, not colours.
const merge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: ['display', 'title', 'heading', 'sub', 'lede'] }] } },
})

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs))
