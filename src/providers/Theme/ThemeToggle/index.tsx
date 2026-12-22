'use client'

import { Moon, Sun } from 'lucide-react'
import React from 'react'

import type { Theme } from '../types'

import { cn } from '@/utilities/cn'
import { useTheme } from '..'
import { getImplicitPreference } from '../shared'

const label = 'Vaheta hele ja tume režiim'

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const { setTheme } = useTheme()

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme')
    const next: Theme = current === 'dark' ? 'light' : 'dark'

    // Picking the OS theme again clears the stored choice, so the site follows the OS once more.
    setTheme(next === getImplicitPreference() ? null : next)
  }

  return (
    <button
      aria-label={label}
      className={cn(
        // -my-1: the 36px button takes 28px of layout height, so the header keeps its height.
        '-my-1 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background transition hover:bg-card',
        className,
      )}
      onClick={toggleTheme}
      title={label}
      type="button"
    >
      {/* CSS picks the icon, so server and client render the same markup. */}
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
    </button>
  )
}
