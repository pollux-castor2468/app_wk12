import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import React, {useState} from 'react';
import Header from '../../components/Header.jsx';
import useThemeStore from '../../store/useThemeStore.js';
import { white, orange, green } from '../../colors/theme.js';


export default function DiaryListScreen() {
    
    const modes = useThemeStore((state) => state.modes);
    const updateTheme = useThemeStore((state) => state.updateTheme);
    // const updateThemes = useThemeStore((state) => state.updateThemes);
    const [mode, setMode] = useState(white);

    const updateMode = (set1, set2) => {
      updateTheme(set1);
      setMode(set2);
      // updateThemes(set2);
    }

    return (
      <View style={[styles.header, {backgroundColor: mode.background}]}>

        <View style={{backgroundColor: mode.background}}>
            {/* <Text>theme: {mode}</Text> */}
            <Text>theme: {modes}</Text>
        </View>

        <Pressable
            style={({
                backgroundColor: white.diaryItem,
                padding: 10,
                margin: 10,
            })}
            onPress={() => { 
                // setMode("white");
                // updateTheme(white);
                updateMode("white", white);
            }}>
            <View>
                <Text>white</Text>
            </View>
        </Pressable>

        <Pressable
            style={({
                backgroundColor: orange.diaryItem,
                padding: 10,
                margin: 10,
            })}
            onPress={() => { 
                // setMode("orange");
                // updateTheme(orange);
                updateMode("orange", orange);
            }}>
            <View>
                <Text>orange</Text>
            </View>
        </Pressable>

        <Pressable
            style={({
                backgroundColor: green.diaryItem,
                padding: 10,
                margin: 10,
            })}
            onPress={() => { 
                // setMode("orange");
                // updateTheme("orange");
                updateMode("green", green);
            }}>
            <View>
                <Text>green</Text>
            </View>
        </Pressable>

      </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    padding: 10,
    paddingLeft: 15,
    // paddingBottom: 600,
    // backgroundColor: '#eee',
  },

});