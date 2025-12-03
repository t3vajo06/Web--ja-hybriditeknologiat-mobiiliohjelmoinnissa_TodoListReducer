import { View, TextInput, Button, StyleSheet } from 'react-native';
import React from 'react';

type AddTaskProps = {
  newTask: string;
  setNewTask: (text: string) => void;
  addTask: () => void;
};

const AddTask: React.FC<AddTaskProps> = ({ newTask, setNewTask, addTask }) => (
  <View style={styles.inputRow}>
    <TextInput
      placeholder="Add a new task"
      value={newTask}
      onChangeText={setNewTask}
      style={styles.input}
      onSubmitEditing={addTask}
    />
    <View style={styles.button}>
      <Button title="Add" onPress={addTask} />
    </View>
  </View>
);

export default AddTask;

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 4
  },
  input: {
    width: '50%',
    borderWidth: 1,
    borderColor: '#333',
    marginRight: 50,
  },
  button: {
    width: 78,
  },
});