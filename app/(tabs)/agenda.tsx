import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function Agenda() {
  const [horario, setHorario] = useState("");
  const [compromisso, setCompromisso] = useState("");

  const [agendamentos, setAgendamentos] = useState<
    { horario: string; compromisso: string }[]
  >([]);

  async function salvarAgendamentos(lista: any) {
    await AsyncStorage.setItem("@agendamentos", JSON.stringify(lista));
  }

  function adicionarAgendamento() {
    if (horario === "" || compromisso === "") {
      alert("Preencha todos os campos!");
      return;
    }

    const novoAgendamento = {
      horario,
      compromisso,
    };

    const novaLista = [...agendamentos, novoAgendamento];

    setAgendamentos(novaLista);

    salvarAgendamentos(novaLista);

    setHorario("");
    setCompromisso("");
  }

  function removerAgendamento(index: number) {
    if (confirm("Deseja remover este agendamento?")) {
      const novaLista = agendamentos.filter((_, i) => i !== index);

      setAgendamentos(novaLista);

      salvarAgendamentos(novaLista);
    }
  }

  useEffect(() => {
    async function carregarAgendamentos() {
      const dados = await AsyncStorage.getItem("@agendamentos");

      if (dados) {
        setAgendamentos(JSON.parse(dados));
      }
    }

    carregarAgendamentos();
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Agenda 📅</Text>

      <TextInput
        style={styles.input}
        placeholder="Horário"
        placeholderTextColor="#999"
        value={horario}
        onChangeText={setHorario}
      />

      <TextInput
        style={styles.input}
        placeholder="Compromisso"
        placeholderTextColor="#999"
        value={compromisso}
        onChangeText={setCompromisso}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarAgendamento}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={agendamentos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => removerAgendamento(index)}
          >
            <View style={styles.linhaHorario}>
              <Text style={styles.icone}>⏰</Text>

              <Text style={styles.horario}>{item.horario}</Text>
            </View>

            <Text style={styles.compromisso}>{item.compromisso}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#1f1f1f",
    color: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  botao: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#1f1f1f",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: "#22c55e",
  },

  horario: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "bold",
  },

  compromisso: {
    color: "#fff",
    fontSize: 17,
    marginTop: 8,
    lineHeight: 24,
  },
  linhaHorario: {
    flexDirection: "row",
    alignItems: "center",
  },

  icone: {
    fontSize: 20,
    marginRight: 8,
  },
});
