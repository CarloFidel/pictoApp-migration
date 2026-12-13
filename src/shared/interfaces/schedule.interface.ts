export interface Schedule {
    id: string;
    title: string;
    scheduleItems: ScheduleItem[];
}

export interface ScheduleItem {
    id: string;
    position: number;
    visualItem: VisualItem;
}

export interface VisualItem {
    id: string;
    url: string;
    type: string;
    word: string;
}
