import { useState } from 'react';
import { useStore } from '../store/useStore';
import { GlassCard } from '../components/ui';
import { MapPin, User, Navigation, UploadCloud, Truck } from 'lucide-react';

export const CreateJob = () => {
    const { drivers, addJob } = useStore();

    const [formData, setFormData] = useState({
        customer: '',
        pickup: '',
        delivery: '',
        type: 'Delivery',
        driverId: '',
        notes: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            addJob({
                id: `#JB-${Math.floor(1000 + Math.random() * 9000)}`,
                customer: formData.customer,
                status: formData.driverId ? 'Assigned' : 'Unassigned',
                zone: 'Unassigned Zone',
                driverId: formData.driverId || null,
                eta: null,
                pickupAddress: formData.pickup,
                deliveryAddress: formData.delivery,
                createdTime: new Date().toISOString()
            });
            setIsSubmitting(false);
            setSuccess(true);

            setTimeout(() => setSuccess(false), 3000);
            setFormData({ customer: '', pickup: '', delivery: '', type: 'Delivery', driverId: '', notes: '' });
        }, 800);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-sans text-slate-800">Create New Job</h1>
                <p className="text-slate-500 mt-1">Dispatch a new delivery, pickup, or service request.</p>
            </div>

            {success && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex items-center gap-3 animate-in slide-in-from-top-4">
                    <Truck className="w-5 h-5" />
                    <span className="font-semibold">Job successfully created and assigned!</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <GlassCard>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Customer Details</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Customer / Company Name *</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    required
                                    type="text"
                                    value={formData.customer}
                                    onChange={e => setFormData({ ...formData, customer: e.target.value })}
                                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-colors"
                                    placeholder="e.g. Metro Foods Co."
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pickup Address *</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        required
                                        type="text"
                                        value={formData.pickup}
                                        onChange={e => setFormData({ ...formData, pickup: e.target.value })}
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-colors"
                                        placeholder="Enter pickup location"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Delivery Address *</label>
                                <div className="relative">
                                    <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-orange" />
                                    <input
                                        required
                                        type="text"
                                        value={formData.delivery}
                                        onChange={e => setFormData({ ...formData, delivery: e.target.value })}
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-colors"
                                        placeholder="Enter delivery destination"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <GlassCard>
                        <h2 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Assignment</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Type</label>
                                <select
                                    value={formData.type}
                                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                                >
                                    <option>Delivery</option>
                                    <option>Pickup</option>
                                    <option>Service Call</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Assign to Driver (Optional)</label>
                                <select
                                    value={formData.driverId}
                                    onChange={e => setFormData({ ...formData, driverId: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                                >
                                    <option value="">-- Leave Unassigned --</option>
                                    {drivers.map(d => (
                                        <option key={d.id} value={d.id}>{d.name} ({d.vehicle})</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard>
                        <h2 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Additional Info</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Notes</label>
                                <textarea
                                    value={formData.notes}
                                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 resize-none"
                                    placeholder="Gate codes, special instructions..."
                                />
                            </div>
                        </div>
                    </GlassCard>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <button type="button" className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-colors">
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-3 rounded-xl font-bold text-white bg-brand-orange hover:bg-orange-600 shadow-md shadow-brand-orange/20 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100 flex items-center gap-2"
                    >
                        {isSubmitting ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Truck className="w-5 h-5" />
                        )}
                        {isSubmitting ? 'Dispatching...' : 'Dispatch Job'}
                    </button>
                </div>
            </form>
        </div>
    );
};
