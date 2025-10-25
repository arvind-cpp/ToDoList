import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const ToDoItem = ({ item, onDelete }: { item: string; onDelete: () => void }) => {
  return (
    <View style={styles.todoItem}>
      <Text style={styles.todoText}>{item}</Text>
      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.deleteButton}>❌</Text>
      </TouchableOpacity>
    </View>
  );
};

const App = () => {
  const [tasks, setTasks] = useState<string[]>([]);
  const [text, setText] = useState('');

 
  const addTask = () => {
    if (text.trim().length === 0) return;
    setTasks([...tasks, text]);
    setText('');
  };


  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📝 Simple To-Do List</Text>

      {/* Input + Add Button */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a new task..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <ToDoItem item={item} onDelete={() => deleteTask(index)} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet — add one above 👆</Text>
        }
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007bff',
    marginLeft: 10,
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  todoItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  todoText: {
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    fontSize: 18,
    color: '#ff3b30',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
  },
});

export default App;
