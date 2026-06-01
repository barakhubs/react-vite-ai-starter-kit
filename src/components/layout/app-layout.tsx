import { Outlet } from 'react-router'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'

export function AppLayout() {
  return (
    <div className="antialiased min-h-screen flex flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
