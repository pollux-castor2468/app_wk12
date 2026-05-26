import { Stack } from "expo-router";
import { StatusBar } from "react-native";

export default function RootLayout(){
    return (
        <>
          <Stack>        
            <Stack.Screen name="index" options={{ title: "Diary", }} />
            <Stack.Screen name="diary/[id]" />
          </Stack>
          <StatusBar style="auto" />
        </>
    );
}