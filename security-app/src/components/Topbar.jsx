import { Bell, Search, Sparkles, LogOut, User, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function Topbar({ title, user, onOpenAssistant, onLogout }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-card px-6">
      <h2 className="text-lg font-semibold">{title}</h2>

      <div className="relative ml-auto hidden w-72 lg:block">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Ara..." className="pl-9" />
      </div>

      <Button variant="outline" onClick={onOpenAssistant}>
        <Sparkles className="size-4 text-primary" />
        <span className="hidden sm:inline">Asistan</span>
      </Button>

      <Button variant="ghost" size="icon" className="relative">
        <Bell className="size-5" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500" />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-3 rounded-md p-1 text-left outline-none hover:bg-accent">
            <Avatar>
              <AvatarFallback className="bg-navy text-xs text-white">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="hidden leading-tight md:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>{user.company}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem><User /> Profilim</DropdownMenuItem>
          <DropdownMenuItem><Settings /> Ayarlar</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onLogout}><LogOut /> Çıkış Yap</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}