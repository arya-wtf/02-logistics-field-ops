import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useStore } from '../store/useStore';
import { Map as MapIcon, Package, Truck } from 'lucide-react';

const createDriverIcon = (status: string) => {
    let bgColor = 'bg-gray-400';
    if (status === 'On Job') bgColor = 'bg-brand-orange';
    if (status === 'Active' || status === 'Available') bgColor = 'bg-green-500';

    return L.divIcon({
        className: 'custom-driver-icon bg-transparent border-0',
        html: `<div class="relative flex items-center justify-center w-8 h-8">
             <div class="absolute inset-0 rounded-full ${bgColor} opacity-20 animate-ping"></div>
             <div class="relative w-4 h-4 rounded-full border-2 border-white shadow-md ${bgColor}"></div>
           </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
    });
};

const createJobIcon = (status: string) => {
    let bgColor = 'bg-[#FBBF24]'; // pending yellow
    if (status === 'Delivered') bgColor = 'bg-[#6EE7B7]'; // completed light green
    if (status === 'In Transit') bgColor = 'bg-brand-orange';
    if (status === 'Failed') bgColor = 'bg-red-500';
    if (status === 'Unassigned') bgColor = 'bg-gray-300 text-gray-800';

    return L.divIcon({
        className: 'custom-job-icon bg-transparent border-0',
        html: `<div class="relative flex items-center justify-center w-8 h-8">
             <div class="w-6 h-6 rounded-md shadow-md flex items-center justify-center text-white ${bgColor}">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
             </div>
           </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};

const CenterMap = ({ center }: { center: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(center, map.getZoom());
    }, [center, map]);
    return null;
};

export const MapPanel = () => {
    const { drivers, jobs } = useStore();

    // Center map on Melbourne CBD based on our dummy data
    const center: [number, number] = [-37.8136, 144.9631];

    return (
        <div className="w-full h-full relative z-0">
            <MapContainer
                center={center}
                zoom={13}
                className="w-full h-full bg-slate-100"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />

                {drivers.filter(d => d.location).map(driver => (
                    <Marker
                        key={driver.id}
                        position={driver.location!}
                        icon={createDriverIcon(driver.status)}
                    >
                        <Popup className="rounded-xl overflow-hidden shadow-xl border-0">
                            <div className="p-1 min-w-[150px]">
                                <div className="font-bold text-slate-800 flex items-center gap-2">
                                    <Truck className="w-4 h-4 text-brand-orange" />
                                    {driver.name}
                                </div>
                                <div className="text-xs text-slate-500 mt-1">{driver.vehicle}</div>
                                <div className="text-xs font-semibold mt-2 text-brand-orange">{driver.status}</div>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {jobs.filter(j => j.location && (j.status === 'Pending' || j.status === 'Unassigned' || j.status === 'In Transit')).map(job => (
                    <Marker
                        key={job.id}
                        position={job.location!}
                        icon={createJobIcon(job.status)}
                    >
                        <Popup className="rounded-xl overflow-hidden shadow-xl border-0">
                            <div className="p-1 min-w-[200px]">
                                <div className="font-bold text-slate-800 flex items-center justify-between">
                                    <span>{job.customer}</span>
                                    <span className="text-xs font-mono text-slate-500">{job.id}</span>
                                </div>
                                <div className="text-xs font-semibold mt-2 text-brand-orange mb-1">Status: {job.status}</div>
                                {job.eta && <div className="text-xs text-slate-600">ETA: {job.eta}</div>}
                            </div>
                        </Popup>
                    </Marker>
                ))}

                <CenterMap center={center} />
            </MapContainer>

            {/* Absolute floating panel layer on top of map */}
            <div className="absolute top-4 left-4 z-[1000]">
                <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                    <MapIcon className="w-4 h-4 text-brand-orange" />
                    <span className="font-semibold text-sm">Live Fleet View</span>
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-2" />
                </div>
            </div>
        </div>
    );
};
