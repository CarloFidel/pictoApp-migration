import { ScheduleItem } from "@/shared/interfaces/schedule.interface"
import { FlatList, Image, View } from "react-native"

interface Props {
    schedulesItem: ScheduleItem[]
}

export const MyScheduleItems = ({ schedulesItem }: Props) => {

    
    return (
        <View className="items-start w-full justify-center">
            <FlatList
                horizontal
                data={schedulesItem}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => (<View className='w-4'></View>)}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => {
                    return (
                        <Image
                            source={{ uri: item.visualItem.url }}
                            accessibilityLabel={item.visualItem.word}
                            className="aspect-square w-20 rounded-2xl shadow-black/35 shadow-md will-change-variable"
                        />
                    )
                }}
                contentContainerClassName="py-2"
                nestedScrollEnabled
            />
        </View>
    )
}

