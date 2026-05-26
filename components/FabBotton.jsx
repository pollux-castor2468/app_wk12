import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function FabBotton ({onPress}) {
    return(
        <TouchableOpacity
            style={styles.bottom}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={styles.content}>+</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    bottom: {
        backgroundColor: '#ffee00',
        position: 'absolute',
        right: 20,
        bottom: 50,
        borderRadius: 50,
        width: 50,
        height: 50,
        // alignContent: 'center',
        alignItems: 'center',
    },
    content: {
        fontWeight: '700',
        fontSize: 30,
        paddingTop: 3,
    },
})