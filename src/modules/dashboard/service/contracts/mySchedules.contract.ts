export interface MyScheduleContract {
    schedule: Schedule[];
    userData: UserData;
}

export interface Schedule {
    id: string;
    title: string;
    scheduleItems: ScheduleItem[];
}

export interface ScheduleItem {
    id: string;
    position: number;
    schedule: {
        id: string;
        title: string;
    }
    visualItem: VisualItem;
}

export interface VisualItem {
    id: string;
    url: string;
    type: string;
    word: string;
    schedule: {
        id: string;
        title: string;
    }
}

export interface UserData {
    id: string;
    name: string;
    lastName: string;
    email: string;
    roles: string[];
}
