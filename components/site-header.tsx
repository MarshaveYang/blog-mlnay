'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function SiteHeader() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
  }, [])

  const toggle = (next: boolean) => {
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    try {
      localStorage.setItem('mlnay-theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a href="https://mlnay.com" className="brand">
          <img src="/logo-mark.png" width="28" height="28" alt="" />
          <b>mlnay</b>
          <span>· 慕岚奈</span>
        </a>
        <button
          type="button"
          className="theme-toggle"
          aria-label={dark ? '切换到白天主题' : '切换到黑夜主题'}
          onClick={() => toggle(!dark)}
        >
          <i className={dark ? '' : 'on'}><Sun aria-hidden="true" /></i>
          <i className={dark ? 'on' : ''}><Moon aria-hidden="true" /></i>
        </button>
      </div>
    </header>
  )
}
