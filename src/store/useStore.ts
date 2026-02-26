import { create } from 'zustand';
import type { Driver, Job, DashboardKPIs } from '../types';
import { mockDrivers, mockJobs, mockKPIs } from '../data/mockData';

interface AppState {
    drivers: Driver[];
    jobs: Job[];
    kpis: DashboardKPIs;

    // Actions
    assignJob: (jobId: string, driverId: string) => void;
    updateJobStatus: (jobId: string, status: Job['status']) => void;
    addJob: (job: Job) => void;
    updateDriverStatus: (driverId: string, status: Driver['status']) => void;
}

export const useStore = create<AppState>((set) => ({
    drivers: mockDrivers,
    jobs: mockJobs,
    kpis: mockKPIs,

    assignJob: (jobId, driverId) => set((state) => ({
        jobs: state.jobs.map(job =>
            job.id === jobId ? { ...job, driverId, status: 'Assigned' } : job
        )
    })),

    updateJobStatus: (jobId, status) => set((state) => ({
        jobs: state.jobs.map(job =>
            job.id === jobId ? { ...job, status } : job
        )
    })),

    addJob: (job) => set((state) => ({
        jobs: [job, ...state.jobs],
        kpis: { ...state.kpis, scheduledToday: state.kpis.scheduledToday + 1 }
    })),

    updateDriverStatus: (driverId, status) => set((state) => ({
        drivers: state.drivers.map(driver =>
            driver.id === driverId ? { ...driver, status } : driver
        )
    }))
}));
