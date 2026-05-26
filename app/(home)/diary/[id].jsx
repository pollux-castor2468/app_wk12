import {View, StyleSheet, Text} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import DiaryContent from '../../../components/DiaryContent';
import useThemeStore from '../../../store/useThemeStore.js';
import { white, orange, green } from '../../../colors/theme.js';

export default function Diary(){
    const {diaryID, title, date, content, count, photo} = useLocalSearchParams();

    //color
    const modes = useThemeStore((state) => state.modes);
    const mode = () => {
        if(modes === "white") { return white; }
        else if(modes === "orange") { return orange; }
        else if(modes === "green") { return green; }
    }

    return (
        <View style={[styles.header, {backgroundColor: mode().background}]}>
            <Stack.Screen options={{title: title,}} />

            {/* <Text style={styles.date}>{date}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.content}>{content}</Text>
            <Text style={styles.counter}>views: {count}</Text> */}
            <DiaryContent
                diaryID={diaryID} diaryTitle={title} diaryContent={content}
                diaryDate={date} count={count} diaryPhoto={photo} />
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        flex: 1,
        padding: 20,
    },
    // date: {
    //         fontSize: 15,
    //         color: '#333',
    //     },
    // title: {
    //     fontSize: 25,
    //     fontWeight: 700,
    //     marginBottom: 10,
    // },
    // content: {
    //     fontSize: 15,
    // },
    // counter: {
    //     marginTop: 30,
    //     fontSize: 10,
    //     color: '#333'
    // },
})