import { Search, Bell, User, LogOut, Briefcase } from 'lucide-react';
import { useUser } from '../../App';

export function Navbar() {
  const { user, logout } = useUser();

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-10 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary px-2 py-1 rounded text-white font-extrabold text-xl">
            <span>B</span>
          </div>
          <span className="font-extrabold text-xl tracking-tight text-primary hidden sm:block">BizConnect</span>
        </div>

        <div className="flex-1 max-w-sm mx-10 hidden md:block">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search opportunities..." 
              className="w-full bg-[#F1F5F9] border-none rounded-full py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-1 focus:ring-primary transition-all text-text-main placeholder:text-text-muted"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="p-2 text-text-muted hover:text-primary transition-all relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
          </button>
          
          <div className="h-6 w-px bg-border mx-2"></div>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none text-primary">{user.name}</p>
                <p className="text-xs text-text-muted mt-1">{user.role}</p>
              </div>
              <button 
                onClick={logout}
                className="p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-border rounded-full flex items-center justify-center font-bold text-[10px] text-text-muted">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
          ) : (
            <div className="w-8 h-8 bg-border rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
    </nav>
  );
}
