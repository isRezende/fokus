import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../../components/FokusButton";
import { IconSave } from "../../components/Icons";
import TaskItem from "../../components/TaskItem";

export default function Tasks() {
    return (
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <Text style={styles.text}>Lista de Tarefas:</Text>
                <View style={styles.inner}>
                    <TaskItem completed={true} text='Estudar React' />
                    <TaskItem completed={false} text='Estudar React Native' />
                </View>
                <FokusButton title='Adicionar tarefa' icon={<IconSave />} outline onPress={() => router.navigate('/add-task')} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#021123",
        alignItems: 'center'
    },
    text: {
        textAlign: "center",
        color: "#FFF",
        fontSize: 26
    },
    inner: {
        gap: 8
    },
    wrapper:{
     gap: 40,
     width: '90%'
    }
})