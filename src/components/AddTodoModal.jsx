import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import useTodoStore from "../store/todoStore";

export default function AddTodoModal({ onClose }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const todos = useTodoStore((state) => state.todos);
  const addTodo = useTodoStore((state) => state.addTodo);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleAddTodo = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Title cannot be empty.");
      return;
    }

    const isDuplicate = todos.some(
      (todo) => todo.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (isDuplicate) {
      setError("Todo title already exists.");
      return;
    }

    addTodo(trimmedTitle);
    setTitle("");
    setError("");
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const handleInputChange = (e) => {
    setTitle(e.target.value);
    if (error) setError(""); // Clear error when user starts typing
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
        >
          <X />
        </button>

        <h2 className="text-xl font-semibold mb-4 text-center">Create New Todo</h2>

        <input
          type="text"
          ref={inputRef}
          value={title}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter unique todo list title"
          className={`w-full border px-4 py-2 rounded mb-2 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />

        {error && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )}

        <Button onClick={handleAddTodo} className="w-[30] relative left-[340px]">
          Add
        </Button>
      </div>
    </div>
  );
}
