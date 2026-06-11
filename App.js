import React, { useState, useEffect } from "react";
import {StyleSheet,Text,View,TextInput,Button,FlatList,Alert,
} from "react-native";

const API_URL = "http://10.58.3.108:3000/api/tasks";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState("");
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    buscarDados();
  }, []);

  function buscarDados() {
    fetch(API_URL)
      .then((resposta) => resposta.json())
      .then((dados) => setTarefas(dados))
      .catch((erro) => console.log("Erro de conexão"));
  }

  function salvar() {
    if (texto === "") return;

    if (idEditando !== null) {
      // EDITAR
      fetch(API_URL + "/" + idEditando, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: texto }),
      }).then(() => {
        setIdEditando(null);
        setTexto("");
        buscarDados();
      });
    } else {
      // CADASTRAR
      fetch(API_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: texto }), // Garante que a chave bate com 'req.body.title'
      }).then(() => {
        setTexto("");
        buscarDados();
      });
    }
  }

  function deletar(id) {
    fetch(API_URL + "/" + id, {
      method: "DELETE",
    }).then(() => {
      buscarDados();
    });
  }

  function prepararEdicao(tarefa) {
    setTexto(tarefa.title);
    setIdEditando(tarefa.id);
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Meu App de Tarefas</Text>

      <TextInput
        style={styles.campoTexto}
        placeholder="Escreva a tarefa aqui..."
        value={texto}
        onChangeText={setTexto}
      />
      <Button
        title={idEditando !== null ? "Salvar Alteração" : "Adicionar Tarefa"}
        onPress={salvar}
      />

      <View style={{ height: 20 }} />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.linha}>
            <Text style={{ flex: 1 }}>{item.title}</Text>
            <View style={{ flexDirection: "row" }}>
              <Button
                title="Editar"
                onPress={() => prepararEdicao(item)}
                color="orange"
              />
              <Button title="X" onPress={() => deletar(item.id)} color="red" />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  campoTexto: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
