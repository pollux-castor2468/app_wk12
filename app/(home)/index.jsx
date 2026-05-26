import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import React, {useState} from 'react';
import Header from '../../components/Header.jsx';
import DiaryItem from '../../components/DiaryItem.jsx';
import useDiaryStore from '../../store/useDiaryStore.js';
import FabBotton from '../../components/FabBotton.jsx';
import useThemeStore from '../../store/useThemeStore.js';
import { white, orange, green } from '../../colors/theme.js';
import TaipeiWeather from '../../components/TaipeiWeather.jsx';



export default function DiaryListScreen() {
  // const [diaries] = useState(initDiaries);
  const diaries = useDiaryStore((state) => state.diaries);
  const createDiary = useDiaryStore((state) => state.createDiary);
  const router = useRouter();

  const handleCreatDiary = () => {
    const newDiary = createDiary();

    router.push({
      pathname: `/diary/${newDiary.id}`,
      params: {
        diaryID: newDiary.id, title: newDiary.title, date: newDiary.date,
        content: newDiary.content, count: 1
      }
    })
    console.log("+ bottom pressed");
  };

  //color -> theme 嘗試做一個主題選取功能?
  const modes = useThemeStore((state) => state.modes);
  const mode = () => {
    if(modes === "white") { return white; }
    else if(modes === "orange") { return orange; }
    else if(modes === "green") { return green; }
  }


  return (
      <View style={[styles.header, {backgroundColor: mode().background}]}>
        <TaipeiWeather />
        <Header length={diaries.length} />
        
        <Text style={styles.subtitle}>My diaries</Text>
          <FlatList
            data={diaries}
            renderItem={({item}) => <DiaryItem diary={item}/>}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

        <FabBotton onPress={handleCreatDiary} />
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
  subtitle: {
    marginTop: 10,
    fontSize: 20,
  },
  list: {
    flexDirection: 'column-reverse',
  },
});

