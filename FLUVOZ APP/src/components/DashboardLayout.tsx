import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import Icon from './ui/Icon';

interface DashboardLayoutProps {
  isGuestMode?: boolean;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ isGuestMode = false }) => {
  const baseNavItems = [
    { to: '/dashboard/summary', icon: 'chart' as const, label: 'Resumen' },
    { to: '/dashboard/references', icon: 'book' as const, label: 'Referencias' },
    { to: '/dashboard/guide', icon: 'question-mark' as const, label: 'Guía de Uso' },
    { to: '/dashboard/settings', icon: 'settings' as const, label: 'Ajustes' },
  ];

  const navItems = isGuestMode 
    ? baseNavItems.filter(item => item.to !== '/dashboard/settings') 
    : baseNavItems;

  return (
    <div className="min-h-screen flex bg-[#E3F2FD]">
      <aside className="w-64 bg-white shadow-lg flex flex-col p-4">
        <div className="text-center py-4">
          <Link to="/" className="text-4xl font-bold text-[#64B5F6] font-['Playfair_Display']">
            FLUVOZ
          </Link>
          <p className="text-sm text-gray-500 mt-1">Panel Profesional</p>
        </div>
        <nav className="mt-8 flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-3 my-2 rounded-lg transition-colors text-gray-600 ${
                      isActive ? 'bg-[#64B5F6] text-white' : 'hover:bg-blue-100'
                    }`
                  }
                >
                  <Icon name={item.icon} className="h-5 w-5 mr-3" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
         <div className="mt-auto p-4 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-[#64B5F6]">
                &larr; Volver a la evaluación
            </Link>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;