import { KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { IconSave } from "../../components/Icons";

export default function AddTask() {
    return (
        <KeyboardAvoidingView style={styles.container}>
            <Text style={styles.text}>Adicionar Tarefas</Text>
            <View style={styles.inner}>
                <Text style={styles.innerText2}>Em que você está trabalhando?</Text>
                <TextInput numberOfLines={10} multiline={true} style={styles.input} />
                <View style={styles.actions}>
                    <Pressable style={styles.button}>
                        <IconSave />
                        <Text>Salvar</Text>
                    </Pressable>
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#021123",
        alignItems: "center",
        gap: 16
    },
    text: {
        color: "#FFF",
        textAlign: "center",
        fontSize: 26
    },
    inner: {
        backgroundColor: '#98a0a8',
        width: "90%",
        borderRadius: 8,
        padding: 16,
        gap: 32
    },
    innerText2: {
        color: "#021123",
        fontSize: 18,
        fontWeight: "600"
    },
    input: {
        backgroundColor: "#FFF",
        borderRadius: 8,
        padding: 16,
        height: '150'
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    actions:{
        flexDirection: "row",
        justifyContent: "flex-end"
    }
})