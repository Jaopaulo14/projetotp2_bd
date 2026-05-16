//import { Button } from "@react-navigation/elements";
import { supabase } from "@/services/supabase";
import { Aluno } from "../tipo/aluno";
import { GetAlunos, AddAluno, DeleteAluno } from "../services/alunoServices";
import { StatusBar } from "expo-status-bar";
import react, { useEffect, useState } from "react";
import { StyleSheet, Text, Touchable, TextInput, TouchableOpacity, View,Button,ScrollView} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function App() {

  const [newNome, setNewNome] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [alunos, setAlunos] = useState<Aluno[]>([]);


  const fetchAlunos = async () => { 

    try{
      const data = await GetAlunos();
      setAlunos(data || []);
    } catch (error) {
      console.error("Erro ao buscar alunos:", error);
    }
  };

  const handleAddAluno = async (nome: string, CPF: string, email: string) => {
    
    try {
      const data = await AddAluno(nome, CPF, email);
      fetchAlunos();
    } catch (error) {
      console.error("Erro ao adicionar aluno:", error);
    }
   
  };
  const handleDeleteAluno = async (id : number) => {
    try {
      const data = await DeleteAluno(id);
      fetchAlunos();
    } catch (error) {
      console.error("Erro ao excluir aluno:", error);
    }
  };


  useEffect(() => {fetchAlunos();
  }, []);

  return (
  <SafeAreaView style={styles.container}>
    <Text>Adicione um novo Aluno</Text>
    
    <View style = {styles.inputContainer}>
      <TextInput 
        style = {styles.input} placeholder="Nome do Aluno"
        onChangeText={(text) => setNewNome(text)}
        value= {newNome}
      />
      <TextInput
        style = {styles.input} placeholder="CPF"
        onChangeText={(text) => setNewCpf(text)}
        value= {newCpf}
      />
      <TextInput 
        style = {styles.input} placeholder="Email"
        onChangeText={(text) => setNewEmail(text)}
        value= {newEmail}
      />
      <TouchableOpacity style={styles.button} 
        onPress={() => handleAddAluno(newNome,newCpf,newEmail)}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
    <Text>Lista de Alunos:</Text>
    <ScrollView>
      {alunos.map((alunos,index) => (
        <View key={index} style={styles.Name}>
          <Text style={styles.textName}>{alunos.nome}</Text>
          <Button title="Excluir" onPress={() => handleDeleteAluno(alunos.id)} />
        </View>
      ))}
    </ScrollView>
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F5F5",
  },
  title: {
    fontSize: 20,
    marginBottom: 5,
    color: "#333",
  },
  inputContainer: {
    flexDirection: "column",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    padding: 10,
    fontSize: 18,
    borderRadius: 5,
    marginRight: 10,
  },
  button:{
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    textAlign: "center",
  },
  Name: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textName: {
    flex: 1,
    fontSize: 18,
  }
});