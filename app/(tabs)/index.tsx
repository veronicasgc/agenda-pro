import { View, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [totalClientes, setTotalClientes] = useState(0);
  const [totalAgendamentos, setTotalAgendamentos] = useState(0);

  useEffect(() => {
    async function carregarDados() {
      const clientes = await AsyncStorage.getItem("@clientes");

      const agendamentos = await AsyncStorage.getItem("@agendamentos");

      if (clientes) {
        setTotalClientes(JSON.parse(clientes).length);
      }

      if (agendamentos) {
        setTotalAgendamentos(JSON.parse(agendamentos).length);
      }
    }

    carregarDados();
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AgendaPro 📅</Text>

      <Text style={styles.subtitulo}>
        Organize seus clientes e compromissos
      </Text>
      <View style={styles.dashboard}>
        <View style={styles.infoCard}>
          <Text style={styles.numero}>{totalClientes}</Text>

          <Text style={styles.infoTexto}>Clientes</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.numero}>{totalAgendamentos}</Text>

          <Text style={styles.infoTexto}>Agendamentos</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>👥 Clientes</Text>

        <Text style={styles.cardTexto}>
          Cadastre e gerencie clientes facilmente.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>📅 Agenda</Text>

        <Text style={styles.cardTexto}>Organize horários e compromissos.</Text>
      </View>

      <Text style={styles.rodape}>Desenvolvido com React Native + Expo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
  },

  logo: {
    fontSize: 36,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitulo: {
    color: "#aaa",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 40,
  },

  card: {
    backgroundColor: "#1f1f1f",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  cardTitulo: {
    color: "#22c55e",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  cardTexto: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
  },

  rodape: {
    color: "#666",
    textAlign: "center",
    marginTop: 30,
    fontSize: 14,
  },
  dashboard: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  infoCard: {
    backgroundColor: "#1f1f1f",
    width: "48%",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },

  numero: {
    color: "#22c55e",
    fontSize: 32,
    fontWeight: "bold",
  },

  infoTexto: {
    color: "#fff",
    marginTop: 10,
    fontSize: 16,
  },
});
