import { Outlet, NavLink } from 'react-router-dom';
import { Truck, Map, Briefcase, FileText, UserCircle, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: any[]) => twMerge(clsx(inputs));

const navItems = [
    { path: '/dashboard', label: 'Command Center', icon: Map },
    { path: '/dashboard/jobs', label: 'Jobs Queue', icon: Briefcase },
    { path: '/dashboard/drivers', label: 'Drivers', icon: Truck },
    { path: '/dashboard/reports', label: 'Reports', icon: FileText },
];

export const DashboardLayout = () => {
    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-800">

            {/* Sidebar */}
            <aside className="w-64 flex flex-col bg-slate-900 text-slate-300">
                <div className="h-16 flex items-center px-6 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-brand-orange">
                        <Truck className="w-6 h-6" />
                        <span className="font-bold text-lg text-white tracking-wide">FleetFlow</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/dashboard'}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors duration-200",
                                isActive
                                    ? "bg-brand-orange text-white shadow-md shadow-brand-orange/20"
                                    : "hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg font-medium hover:bg-slate-800 hover:text-white transition-colors">
                        <UserCircle className="w-5 h-5" />
                        <div className="text-left flex-1">
                            <div className="text-white text-sm">Jane Dispatch</div>
                            <div className="text-xs text-slate-500">HQ Manager</div>
                        </div>
                        <LogOut className="w-4 h-4 text-slate-500 hover:text-red-400" />
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 bg-slate-50 relative">
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-100 to-slate-200 pointer-events-none" />
                <div className="flex-1 relative z-10 overflow-y-auto">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};
