import { useState } from 'react'
import LoginPage from '@/pages/LoginPage'
import LoginPage2 from '@/pages/LoginPage2'
import OverviewPage from '@/pages/OverviewPage'
import PlaceholderPage from '@/pages/PlaceholderPage'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import AssistantPanel from '@/components/AssistantPanel'
import { navItems } from '@/data/navigation'

import "./App.css"

export default function App() {
  const [user, setUser] = useState(null)             // giriş yapan kullanıcı (null = giriş yok)
  const [activePage, setActivePage] = useState('overview')
  const [assistantOpen, setAssistantOpen] = useState(false)

  // Giriş yapılmamışsa sadece giriş ekranını göster
  if (!user) {
    return <LoginPage2 onLogin={setUser} />
  }

  function handleLogout() {
    setUser(null)
    setActivePage('overview')
  }

  const currentItem = navItems.find((item) => item.id === activePage)

  // Hangi sayfanın gösterileceğine burada karar veriyoruz (router yerine)
  function renderPage() {
    switch (activePage) {
      case 'overview':
        return <OverviewPage user={user} />
      default:
        return (
          <PlaceholderPage
            title={currentItem.title}
            description={currentItem.description}
          />
        )
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activePage={activePage} onNavigate={setActivePage} user={user} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={currentItem.title}
          user={user}
          onOpenAssistant={() => setAssistantOpen(true)}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto p-6">{renderPage()}</main>
      </div>

      <AssistantPanel open={assistantOpen} onOpenChange={setAssistantOpen} />
    </div>
  )
}