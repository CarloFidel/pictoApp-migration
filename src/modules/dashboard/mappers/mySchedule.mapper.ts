import { Schedule } from "@/shared/interfaces/schedule.interface";
import { MyScheduleContract } from "../service/contracts/mySchedules.contract";


export const mapMySchedules = (schedulesResponse: MyScheduleContract): Schedule[] => {

    const SCHEDULES_TO_MAP = schedulesResponse.schedule

    return SCHEDULES_TO_MAP.map((schedule) => ({
        id: schedule.id,
        title: schedule.title,
        scheduleItems: schedule.scheduleItems.map((item) => ({
            id: item.id,
            position: item.position,
            visualItem: {
                id: item.visualItem.id,
                url: item.visualItem.url,
                type: item.visualItem.type,
                word: item.visualItem.word,

            }
        }))


    })
    );
};