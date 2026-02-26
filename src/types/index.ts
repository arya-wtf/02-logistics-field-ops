export type DriverStatus = 'Active' | 'Off-Duty' | 'On Job' | 'Available';
export type JobStatus = 'Pending' | 'Assigned' | 'In Transit' | 'Delivered' | 'Failed' | 'Unassigned';

export interface Driver {
    id: string;
    name: string;
    vehicle: string;
    plate?: string;
    status: DriverStatus;
    jobsCompleted: number;
    totalJobs: number;
    rating: number;
    avatarUrl?: string;
    location?: [number, number]; // lat, lng
}

export interface Job {
    id: string;
    customer: string;
    status: JobStatus;
    zone: string;
    driverId: string | null;
    eta: string | null; // e.g. "14:22"
    pickupAddress?: string;
    deliveryAddress?: string;
    createdTime?: string;
    location?: [number, number]; // lat, lng for the delivery map pin
}

export interface DashboardKPIs {
    deliveriesToday: number;
    scheduledToday: number;
    onTimeRate: number;
    failedDeliveries: number;
    activeDrivers: number;
    totalDrivers: number;
    avgDeliveryTimeMinutes: number;
}
