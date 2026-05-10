import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Library from './pages/Library'
import Meditation from './pages/Meditation'
import { LayoutDashboard, BookOpen, Wind, User, Menu } from 'lucide-react'

const NavItem = ({ id, icon: Icon, label, currentPage, setCurrentPage }) => (
  <button
    onClick={() => setCurrentPage(id)}
    className={`flex flex-col items-center gap-1 p-3 transition-colors ${
      currentPage === id ? 'text-teal-600' : 'text-gray-400 hover:text-teal-500'
    }`}
  >
    <Icon className="w-6 h-6" />
    <span className="text-xs font-medium">{label}</span>
  </button>
)

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />
      case 'library': return <Library />
      case 'meditation': return <Meditation />
      case 'profile': return <div className="p-6 text-gray-500 text-center mt-20 text-lg">Profile Page (Coming Soon)</div>
      default: return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0 md:pl-24">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-24 bg-white border-r border-gray-100 z-50 py-8 items-center justify-between">
        <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl">Z</div>
        
        <nav className="flex flex-col gap-8">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Home" currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <NavItem id="library" icon={BookOpen} label="Library" currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <NavItem id="meditation" icon={Wind} label="Zen" currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </nav>

        <NavItem id="profile" icon={User} label="Profile" currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </aside>

      {/* Top Bar (Mobile) */}
      <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">Z</div>
        <button className="text-gray-500"><Menu /></button>
      </div>

      {/* Content */}
      <main className="animate-in fade-in duration-500">
        {renderPage()}
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 flex justify-around items-center py-2 z-50 shadow-lg">
        <NavItem id="dashboard" icon={LayoutDashboard} label="Home" currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <NavItem id="library" icon={BookOpen} label="Library" currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <NavItem id="meditation" icon={Wind} label="Zen" currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <NavItem id="profile" icon={User} label="Profile" currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </nav>
    </div>
  )
}

export default App
