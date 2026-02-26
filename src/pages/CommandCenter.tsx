import { useState } from 'react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/ui';
import { MapPanel } from '../components/MapPanel';
import { Search, Clock, ChevronRight, UserCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: any[]) => twMerge(clsx(inputs));

export const CommandCenter = () => {
    const { jobs, drivers } = useStore();
    const [filter, setFilter] = useState<'All' | 'Pending' | 'In Transit' | 'Unassigned'>('All');

    const filteredJobs = jobs.filter(job => filter === 'All' ? true : job.status === filter);

    return (
        <div className="flex w-full h-full bg-slate-100 overflow-hidden">

            {/* Map Area (Left 60%) */}
            <div className="w-[60%] h-full relative z-0">
                <MapPanel />
            </div>

            {/* Jobs Queue Panel (Right 40%) */}
            <div className="w-[40%] h-full flex flex-col bg-slate-50 border-l border-slate-200 z-10 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.05)] relative">

                {/* Panel Header */}
                <div className="p-5 border-b border-slate-200 bg-white/50 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold font-sans text-slate-800">Dispatch Queue</h2>
                        <div className="flex gap-2 text-xs font-semibold">
                            <span className="px-2 py-1 bg-brand-orange/10 text-brand-orange rounded-md">
                                {jobs.filter(j => j.status === 'Pending' || j.status === 'Unassigned').length} Open
                            </span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md">
                                {jobs.filter(j => j.status === 'Delivered').length} Done
                            </span>
                        </div>
                    </div>

                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search Job ID, address or driver..."
                            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-shadow"
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                        {['All', 'Pending', 'In Transit', 'Unassigned'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={cn(
                                    "px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors",
                                    filter === f
                                        ? "bg-slate-800 text-white"
                                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                                )}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Jobs List */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {filteredJobs.length === 0 && (
                        <div className="flex flex-col items-center justify-center text-slate-500 h-32">
                            <span className="text-sm">No jobs match this filter</span>
                        </div>
                    )}

                    {filteredJobs.map(job => {
                        const statusConfig: Record<string, string> = {
                            'Pending': 'border-[#FEF9C3]',
                            'Assigned': 'border-[#DBEAFE]',
                            'In Transit': 'border-brand-orange',
                            'Delivered': 'border-[#DCFCE7]',
                            'Failed': 'border-[#FEE2E2]',
                            'Unassigned': 'border-[#F3F4F6]',
                        };

                        const driverName = job.driverId ? drivers.find(d => d.id === job.driverId)?.name : 'Unassigned';

                        return (
                            <div
                                key={job.id}
                                className={cn(
                                    "bg-white rounded-xl shadow-sm border-l-4 p-4 flex flex-col gap-3 transition-transform hover:-translate-y-0.5 hover:shadow-md cursor-pointer",
                                    statusConfig[job.status] || "border-gray-200"
                                )}
                            >
                                {/* Card Header */}
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-slate-800 text-sm">{job.customer}</h3>
                                        <div className="text-xs font-mono font-bold text-brand-orange mt-0.5">{job.id}</div>
                                    </div>
                                    <StatusBadge status={job.status} />
                                </div>

                                {/* Card Body */}
                                <div className="grid grid-cols-2 gap-4 text-xs text-slate-600 mt-1">
                                    <div className="flex items-center gap-1.5">
                                        <UserCircle className="w-3.5 h-3.5 text-slate-400" />
                                        <span>{driverName}</span>
                                    </div>
                                    {job.eta && (
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                                            <span className="font-semibold text-slate-700">ETA {job.eta}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Card Footer */}
                                <div className="flex justify-end pt-2 border-t border-slate-100 mt-1">
                                    <button className="flex items-center gap-1 text-brand-orange text-xs font-bold hover:underline">
                                        View Details
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};
