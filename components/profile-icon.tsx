import Icon from '@expo/vector-icons/FontAwesome6';
import { Pressable } from "react-native";
export const ProfileIcon = () => {
    return(
        <Pressable onPress={() => {}} className="items-center justify-center rounded-full size-14 bg-white/40">
            <Icon name="user" size={18} color="white" />    
        </Pressable>
    );   
}