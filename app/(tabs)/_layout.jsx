import { Platform } from "react-native";
import { Tabs } from "expo-router";

import TabBar from "../../components/tabBar/TabBar";
import TabBarAndroid from "../../components/tabBar/TabBarAndroide";

const MyTabBar = Platform.OS === 'androide' ? TabBarAndroid : TabBar;

export default function TabsLayout() {
    return (
        <Tabs 
            tabBar={(props) => <MyTabBar {...props}/>}
            screenOptions={{ headerShown: false}}
        >
            <Tabs.Screen name="index"/>
            <Tabs.Screen name="stats"/>
            <Tabs.Screen name="profile"/>
        </Tabs>
    );
}