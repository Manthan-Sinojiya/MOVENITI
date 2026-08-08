import React from 'react';
import { 
  LayoutDashboard, Layers, Cpu, Building2, Briefcase, 
  Inbox, Settings, LogOut, ShieldCheck, Globe 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import Logo from '../Logo';

export default function AdminSidebar({ activeTab, setActiveTab }) {
  const { logout, adminUser } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'enquiries', label: 'Enquiries & Leads', icon: Inbox },
    { id: 'services', label: 'Services CMS', icon: Layers },
    { id: 'products', label: 'Products & Tech', icon: Cpu },
    { id: 'organizations', label: 'Organizations Served', icon: Building2 },
    { id: 'jobs', label: 'Careers / Jobs', icon: Briefcase },
    { id: 'settings', label: 'Website Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between h-screen sticky top-0 shrink-0 select-none shadow-xs">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100">
          <Logo size="sm" variant="dark" clickable={false} />
        </div>

        {/* Navigation Items */}
        <div className="p-4 space-y-1.5">
          <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Content Management
          </div>
          {menuItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer / User Session */}
      <div className="p-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
          <div className="flex items-center gap-2 overflow-hidden">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <div className="truncate">
              <div className="font-bold text-slate-900 truncate">{adminUser?.name || 'Administrator'}</div>
              <div className="text-[10px] text-slate-500 truncate">{adminUser?.email}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            target="_blank"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </Link>

          <button
            onClick={logout}
            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
