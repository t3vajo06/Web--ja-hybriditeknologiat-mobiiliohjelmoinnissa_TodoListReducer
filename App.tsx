import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import AddTask from './components/AddTask';
import Tasks from './components/Tasks';
import useTodos from './hooks/useTodos';

export type Task = {
  id: number;
  text: string;
  done: boolean;
};

export default function App() {
  const [newTask, setNewTask] = useState<string>('');
  const { todos, add, remove, toggle } = useTodos([]);
  const addTask = () => {
    if (!newTask.trim()) return;
    add(newTask);
    setNewTask('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Todo list</Text>
      <AddTask newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      <Tasks tasks={todos} toggleTask={toggle} removeTask={remove} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 32,
    padding: 8,
  },
  text: {
    padding: 20,
    fontSize: 30,
    textAlign: 'center',
  },
});