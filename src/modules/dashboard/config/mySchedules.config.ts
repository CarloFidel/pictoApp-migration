import { ComponentProps } from "react";
import { ActionButton } from "../presentation/components/ActionButton";

    const ACTIONS_SCHEDULE_CARD: ComponentProps<typeof ActionButton>['renderItems'] = [
        {
            action: 'play',
            icon: { ios: 'play.fill', android: 'play_circle_filled' }
        },
        {
            action: 'info',
            icon: { ios: 'info.circle.fill', android: 'info_i' }
        },
        {
            action: 'remove',
            icon: { ios: 'trash.fill', android: 'remove_circle' }
        },
    ]
