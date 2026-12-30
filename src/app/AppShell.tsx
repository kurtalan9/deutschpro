import { BookOpenText, House, Repeat2, Route, UserRound } from 'lucide-react'
import { NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useTheme } from './theme'

const TABS = [
  { to: '/', label: 'Ana Sayfa', icon: House, match: /^\/$/ },
  { to: '/mufredat', label: 'Müfredat', icon: Route, match: /^\/(mufredat|unite|gramer)/ },
  { to: '/tekrar', label: 'Tekrar', icon: Repeat2, match: /^\/tekrar/ },
  { to: '/okuma', label: 'Okuma', icon: BookOpenText, match: /^\/okuma/ },
  { to: '/ayarlar', label: 'Profil', icon: UserRound, match: /^\/ayarlar/ },
] as const

export function AppShell() {
  useTheme()
  const { pathname } = useLocation()
  return (
    <div className="app-min wide:grid wide:grid-cols-[13.5rem_minmax(0,1fr)]">
      <nav aria-label="Ana menü" className="tab-bar wide:sticky wide:inset-auto wide:top-0 wide:h-dvh wide:border-t-0 wide:border-r wide:px-3 wide:pt-[calc(1.25rem+env(safe-area-inset-top))]">
        <p className="mb-6 hidden px-3 font-sign text-3xl wide:block">Deutsch<span className="text-accent-text">Pro</span></p>
        <ul className="grid grid-cols-5 wide:grid-cols-1 wide:gap-1">
          {TABS.map(({ to, label, icon: Icon, match }) => {
            const isActive = match.test(pathname)
            return (
              <li key={to}>
                <NavLink
                  to={to} aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs wide:min-h-12 wide:flex-row wide:justify-start wide:gap-3 wide:rounded-lg wide:px-3 wide:text-base ${isActive ? 'font-semibold text-accent-text wide:bg-raised' : 'text-muted'}`}
                >
                  <Icon aria-hidden size={22} />
                  {label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] wide:pb-8">
        <Outlet />
      </div>
      <ScrollRestoration />
    </div>
  )
}
