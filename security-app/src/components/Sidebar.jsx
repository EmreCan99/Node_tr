import { cn } from '@/lib/utils'
import { navGroups } from '@/data/navigation'
import logo from '@/assets/logo.png'

export default function Sidebar({ activePage, onNavigate, user }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-navy text-white md:flex">
      <div className="p-4">
        <div className="rounded-lg bg-[#e0e0e0] px-3 py-2">
          <img src={logo} alt="Küresel Güvenlik" className="mx-auto h-9 w-auto" />
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = item.id === activePage
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onNavigate(item.id)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-md border-l-2 px-3 py-2 text-sm transition-colors',
                        isActive
                          ? 'border-gold bg-white/10 font-medium text-white'
                          : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white',
                      )}
                    >
                      <item.icon className="size-4 shrink-0" />
                      {item.title}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Alt kısım: giriş yapan firma */}
      <div className="border-t border-white/10 p-4">
        <p className="text-xs text-slate-400">Firma</p>
        <p className="text-sm font-medium">{user.company}</p>
        <p className="text-xs text-slate-400">{user.sector}</p>
      </div>
    </aside>
  )
}