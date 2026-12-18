'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import type { ReactNode } from 'react'
import Icon from '@/components/Icon'
import usePermissions from '@/hooks/usePermissions'

/**
 * Renders nothing when the current role has no access, so an unauthorized link is
 * absent from the DOM entirely rather than merely disabled. This is a UX
 * affordance only — every admin/owner route and query is also gated server-side.
 */
const NavLink = ({
  href,
  icon,
  title,
  children
}: {
  href: string
  icon: string
  title: string
  children: ReactNode
}) => {
  const pathname = usePathname()
  if (!children) return null

  const isActive = pathname === href

  return (
    <Link
      href={href}
      title={title}
      className={
        isActive
          ? 'p-2 rounded-lg text-on-surface bg-surface-container-high transition-colors'
          : 'p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors'
      }
    >
      <Icon name={icon} className='text-[20px]' />
    </Link>
  )
}

const NAV_LINKS = [
  { label: 'Concerts', href: '/' },
  { label: 'Nightlife', href: '/' },
  { label: 'Festivals', href: '/' },
  { label: 'Arts & theater', href: '/' }
]

const TopNav = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [search, setSearch] = useState('')
  const { canManageEvents, canViewAdminDashboard } = usePermissions()

  const submitSearch = (value: string) => {
    router.push(value ? `/?search=${encodeURIComponent(value)}` : '/')
  }

  return (
    <header className='bg-surface/90 backdrop-blur-md sticky top-0 z-50 border-b border-on-surface/8'>
      <div className='flex justify-between items-center w-full px-6 py-3 max-w-7xl mx-auto gap-4'>
        <div className='flex items-center gap-6 flex-1'>
          <Link href='/' className='flex items-center gap-2'>
            <Icon name='graphic_eq' className='text-[20px] text-primary' />
            <span className='font-display text-[17px] font-semibold tracking-tight text-on-surface'>
              Pulse Events
            </span>
          </Link>
          <div className='relative w-full max-w-md hidden md:block'>
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline'>
              <Icon name='search' className='text-[18px]' />
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitSearch(search)}
              className='w-full h-9 pl-9 pr-4 bg-surface-container text-on-surface placeholder:text-outline text-body-sm rounded-lg border border-on-surface/8 focus:border-primary/50 focus:outline-none transition-colors'
              placeholder='Search events'
            />
          </div>
        </div>
        <nav className='hidden lg:flex items-center gap-6 text-body-md'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                pathname === link.href
                  ? 'text-on-surface font-medium transition-colors'
                  : 'text-on-surface-variant hover:text-on-surface transition-colors'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className='flex items-center gap-1'>
          <Link
            href='/notifications'
            className='p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors'
            title='Notifications'
          >
            <Icon name='notifications' className='text-[20px]' />
          </Link>
          <NavLink href='/my-events' icon='verified_user' title='My events'>
            {canManageEvents ? 'My events' : null}
          </NavLink>
          <NavLink href='/admin' icon='admin_panel_settings' title='Admin'>
            {canViewAdminDashboard ? 'Admin' : null}
          </NavLink>
          <Link
            href='/profile'
            className='ml-2 flex items-center gap-2 h-9 pl-3 pr-1.5 rounded-lg border border-on-surface/8 hover:bg-surface-container transition-colors'
          >
            <span className='text-label-md text-on-surface hidden sm:inline'>Profile</span>
            <span className='w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center'>
              <Icon name='person' className='text-[16px] text-on-surface-variant' />
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default TopNav
