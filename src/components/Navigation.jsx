import { NavLink } from 'react-router-dom';
import { Home, Search, FileText, ArrowLeftRight, Pill, BarChart3, Package, Settings, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Dashboard' },
  { path: '/search', icon: Search, label: 'Code Search' },
  { path: '/diagnosis', icon: FileText, label: 'Diagnosis Entry' },
  { path: '/translate', icon: ArrowLeftRight, label: 'Translation' },
  { path: '/medicines', icon: Pill, label: 'Medicine Suggestions' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/bundles', icon: Package, label: 'FHIR Bundles' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (path) => {
    console.log('Navigating to:', path);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-gray-900/95 backdrop-blur-lg rounded-full border border-white/20 px-4 py-3 flex items-center gap-3 shadow-2xl max-w-fit">
        {/* Logo */}
        <NavLink to="/dashboard" className="flex items-center gap-2 flex-shrink-0" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-sm font-black text-white">A+</span>
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-sm font-bold text-white">AYUSH Integration</h1>
            <p className="text-xs text-gray-300">FHIR Platform</p>
          </div>
        </NavLink>

        {/* Menu Items - Desktop */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => handleNavClick(item.path)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 text-sm font-medium relative border-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-gray-900 shadow-lg shadow-cyan-500/40 border-cyan-400 backdrop-blur-sm font-semibold'
                    : 'text-white hover:text-white hover:bg-white/15 hover:shadow-md hover:shadow-white/10 border-transparent hover:border-cyan-400/50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={16} className={isActive ? 'text-gray-900' : 'text-white'} />
                  <span className={`hidden lg:inline ${isActive ? 'text-gray-900' : 'text-white'}`}>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* User Section */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* ABHA Status Badge - Hidden on small screens */}
          <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border-2 border-emerald-500">
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <span className="text-sm font-semibold text-emerald-300">ABHA Connected</span>
          </div>

          {/* Notifications */}
          <div className="relative cursor-pointer">
            <div className="p-3 rounded-xl bg-white/5 border-2 border-transparent">
              <Bell className="w-5 h-5 text-gray-400" />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">3</span>
            </div>
          </div>

          {/* User Avatar */}
          <div className="relative cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-white/5 border-2 border-purple-500 flex items-center justify-center">
              <span className="text-lg font-bold text-purple-400">AS</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-primary-bg" />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-20 left-4 right-4 bg-gray-900/95 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden transform transition-all duration-300 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}
          onClick={e => e.stopPropagation()}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white">Menu</h2>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="px-4 py-3 space-y-1 max-h-[calc(100vh-180px)] overflow-y-auto">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-white shadow-lg shadow-cyan-500/40 border-cyan-400 backdrop-blur-sm font-semibold'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white hover:shadow-md hover:shadow-white/10 border-transparent hover:border-cyan-400/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} className={isActive ? 'text-cyan-400' : 'text-gray-400'} />
                    <span className={`font-medium ${isActive ? 'text-white' : 'text-gray-300'}`}>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}

            {/* Mobile ABHA Status */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 mt-4">
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold text-emerald-300">ABHA Connected</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}