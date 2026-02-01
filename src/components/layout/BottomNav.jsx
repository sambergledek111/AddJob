import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Briefcase, ListChecks, User } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      path: '/',
      ariaLabel: 'Halaman Utama'
    },
    {
      id: 'loker',
      label: 'Loker',
      icon: Briefcase,
      path: '/loker',
      ariaLabel: 'Lowongan Kerja'
    },
    {
      id: 'aktivitas',
      label: 'Aktivitas',
      icon: ListChecks,
      path: '/aktivitas',
      ariaLabel: 'Aktivitas Lamaran'
    },
    {
      id: 'profil',
      label: 'Profil',
      icon: User,
      path: '/profil',
      ariaLabel: 'Profil Pengguna'
    }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleNavClick = (path) => {
    navigate(path);
  };

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 
                 shadow-strong safe-area-bottom"
      role="navigation"
      aria-label="Navigasi utama"
    >
      <div className="container-custom">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ id, label, icon: Icon, path, ariaLabel }) => {
            const active = isActive(path);
            
            return (
              <button
                key={id}
                onClick={() => handleNavClick(path)}
                className={`
                  flex flex-col items-center justify-center gap-1 
                  py-2 px-3 rounded-xl transition-all duration-200
                  min-w-[64px] group
                  ${active 
                    ? 'text-primary' 
                    : 'text-gray-500 hover:text-gray-700'
                  }
                `}
                aria-label={ariaLabel}
                aria-current={active ? 'page' : undefined}
              >
                {/* Icon Container with Active Indicator */}
                <div className="relative">
                  <div 
                    className={`
                      p-2 rounded-xl transition-all duration-200
                      ${active 
                        ? 'bg-primary/10 scale-110' 
                        : 'bg-transparent group-hover:bg-gray-100 group-active:scale-95'
                      }
                    `}
                  >
                    <Icon 
                      className={`
                        w-5 h-5 transition-all duration-200
                        ${active ? 'stroke-[2.5]' : 'stroke-[2]'}
                      `}
                      aria-hidden="true"
                    />
                  </div>
                  
                  {/* Active Dot Indicator */}
                  {active && (
                    <div 
                      className="absolute -top-0.5 -right-0.5 w-2 h-2 
                                 bg-primary rounded-full animate-scale-in"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Label */}
                <span 
                  className={`
                    text-xs font-medium transition-all duration-200
                    ${active ? 'font-semibold' : 'font-normal'}
                  `}
                >
                  {label}
                </span>

                {/* Active Underline */}
                {active && (
                  <div 
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 
                               w-12 h-1 bg-primary rounded-t-full animate-slide-up"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;