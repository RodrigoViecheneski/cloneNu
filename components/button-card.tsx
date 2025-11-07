import Icon from '@expo/vector-icons/FontAwesome6';
import { ReactNode } from 'react';
import { Pressable, Text, View } from "react-native";

type Props = {
    title: string;
    onPress: () => void;
    children: ReactNode;
}

export const ButtonCard = ({title, onPress, children}: Props) => {
    return(
        <Pressable onPress={onPress} className='px-4 py-6'>
            <View className='flex-row items-center justify-between mb-4' >
                <Text className='text-2xl font-bold'>{title}</Text>
                <View className='mr-3'>
                    <Icon name="chevron-right" size={16} color="black"/>
                </View>
            </View>
            {children}
        </Pressable>
    );
}