import { Pressable, StyleSheet, Text, View } from "react-native"
import { IconCheck, IconDelete, IconEdit } from "../Icons"

const TaskItem = ({ completed, text, onToggle, onPressEdit, onPressDelete }) => {

    const cardStyles = [styles.card]

    if(completed){
        cardStyles.push(styles.cardCompleted)
    }
    return (
        <View style={cardStyles}>
            <Pressable onPress={onToggle}>
                <IconCheck checked={completed} />
            </Pressable>
            <Text style={styles.text}>
                {text}
            </Text>
            <Pressable onPress={onPressEdit}>
                <IconEdit />
            </Pressable>
            <Pressable onPress={onPressDelete}>
                <IconDelete />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        flexDirection: "row",
        backgroundColor: '#98a0a8',
        alignItems:'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 8,
        gap: 8
    },
    text:{
        flex: 1,
        color: '#021123',
        fontSize: 18,
        fontWeight: "bold"
    },
    cardCompleted:{
        backgroundColor: '#0F725C'
    }
})
export default TaskItem