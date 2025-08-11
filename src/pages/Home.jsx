import { useState } from "react";
import useTodoStore from "../store/todoStore";
import AddTodoModal from "../components/AddTodoModal";
import TodoCard from "../components/TodoCard";
import { Button } from "@/components/ui/button";

export default function Home() {
  const todos = useTodoStore(state => state.todos);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen p-6">
      {/* Top centered heading */}
      <h1 className="fixed top-0 left-1/2 transform -translate-x-1/2 text-2xl font-bold text-center bg-white w-full py-4 shadow z-50">
        Todo List App
      </h1>

      {/* Padding to prevent content overlap */}
      <div className="pt-20 flex justify-end items-center">
        <Button onClick={() => setShowModal(true)}>+ New</Button>
      </div>

      {/* Todos grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {todos.map(todo => <TodoCard key={todo.id} todo={todo} />)}
      </div>

      {showModal && <AddTodoModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
