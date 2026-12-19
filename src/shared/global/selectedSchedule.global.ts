import { create } from "zustand";
import { Schedule } from "../interfaces/schedule.interface";

export interface SelectedScheduleType {
    schedule: Schedule | null,
    setSelectedSchedule: (schedule: Schedule) => void,
    clearSelectedSchedule: () => void

}

export const useSelectedScheduleGlobal = create<SelectedScheduleType>((set) => ({
    schedule: null,
    setSelectedSchedule: (schedule) => set({ schedule }),
    clearSelectedSchedule: () => set({})
}));