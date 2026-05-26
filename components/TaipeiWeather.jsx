import { StyleSheet, Text, View } from 'react-native';
import React, {useEffect, useState} from 'react';
import { fetchTaipeiWxSnapshot } from "../services/cwbWeatherService";

export default function TaipeiWeather() {
    //先取得天氣
    const [weather, setWeather] = useState(null);

    // const getWeather = async() => {
    //     try {
    //         const weatherAtCreate = await fetchTaipeiWxSnapshot();
    //         setWeather(weatherAtCreate);
    //     }catch(error) {
    //         console.log(error);
    //     }
    // }

    useEffect(() => {
        async function loadWeather() {
            try {
                const weatherAtCreate = await fetchTaipeiWxSnapshot();
                setWeather(weatherAtCreate);
            } catch (error) {
                console.log(error);
            }
        }
        loadWeather();
    }, []);

    return (
        <View style={styles.container}>
            {/* <Text>weather</Text> */}
            {weather?.condition ? (
                <Text style={styles.subtitle}>{weather.condition}   {weather.value}°C</Text>
            ) : null }
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        paddingLeft: 5,
    },
    subtitle: {
        fontSize: 14,
        // paddingLeft: 5,
        color: '#222'
    },
});