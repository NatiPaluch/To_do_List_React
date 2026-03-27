import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import { useState } from 'react';

const nomesIniciais = [
  "Fazer uma lista",
  "Amo o Lucas",
];

export default function App() {
  var [nomes, setNomes] = useState(nomesIniciais);
  var [novoNome, setNovoNome] = useState('');
  // Estado para controlar quais itens estão concluídos
  var [concluidos, setConcluidos] = useState(new Array(nomesIniciais.length).fill(false));

  const adicionarNome = () => {
    if (novoNome.trim() !== '') {
      setNomes([...nomes, novoNome.trim()]);
      setConcluidos([...concluidos, false]); // novo item começa como não concluído
      setNovoNome('');
    }
  };

  const toggleConcluido = (index) => {
    const novoConcluidos = [...concluidos];
    novoConcluidos[index] = !novoConcluidos[index];
    setConcluidos(novoConcluidos);
  };

  return (
    <View style={styles.container}>
      {nomes.map((nome, index) => (
        <View key={index} style={styles.elemtentos}>
          <Pressable onPress={() => toggleConcluido(index)} style={styles.checkboxContainer}>
            <View style={[styles.checkbox, concluidos[index] && styles.checkboxChecked]}>
              {concluidos[index] && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.itens, concluidos[index] && styles.itemConcluido]}>
              {nome}
            </Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa"
          placeholderTextColor="#aaa"
          value={novoNome}
          onChangeText={setNovoNome}
          onSubmitEditing={adicionarNome}
        />
        <Pressable style={styles.botao} onPress={adicionarNome}>
          <Text style={styles.textoBotao}>ADD</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#d32f2f',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 20,
    width: '100%',
    paddingHorizontal: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#d32f2f',
  },
  elemtentos: {
    backgroundColor: '#d32f2f',
    borderRadius: 16,
    marginTop: 8,
    width: '90%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#fff',
  },
  checkmark: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itens: {
    color: '#f5f5f5',
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
  },
  itemConcluido: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 16,
    marginTop: 8,
  },
});