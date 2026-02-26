import { useStore } from '../store/useStore';
import { GlassCard, StatusBadge } from '../components/ui';
import { Truck, Star, MapPin, CheckCircle2, UserPlus, Clock } from 'lucide-react';

export const DriverManagement = () => {
    const { drivers } = useStore();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-green-500';
            case 'On Job': return 'bg-brand-orange';
            case 'Available': return 'bg-blue-500';
            default: return 'bg-slate-300';
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-sans text-slate-800">Fleet & Drivers</h1>
                    <p className="text-slate-500 mt-1">Manage your active workforce and track daily performance.</p>
                </div>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:bg-slate-800 transition-colors">
                    <UserPlus className="w-5 h-5" />
                    Onboard Driver
                </button>
            </div>

            {/* Driver Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {drivers.map(driver => (
                    <GlassCard key={driver.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-xl font-bold text-slate-500">
                                        {driver.name.charAt(0)}
                                    </div>
                                    <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(driver.status)}`} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800">{driver.name}</h3>
                                    <div className="flex items-center gap-1.5 text-slate-500 mt-0.5">
                                        <Truck className="w-4 h-4" />
                                        <span className="text-sm">{driver.vehicle}</span>
                                    </div>
                                </div>
                            </div>
                            <StatusBadge status={driver.status} />
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-slate-50 rounded-lg p-3 text-center border border-slate-100">
                                <div className="text-2xl font-mono font-bold text-slate-800">{driver.jobsCompleted}</div>
                                <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mt-1 flex items-center justify-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> Done
                                </div>
                            </div>
                            <div className="bg-slate-50 rounded-lg p-3 text-center border border-slate-100">
                                <div className="text-2xl font-mono font-bold text-slate-800">{driver.rating}</div>
                                <div className="text-[10px] uppercase tracking-wider font-semibold text-brand-orange mt-1 flex items-center justify-center gap-1">
                                    <Star className="w-3 h-3 fill-brand-orange text-brand-orange" /> Rating
                                </div>
                            </div>
                            <div className="bg-slate-50 rounded-lg p-3 text-center border border-slate-100">
                                <div className="text-2xl font-mono font-bold text-slate-800">{7}h</div>
                                <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mt-1 flex items-center justify-center gap-1">
                                    <Clock className="w-3 h-3" /> Online
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                            <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
                                Message
                            </button>
                            <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
                                View History
                            </button>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};
