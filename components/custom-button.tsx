import { Pressable, Text } from "react-native";

type Props = {
    label: string;
    onPress:() => void;
}
export const CustomButton = ({label, onPress}:Props) => {
    return(
        <Pressable onPress={onPress} className="items-center justify-center w-full h-12 my-2 bg-white rounded-2xl">
            <Text className="text-lg font-bold text-blue-700">{label}</Text>
        </Pressable>
    );
}