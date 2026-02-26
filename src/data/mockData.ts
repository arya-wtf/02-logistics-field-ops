import type { Driver, Job, DashboardKPIs } from '../types';

export const mockDrivers: Driver[] = [
    { id: 'd1', name: 'Marcus Webb', vehicle: 'Van (VIC-4821)', status: 'On Job', jobsCompleted: 7, totalJobs: 12, rating: 4.8, location: [-37.8136, 144.9631] },
    { id: 'd2', name: 'Priya Nair', vehicle: 'Bike (courier)', status: 'Active', jobsCompleted: 11, totalJobs: 11, rating: 5.0, location: [-37.8100, 144.9600] },
    { id: 'd3', name: 'Jake Torrance', vehicle: 'Truck (NSW-7734)', status: 'Off-Duty', jobsCompleted: 0, totalJobs: 0, rating: 4.5, location: [-37.8200, 144.9500] },
    { id: 'd4', name: 'Anika Patel', vehicle: 'Van (QLD-2290)', status: 'On Job', jobsCompleted: 5, totalJobs: 9, rating: 4.7, location: [-37.8180, 144.9650] },
    { id: 'd5', name: "Liam O'Brien", vehicle: 'Car', status: 'Available', jobsCompleted: 8, totalJobs: 8, rating: 4.9, location: [-37.8050, 144.9700] },
];

export const mockJobs: Job[] = [
    { id: '#JB-4401', customer: 'Metro Foods Co.', status: 'In Transit', zone: 'CBD', driverId: 'd1', eta: '14:22', location: [-37.8140, 144.9640] },
    { id: '#JB-4402', customer: 'Clearwater Pharma', status: 'Delivered', zone: 'North', driverId: 'd2', eta: null, location: [-37.8000, 144.9500] },
    { id: '#JB-4403', customer: 'Summit Hardware', status: 'Pending', zone: 'West', driverId: null, eta: null, location: [-37.8150, 144.9400] },
    { id: '#JB-4404', customer: 'BlueSky Retail', status: 'Failed', zone: 'East', driverId: 'd3', eta: null, location: [-37.8150, 144.9800] },
    { id: '#JB-4405', customer: 'Harlow & Co.', status: 'Delivered', zone: 'CBD', driverId: 'd4', eta: null, location: [-37.8120, 144.9660] },
    { id: '#JB-4406', customer: 'TechWorks Inc', status: 'Unassigned', zone: 'Airport', driverId: null, eta: null, location: [-37.7800, 144.9900] },
];

export const mockKPIs: DashboardKPIs = {
    deliveriesToday: 47,
    scheduledToday: 63,
    onTimeRate: 88.3,
    failedDeliveries: 4,
    activeDrivers: 8,
    totalDrivers: 12,
    avgDeliveryTimeMinutes: 34,
};
