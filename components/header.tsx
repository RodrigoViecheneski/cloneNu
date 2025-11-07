import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ButtonIcon } from "./button-icon";
import { ProfileIcon } from "./profile-icon";


export const Header = () => {
    
    return (
        <SafeAreaView className="text-white bg-nubank">
            <View className="flex-row justify-between px-4">
                <ProfileIcon />
                <View className="flex-row">
                    <ButtonIcon icon="eye-slash" onPress={() =>{}}/> 
                    <ButtonIcon icon="circle-question" onPress={() =>{}}/>  
                    <ButtonIcon icon="message" onPress={() =>{}}/>        
                </View>
            </View>
            <View className="px-4 py-7">
                <Text className="text-xl font-bold text-white">Olá, Gabriela</Text>
            </View>
        </SafeAreaView>
    );
}