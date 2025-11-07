import Icon from '@expo/vector-icons/FontAwesome6';
import { Pressable, Text, View } from "react-native";

type Props = {
    icon: string;
    label: string;
    onPress: () => void;
    badge?: string;
}

export const ButtonAction = ({ icon, label, onPress, badge}: Props) => {
    return (
        <Pressable onPress={onPress} className='w-24 mx-2'>
            <View className='items-center justify-center bg-gray-100 rounded-full size-24'>
                <Icon name={icon} size={24} color="black"/>
            </View>
            {badge &&
                <View className='items-center justify-center h-6 -mt-6 rounded bg-nubank'>
                    <Text className='font-semibold text-center text-white'>{badge}</Text>
                </View>
            }
            <Text className='mt-4 font-semibold text-center text-md'>{label}</Text>
        </Pressable>
    );
}