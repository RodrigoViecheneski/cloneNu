import Icon from '@expo/vector-icons/FontAwesome6';
import { Pressable } from "react-native";

type Props = {
    icon: string;
    onPress: () => void;
}

export const ButtonIcon = ({icon, onPress}: Props) => {
    return(
        <Pressable onPress={onPress} className="items-center justify-center rounded-full size-14">
            <Icon name={icon} size={18} color="white" />    
        </Pressable>
    );   
}