import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

const useTodoStore = create(persist(
  (set, get) => ({
    todos: [],
    addTodo: (title) => {
      const exists = get().todos.find(t => t.title.toLowerCase() === title.toLowerCase());
      if (exists) return false;
      const newTodo = { id: uuidv4(), title, items: [] };
      set({ todos: [...get().todos, newTodo] });
      return true;
    },
    

    deleteTodo: (id) => {
      const todos = get().todos.filter(todo => todo.id !== id);
      set({ todos });
    },

    addItem: (todoId, itemName) => {
      const todos = get().todos.map(todo => {
        if (todo.id === todoId) {
          const exists = todo.items.find(i => i.name.toLowerCase() === itemName.toLowerCase());
          if (exists) return todo;
          todo.items.push({ id: uuidv4(), name: itemName, checked: false });
        }
        return todo;
      });
      set({ todos });
    },

    toggleItem: (todoId, itemId) => {
      const todos = get().todos.map(todo => {
        if (todo.id === todoId) {
          todo.items = todo.items.map(i =>
            i.id === itemId ? { ...i, checked: !i.checked } : i
          );
        }
        return todo;
      });
      set({ todos });
    },

    deleteItem: (todoId, itemId) => {
      const todos = get().todos.map(todo => {
        if (todo.id === todoId) {
          todo.items = todo.items.filter(i => i.id !== itemId);
        }
        return todo;
      });
      set({ todos });
    },

    editItem: (todoId, itemId, newName) => {
      const todos = get().todos.map(todo => {
        if (todo.id === todoId) {
          const exists = todo.items.find(i => i.name.toLowerCase() === newName.toLowerCase());
          if (exists) return todo;
          todo.items = todo.items.map(i =>
            i.id === itemId ? { ...i, name: newName } : i
          );
        }
        return todo;
      });
      set({ todos });
    },

    editTodoTitle: (todoId, newTitle) => {
      const todos = get().todos.map(todo =>
        todo.id === todoId ? { ...todo, title: newTitle } : todo
      );
      set({ todos });
    },

    getTodoById: (id) => get().todos.find(todo => todo.id === id),
  }),
  { name: "todo-storage" }
));

export default useTodoStore;
