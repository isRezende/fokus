import { useRef, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../components/ActionButton";
import { FokusButton } from "../components/FokusButton";
import { IconPause, IconPlay } from "../components/Icons";
import { Timer } from "../components/Timer";


const pomodoro = [
  {
    id: "focus",
    initialValue: 25 * 60,
    image: require('../assets/images/foco.png'),
    display: 'Foco'
  },
  {
    id: "short",
    initialValue: 5 * 60,
    image: require('../assets/images/descansoCurto.png'),
    display: 'Pausa curta'
  },
  {
    id: "long",
    initialValue: 15 * 60,
    image: require('../assets/images/descansoLongo.png'),
    display: 'Pausa longa'
  },
]

export default function Pomodoro() {

  const [timerType, setTimerType] = useState(pomodoro[0])
  const timerRef = useRef(null)
  const [timerRunning, setTimerRunning] = useState(false)
  const [seconds, setSeconds] = useState(pomodoro[0].initialValue)

  const clear = () => {
    if (timerRef.current != null) {
      clearInterval(timerRef.current)
      timerRef.current = null
      setTimerRunning(false)
    }
  }

  const toggleTimer = () => {
    if (timerRef.current) {
      clear()
      return
    }
    setTimerRunning(true)
    const id = setInterval(() => {
      setSeconds(oldSate => {
        if(oldSate == 0){
          clear()
          return timerType.initialValue
        }
          return oldSate -1 })
    }, 1000)

    timerRef.current = id
  }

  const toggleTimerType = (newTimerType) => {
    setTimerType(newTimerType)
    setSeconds(newTimerType.initialValue)
    clear()
  }

  return (
    <View style={styles.container}>
      <Image source={timerType.image} />
      <View style={styles.actions}>

        <View style={styles.context}>
          {pomodoro.map(p => (
            <ActionButton
              key={p.id}
              active={timerType.id === p.id}
              onPress={() => toggleTimerType(p)}
              display={p.display}
            />
          ))}
        </View>
        <Timer totalSeconds={seconds} />
        <FokusButton
          title={timerRunning ? 'Pausar' : 'Começar'}
          icon={timerRunning ? <IconPause/> : <IconPlay/>}
          onPress={toggleTimer} />

      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Projeto sem fins comerciais, feito por Guilherme Rezende</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40
  },
  actions: {
    padding: 24,
    backgroundColor: "#14448080",
    width: "80%",
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#144480",
    gap: 32
  },
  footer: {
    width: "80%"
  },
  footerText: {
    textAlign: "center",
    color: "#98A0A8",
    fontWeight: "bold",
    fontSize: 12.5
  },
  context: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center"
  },

})
