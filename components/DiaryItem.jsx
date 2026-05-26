import React, {useState} from "react";
import {StyleSheet, Text, View, Pressable, Image} from 'react-native';
import {useRouter} from 'expo-router';
import useThemeStore from '../store/useThemeStore.js';
import { white, orange, green } from '../colors/theme.js';

export default function DiaryItem({diary}){
    const router = useRouter();
    const [count, setCount] = useState(1);

      //color
    const modes = useThemeStore((state) => state.modes);
    const mode = () => {
        if(modes === "white") { return white; }
        else if(modes === "orange") { return orange; }
        else if(modes === "green") { return green; }
    }

    return (
        <Pressable style={({pressed})=>({
                backgroundColor: pressed ? mode().pressed : mode().diaryItem,
                padding: 10,
                margin: 10,
                borderRadius: 20,
            })}
            onPress={() => { 
                setCount(count + 1);
                router.push({
                    pathname: `/diary/${diary.id}`,
                    params: {
                        diaryID: diary.id, title: diary.title, date: diary.date,
                        content: diary.content, count: count, photo: diary.photo,
                    }
                });
        }}>
            <View style={styles.container}>
                <Image source={require('../assets/img/41.png')} style={styles.rabbit} resizeMode="contain" />
                <Text style={styles.small}>diary{diary.id}</Text>
                <Text style={styles.date}>{diary.date}</Text>
                <Text style={styles.title} numberOfLines={1}>{diary.title}</Text>
                <Text style={styles.preview} numberOgLines={2}>{diary.content}</Text>
            </View>
        </Pressable>
    );
}

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            // backgroundColor: '#eef',
            padding: 10,
            marginBottom: 10,
            position: 'relative',
            overflow: 'visible',
        },
        small: {
            fontSize: 10,
            color: 'orange',
        },
        title: {
            fontSize: 18,
            color: 'black',
            marginBottom: 5,
        },
        date: {
            fontSize: 10,
            color: '#333',
        },
        preview: {
            fontsize: 15,
            color: '#122',
        },
        rabbit: {
            position: 'absolute',
            top: -20,
            right: -80,
            height: 60,
        },
    })
