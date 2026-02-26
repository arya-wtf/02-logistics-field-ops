import { useStore } from '../store/useStore';
import { GlassCard } from '../components/ui';
import { Activity, TrendingUp, TrendingDown, Target, Truck, AlertCircle } from 'lucide-react';

export const Reports = () => {
    const { kpis, drivers } = useStore();

    const mockChartData = [
        { label: '8am', val: 12 }, { label: '10am', val: 28 },
        { label: '12pm', val: 45 }, { label: '2pm', val: 32 },
        { label: '4pm', val: 47 }, { label: '6pm', val: 15 }
    ];
    const maxVal = Math.max(...mockChartData.map(d => d.val));

    return (
        <div className="p-8 max-w-7xl mx-auto h-full overflow-y-auto w-full">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-sans text-slate-800">Reports & Analytics</h1>
                    <p className="text-slate-500 mt-1">Real-time performance metrics and historical trends.</p>
                </div>
                <select className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 appearance-none">
                    <option>Today</option>
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                </select>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <GlassCard className="!p-5 border-l-4 border-l-brand-orange">
                    <div className="flex items-center gap-3 text-slate-500 mb-2">
                        <Activity className="w-5 h-5 text-brand-orange" />
                        <span className="font-semibold text-sm">Total Deliveries</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-mono font-bold text-slate-800">{kpis.deliveriesToday}</span>
                        <span className="text-sm font-medium text-slate-400">/ {kpis.scheduledToday}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-green-600">
                        <TrendingUp className="w-4 h-4" /> +12.5% <span className="text-slate-400 font-normal">vs yesterday</span>
                    </div>
                </GlassCard>

                <GlassCard className="!p-5 border-l-4 border-l-green-500">
                    <div className="flex items-center gap-3 text-slate-500 mb-2">
                        <Target className="w-5 h-5 text-green-500" />
                        <span className="font-semibold text-sm">On-Time Rate</span>
                    </div>
                    <div className="text-4xl font-mono font-bold text-slate-800">{kpis.onTimeRate}%</div>
                    <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-red-500">
                        <TrendingDown className="w-4 h-4" /> -1.2% <span className="text-slate-400 font-normal">vs yesterday</span>
                    </div>
                </GlassCard>

                <GlassCard className="!p-5 border-l-4 border-l-red-500">
                    <div className="flex items-center gap-3 text-slate-500 mb-2">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                        <span className="font-semibold text-sm">Failed Deliveries</span>
                    </div>
                    <div className="text-4xl font-mono font-bold text-slate-800">{kpis.failedDeliveries}</div>
                    <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-slate-500">
                        <span className="text-slate-400 font-normal">0 disputes logged</span>
                    </div>
                </GlassCard>

                <GlassCard className="!p-5 border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-3 text-slate-500 mb-2">
                        <Truck className="w-5 h-5 text-blue-500" />
                        <span className="font-semibold text-sm">Active Drivers</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-mono font-bold text-slate-800">{kpis.activeDrivers}</span>
                        <span className="text-sm font-medium text-slate-400">/ {kpis.totalDrivers}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-slate-500">
                        <span className="text-slate-400 font-normal">Utilization: {Math.round((kpis.activeDrivers / kpis.totalDrivers) * 100)}%</span>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Main Chart Area */}
                <GlassCard className="xl:col-span-2">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Delivery Volume (Today)</h3>
                    <div className="h-64 flex items-end justify-between gap-2 pt-4 border-b border-slate-200">
                        {mockChartData.map((d, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-3 group relative">
                                {/* Tooltip */}
                                <div className="absolute -top-8 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                    {d.val} Deliveries
                                </div>
                                {/* Bar */}
                                <div
                                    className="w-full max-w-[48px] bg-brand-orange/80 rounded-t-lg transition-all duration-500 relative overflow-hidden group-hover:bg-brand-orange"
                                    style={{ height: `${(d.val / maxVal) * 100}%` }}
                                >
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/20 to-transparent h-1/2" />
                                </div>
                                <span className="text-xs font-semibold text-slate-500">{d.label}</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Leaderboard Area */}
                <GlassCard>
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Driver Leaderboard</h3>
                    <div className="space-y-4">
                        {drivers.sort((a, b) => b.jobsCompleted - a.jobsCompleted).slice(0, 5).map((driver, index) => (
                            <div key={driver.id} className="flex items-center gap-4">
                                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 font-bold text-xs flex items-center justify-center">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <div className="font-bold text-sm text-slate-800">{driver.name}</div>
                                    <div className="text-xs text-slate-400">Rating: {driver.rating}</div>
                                </div>
                                <div className="font-mono font-bold text-sm text-brand-orange bg-orange-50 px-2 py-1 rounded">
                                    {driver.jobsCompleted}
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};
