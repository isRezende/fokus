import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../components/FokusButton";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/logoFokus.png')} />
      <View style={styles.inner}>
        <Text style={styles.title}>Otimize sua{'\n'}produtividade,{'\n'}
          <Text style={styles.bold}>mergulhe no que{'\n'}importa</Text>
        </Text>
        <Image source={require('../assets/images/telaInicial02.png')} />
        <FokusButton title='Quero Iniciar !' onPress={ () => router.navigate('/pomodoro')} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Projeto sem fins comerciais, feito por Guilherme Rezende</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  footer: {
    width: "80%"
  },
  footerText: {
    textAlign: "center",
    color: "#98A0A8",
    fontWeight: "bold",
    fontSize: 12.5
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40
  },
  title:{
    color: '#FFFF',
    textAlign: "center",
    fontSize: 26,
  },
  bold:{
    fontWeight: "bold"
  },
  inner:{
    gap: 16
  }
})