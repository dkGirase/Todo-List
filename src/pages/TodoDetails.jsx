import { useParams } from "react-router-dom";
import useTodoStore from "../store/todoStore";
import TodoCard from "../components/TodoCard";

export default function TodoDetail() {
  const { id } = useParams();
  const todo = useTodoStore((state) =>
    state.todos.find((t) => t.id === id)
  );

  if (!todo) return <p className="text-center text-gray-500">Todo not found.</p>;

  return (
    <div className="flex justify-center items-center h-screen">
      <TodoCard todo={todo} isStandalone />
    </div>
  );
}
