import { StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';

export default function Header({length}) {
    return (
        <View style={styles.container}>
            {/* <Stack.Screen options = {{ title: `DIARY`, }} /> */}
            <Text style={styles.subtitle}>total of {length} dairies</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        paddingBottom: 10,
    },
    subtitle: {
        fontSize: 14,
        paddingLeft: 5,
        color: '#222'
    },
});