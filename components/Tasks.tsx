import React from 'react';
import { FlatList, Text, StyleSheet, View, Button } from 'react-native';
import { Task } from '../App';

type TasksProps = {
  tasks: Task[];
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
};

const Tasks: React.FC<TasksProps> = ({ tasks, toggleTask, removeTask }) => (
  <FlatList
    data={tasks}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
      <View style={styles.row}>
        <Text
          style={[styles.taskText, item.done && styles.taskDone]}
          onPress={() => toggleTask(item.id)}
        >
          {item.text}
        </Text>
        <Button title="Remove" onPress={() => removeTask(item.id)} />
      </View>
    )}
  />
);

export default Tasks;

const styles = StyleSheet.create({
  taskText: {
    fontSize: 20,
    margin: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: '#807979ff'
  },
});