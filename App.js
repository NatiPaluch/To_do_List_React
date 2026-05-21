import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from './constants/theme';

const STORAGE_KEY = '@todo_list_data';

export default function App() {
  const [task, setTask] = useState('');
  const [taskList, setTaskList] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false); // evita salvar antes de carregar

  // CARREGAR dados ao iniciar
  useEffect(() => {
    loadTasks();
  }, []);

  // SALVAR dados sempre que a lista mudar — só após o carregamento inicial
  useEffect(() => {
    if (isLoaded) {
      saveTasks(taskList);
    }
  }, [taskList, isLoaded]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTasks !== null) {
        setTaskList(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error);
    } finally {
      setIsLoaded(true); // libera o save só depois de carregar
    }
  };

  const saveTasks = async (tasks) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Erro ao salvar tarefas:', error);
    }
  };

  const addTask = () => {
    if (task.trim() === '') return;
    const newTask = {
      id: Date.now().toString(),
      text: task.trim(),
      completed: false,
    };
    setTaskList([...taskList, newTask]);
    setTask('');
    Keyboard.dismiss();
  };

  const toggleTask = (id) => {
    setTaskList(taskList.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteTask = (id) => {
    setTaskList(taskList.filter(item => item.id !== id));
  };

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
        <Text style={styles.loadingText}>Carregando tarefas...</Text>
      </View>
    );
  }

  const completedCount = taskList.filter(t => t.completed).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
        {taskList.length > 0 && (
          <Text style={styles.subtitle}>
            {completedCount} de {taskList.length} concluída{taskList.length !== 1 ? 's' : ''}
          </Text>
        )}
      </View>

      {taskList.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="clipboard-outline" size={56} color="#CCC" />
          <Text style={styles.emptyText}>Nenhuma tarefa ainda</Text>
          <Text style={styles.emptySubtext}>Adicione uma tarefa abaixo!</Text>
        </View>
      ) : (
        <FlatList
          data={taskList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.taskContainer}>
              <TouchableOpacity
                onPress={() => toggleTask(item.id)}
                style={styles.taskTextContainer}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.completed ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={item.completed ? '#4CAF50' : '#555'}
                />
                <Text style={[styles.taskText, item.completed && styles.completedText]}>
                  {item.text}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => deleteTask(item.id)}
                activeOpacity={0.7}
                style={styles.deleteButton}
              >
                <Ionicons name="trash-outline" size={22} color="#FF5252" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputWrapper}
      >
        <TextInput
          style={styles.input}
          placeholder="Escreva uma tarefa..."
          placeholderTextColor="#AAA"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity onPress={addTask} activeOpacity={0.8}>
          <View style={styles.addWrapper}>
            <Ionicons name="add" size={30} color="white" />
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#888',
    fontSize: 15,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.tint,
    marginTop: 4,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 120,
    gap: 8,
  },
  emptyText: {
    fontSize: 17,
    color: '#AAA',
    fontWeight: '500',
    marginTop: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#CCC',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  taskContainer: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  taskTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#AAA',
  },
  deleteButton: {
    padding: 4,
  },
  inputWrapper: {
    position: 'absolute',
    bottom: 30,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderRadius: 25,
    width: '80%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    fontSize: 15,
    color: '#333',
  },
  addWrapper: {
    width: 55,
    height: 55,
    backgroundColor: Colors.light.tint,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: Colors.light.tint,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
  },
});