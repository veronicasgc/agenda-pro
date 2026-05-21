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

export default function Clientes() {
  const [nomeCliente, setNomeCliente] = useState("");
  const [clientes, setClientes] = useState<string[]>([]);

  async function salvarClientes(lista: string[]) {
    console.log("SALVANDO:", lista);

    await AsyncStorage.setItem("@clientes", JSON.stringify(lista));
  }

  useEffect(() => {
    async function carregarClientes() {
      const dados = await AsyncStorage.getItem("@clientes");

      console.log("DADOS:", dados);

      if (dados) {
        setClientes(JSON.parse(dados));
      }
    }

    carregarClientes();
  }, []);

  function cadastrarCliente() {
    if (nomeCliente === "") {
      alert("Digite um nome!");
      return;
    }

    const novaLista = [...clientes, nomeCliente];

    setClientes(novaLista);

    salvarClientes(novaLista);

    setNomeCliente("");
  }

  function removerCliente(nome: string) {
    if (confirm(`Deseja remover ${nome}?`)) {
      const novaLista = clientes.filter((cliente) => cliente !== nome);

      setClientes(novaLista);

      salvarClientes(novaLista);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Clientes 👥</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do cliente"
        placeholderTextColor="#999"
        value={nomeCliente}
        onChangeText={setNomeCliente}
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrarCliente}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <FlatList
        data={clientes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardCliente}
            onPress={() => removerCliente(item)}
          >
            <Text style={styles.nomeCliente}>{item}</Text>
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
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    marginTop: 50,
  },

  input: {
    backgroundColor: "#1f1f1f",
    color: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },

  botao: {
    backgroundColor: "#4f46e5",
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

  cardCliente: {
    backgroundColor: "#1f1f1f",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  nomeCliente: {
    color: "#fff",
    fontSize: 18,
  },
});
