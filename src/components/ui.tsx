import type { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Glassmorphism Card Component
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: 'light' | 'dark' | 'orange';
}

export const GlassCard = ({ children, className, variant = 'light', ...props }: GlassCardProps) => {
    const baseClasses = "rounded-xl backdrop-blur-md shadow-lg border relative overflow-hidden";

    const variants = {
        light: "bg-white/60 border-white/40 text-slate-800",
        dark: "bg-slate-900/60 border-slate-700/50 text-white",
        orange: "bg-brand-orange/90 border-brand-orange/50 text-white shadow-brand-orange/30",
    };

    return (
        <div className={cn(baseClasses, variants[variant], className)} {...props}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
            <div className="relative z-10 p-6">
                {children}
            </div>
        </div>
    );
};

// Status Badge Component
interface BadgeProps {
    status: 'Pending' | 'Assigned' | 'In Transit' | 'Delivered' | 'Failed' | 'Unassigned' | 'Active' | 'Off-Duty' | 'On Job' | 'Available';
    className?: string;
}

export const StatusBadge = ({ status, className }: BadgeProps) => {
    const statusColors: Record<string, string> = {
        'Pending': 'bg-[#FEF9C3] text-[#854D0E]',
        'Assigned': 'bg-[#DBEAFE] text-[#1D4ED8]',
        'In Transit': 'bg-[#D1FAE5] text-[#065F46]',
        'Delivered': 'bg-[#DCFCE7] text-[#166534]',
        'Failed': 'bg-[#FEE2E2] text-[#991B1B]',
        'Unassigned': 'bg-[#F3F4F6] text-[#374151]',

        'Active': 'bg-[#D1FAE5] text-[#065F46]',
        'Available': 'bg-[#D1FAE5] text-[#065F46]',
        'Off-Duty': 'bg-[#F3F4F6] text-[#374151]',
        'On Job': 'bg-[#FFEDD5] text-[#C2410C]',
    };

    return (
        <span className={cn(
            "px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap",
            statusColors[status] || "bg-gray-100 text-gray-800",
            className
        )}>
            {status}
        </span>
    );
};
