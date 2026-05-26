import { Tabs } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabLayout() {
    return(
        <Tabs>
            <Tabs.Screen name="(home)"options={{ 
                title: 'Diary', headerShown: false,
                tabBarIcon: ({focused}) => (<Ionicons name="home" size={24} color={focused ? 'black' : 'gray'} />) }} />

            <Tabs.Screen name="(chat)" options={{ title: 'Chat',
                tabBarIcon: ({focused}) => (<Ionicons name="balloon" size={24} color={focused ? 'black' : 'gray'} />) } }  />

            <Tabs.Screen name="(setting)" options={{title: 'Setting',
                tabBarIcon: ({focused}) => (<Ionicons name="cafe" size={24} color={focused ? 'black' : 'gray'} />) }} />
        </Tabs>
    );
}