import React, {useState} from "react";
import { StyleSheet, Text, View, TextInput, Pressable, Keyboard, Button, Image, TouchableOpacity, } from "react-native";
import useDiaryStore from "../store/useDiaryStore";
import {pickImage} from "../utils/photoHander";
import useThemeStore from '../store/useThemeStore.js';
import { white, orange, green } from '../colors/theme.js';


export default function DiaryContent({diaryID, diaryTitle, diaryContent, diaryDate, count, diaryPhoto}){
    const updateDiary = useDiaryStore((state) => state.updateDiary);
    const [title, setTitle] = useState(diaryTitle);
    const [content, setContet] = useState(diaryContent);
    const [date, setDate] = useState(diaryDate);
    const [photo, setPhoto] = useState(diaryPhoto);

    const handleSave = () => {
        if(diaryID) {
            updateDiary(diaryID, title, content, date, photo);
        }
        console.log("Saved: ", title, content, date);
    };

    const handleSelectPhoto = async () => {
        const base64String = await pickImage();
        setPhoto(base64String);
    };

    //color
    const modes = useThemeStore((state) => state.modes);
    const mode = () => {
        if(modes === "white") { return white; }
        else if(modes === "orange") { return orange; }
        else if(modes === "green") { return green; }
    }

    return(
        <Pressable onPress={Keyboard.dismiss} style={{flex: 1}}>
            <View style={styles.container}>
                <TextInput style={styles.header}
                    value={title} onChangeText={setTitle}
                    placeholder="Please enter the title..." 
                    placeholderTextColor="#999"
                    multiline onBlur={handleSave} />

                <TextInput style={styles.date}
                    value={date} onChangeText={setDate}
                    placeholder="xxxx.xx.xx xx:xx"
                    placeholderTextColor="#999"
                    onBlur={handleSave} /> 
                {/* <Text style={styles.date}>{diaryDate}</Text> */}
                <Text style={styles.counter}>views {count}</Text>

                <View style={styles.editContent}>
                    <TextInput style={styles.contents}
                        value={content} onChangeText={setContet}
                        placeholder="content..." 
                        placeholderTextColor="#999"
                        multiline /*autoFocus*/ onBlur={handleSave} />
                </View>

                {/* <Button title="select photo" onPress={handleSelectPhoto} style={styles.imgButton} /> */}
                <TouchableOpacity style={styles.imgButton}  onPress={handleSelectPhoto} activeOpacity={0.8} >
                        <Text style={styles.buttonContent}>select photo</Text>
                    </TouchableOpacity>
                {photo && (
                    <Image source={{uri: photo}} style={styles.img} />
                )}

                <TouchableOpacity style={styles.saveButton}  onPress={handleSave} activeOpacity={0.8} >
                        <Text style={styles.buttonContent}>save</Text>
                    </TouchableOpacity>

            </View>
        </Pressable>
        
    );
    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 30,
        // padding: 20,
    },
    header: {
        fontSize: 25,
        fontWeight: 700,
        marginBottom: 5,
    },
    date: {
        fontSize: 15,
        color: '#333',
        marginBottom: 15,
    },
    editContent: {
        marginBottom: 100,
    },
    contents: {
        // height: '100%',
        // width: '100%',
        fontSize: 15,
        borderColor: '#aaa'
    },
    counter: {
        marginBottom: 10,
        // marginLeft: 100,
        fontSize: 10,
        color: '#333',
        position: 'absolute',
        top: 10,
        left: 5,
    },
    imgButton: {
        backgroundColor: '#7af',
        alignItems: 'center',
        width: 110,
        borderRadius: 10,
        position: 'absolute',
        top: 0,
        right: 80,
    },
    buttonContent: {
        color: '#333',
        padding: 5,
        fontWeight: '600',
    },
    img: {
        width: '100%',
        height: 200,
        position: 'absolute',
        bottom: 50,
    },
    saveButton: {
        backgroundColor: 'rgb(255, 206, 115)',
        alignItems: 'center',
        width: 60,
        borderRadius: 10,
        position: 'absolute',
        top: 0,
        right: 10,
    },
});