import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/ui';
import { Search, Filter, Download, MoreHorizontal } from 'lucide-react';

export const JobsList = () => {
    const { jobs, drivers } = useStore();

    return (
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-sans text-slate-800">All Jobs</h1>
                    <p className="text-slate-500 mt-1">Manage, filter, and export delivery records.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-xl font-semibold shadow-sm hover:bg-slate-50 transition-colors">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-xl font-semibold shadow-sm hover:bg-slate-50 transition-colors">
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-slate-50/50">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by Job ID or Customer..."
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/80 sticky top-0 z-10 backdrop-blur-sm border-b border-slate-200">
                            <tr>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Job ID</th>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Zone</th>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Driver</th>
                                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">ETA</th>
                                <th className="py-4 px-6 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {jobs.map(job => (
                                <tr key={job.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="py-4 px-6 font-mono text-sm font-bold text-brand-orange whitespace-nowrap">{job.id}</td>
                                    <td className="py-4 px-6">
                                        <div className="font-semibold text-slate-800">{job.customer}</div>
                                        <div className="text-xs text-slate-500">{job.pickupAddress || '123 Logistics Way'} → {job.deliveryAddress || 'Customer Address'}</div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-slate-600 font-medium">{job.zone}</td>
                                    <td className="py-4 px-6"><StatusBadge status={job.status} /></td>
                                    <td className="py-4 px-6 text-sm font-medium text-slate-700">
                                        {job.driverId ? drivers.find(d => d.id === job.driverId)?.name : <span className="text-slate-400 italic">Unassigned</span>}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-slate-600 font-medium">{job.eta || '--:--'}</td>
                                    <td className="py-4 px-6 text-right">
                                        <button className="text-slate-400 hover:text-brand-orange transition-colors opacity-0 group-hover:opacity-100 p-2 rounded-md hover:bg-orange-50">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-sm text-slate-600">
                    <div>Showing 1 to {jobs.length} of {jobs.length} results</div>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 rounded border border-slate-200 bg-white disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 rounded border border-slate-200 bg-white disabled:opacity-50" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
