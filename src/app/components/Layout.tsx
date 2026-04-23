import React from 'react';
import { useStore } from '../store';
import { 
  LayoutDashboard, 
  PlusCircle, 
  FileText, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  X
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, setView, logout, isSidebarOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: 'לוח בקרה', view: 'dashboard' },
    { icon: PlusCircle, label: 'הלוואה חדשה', view: 'create-loan' },
    { icon: FileText, label: 'הלוואות בטיפול', view: 'dashboard' },
    { icon: Settings, label: 'הגדרות', view: 'dashboard' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shadow-xl z-20 sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight">ברוש פינטק</div>
          <div className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">V2.0</div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setView(item.view as any)}
              className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors text-right gap-3"
            >
              <item.icon size={20} className="text-slate-400" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={logout}
            className="flex items-center w-full p-3 rounded-lg hover:bg-red-900/20 text-red-400 transition-colors gap-3"
          >
            <LogOut size={20} />
            <span>התנתק</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b h-16 flex items-center justify-between px-6 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-medium text-slate-600 hidden md:block">
              {user?.branch} / <span className="text-slate-900">{user?.name}</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative hidden sm:block">
               <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
               <input 
                 type="text" 
                 placeholder="חיפוש מהיר..." 
                 className="bg-slate-100 border-none rounded-full py-2 pr-10 pl-4 text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
               />
             </div>
             <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
               <Bell size={20} className="text-slate-600" />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             </button>
             <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
               {user?.name.charAt(0)}
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-64 bg-slate-900 text-white z-40 md:hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <span className="font-bold text-xl">תפריט</span>
                <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
              </div>
              <nav className="p-4 space-y-2">
                {navItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setView(item.view as any);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors text-right gap-3"
                  >
                    <item.icon size={20} className="text-slate-400" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
