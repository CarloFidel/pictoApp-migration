import { MyScheduleContract } from "@/modules/dashboard/service/contracts/mySchedules.contract";

const SCHEDULE_TITLES = [
    "Morning routine",
    "Schoole off",
    "After school",
    "Evening routine",
    "Breakfast",
    "Getting ready",
    "homework time",
    "play time",
    "bedtime routine",
    "weekend activities",
];

const VISUAL_ITEM_WORDS = [
    "brush teeth",
    "get dressed",
    "eat breakfast",
    "pack backpack",
    "put on shoes",
    "leave home",
    "wash hands",
    "read a book",
    "clean up",
    "go to bed",
];

export const MY_SCHEDULES_MOCK_RESPONSE: MyScheduleContract = {
    schedule: SCHEDULE_TITLES.map((title, scheduleIndex) => {
        const scheduleId = `schedule-${scheduleIndex + 1}`;

        return {
            id: scheduleId,
            title,
            scheduleItems: VISUAL_ITEM_WORDS.map((word, itemIndex) => ({
                id: `${scheduleId}-item-${itemIndex + 1}`,
                position: itemIndex + 1,
                schedule: {
                    id: scheduleId,
                    title,
                },
                visualItem: {
                    id: `${scheduleId}-visual-${itemIndex + 1}`,
                    url: `https://picsum.photos/seed/${scheduleId}-${itemIndex + 1}/256/256`,
                    type: "photo",
                    word,
                    schedule: {
                        id: scheduleId,
                        title,
                    },
                },
            })),
        };
    }),
    userData: {
        id: "mock-user-id",
        name: "Test",
        lastName: "User",
        email: "test@example.com",
        roles: ["user"],
    },
};
