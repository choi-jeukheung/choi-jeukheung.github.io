'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Link from '../ui/Link'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

export default function Header() {
  const path = usePathname().replace(/\/$/, '') || '/'
  return (
    <header className="-mx-4 flex flex-wrap items-center justify-between border-b border-gray-100 bg-white/95 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 xl:mx-auto xl:px-0 dark:border-gray-800 dark:bg-gray-950/95">
      <Link
        href="/"
        className="flex min-h-14 items-center gap-2 text-xl font-extrabold tracking-tight text-gray-900 dark:text-white"
      >
        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none">
          <rect width="30" height="30" rx="10" fill="#3182f6" />
          <path d="M6 14h18a9 9 0 0 1-18 0" fill="white" />
          <path
            d="M12 11c2-2-2-3 0-5m6 5c2-2-2-3 0-5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        최즉흥
      </Link>
      <nav
        aria-label="주요 메뉴"
        className="order-last flex w-full sm:order-none sm:w-auto sm:gap-2"
      >
        {headerNavLinks.map(({ href, title }) => {
          const active = path === href || (href !== '/' && path.startsWith(href + '/'))
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? (path === href ? 'page' : 'location') : undefined}
              className="hover:text-primary-600 aria-[current]:border-primary-500 aria-[current]:text-primary-700 dark:aria-[current]:text-primary-300 flex min-h-11 flex-1 items-center justify-center border-b-[3px] border-transparent text-[15px] font-semibold whitespace-nowrap text-gray-600 aria-[current]:font-bold sm:min-h-16 sm:px-3 dark:text-gray-400"
            >
              {title}
            </Link>
          )
        })}
      </nav>
      <div className="flex items-center gap-1">
        <SearchButton />
        <ThemeSwitch />
      </div>
    </header>
  )
}
