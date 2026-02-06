import { Link, useLocation } from 'react-router-dom';
import { Anchor, LayoutDashboard, Wrench, ClipboardList } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/logs', label: 'Log Entries', icon: ClipboardList },
  { path: '/equipment', label: 'Equipment', icon: Wrench },
];

export function Header() {
  const location = useLocation();

  return (
    <header className="glass-elevated sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 flex items-center justify-center border border-amber-400/20 group-hover:border-amber-400/40 transition-colors">
              <Anchor className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h1 className="font-mono text-sm font-bold text-primary tracking-wider">
                OPS LOG
              </h1>
              <p className="text-xs text-muted font-mono">THE LAB</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-[--radius-sm] text-sm font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                      : 'text-secondary hover:text-primary hover:bg-white/5'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
