import { Pencil, Trash2, Check } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function TodoItem({ item, onEdit, onDelete, onToggle, allItems }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(item.name);

  const handleEditSubmit = () => {
    const trimmed = editText.trim();

    if (!trimmed) {
      alert("Item name can't be empty.");
      return;
    }

    const isDuplicate = allItems.some(
      (i) => i.id !== item.id && i.name.toLowerCase() === trimmed.toLowerCase()
    );

    if (isDuplicate) {
      alert("Item with this name already exists.");
      return;
    }

    if (trimmed !== item.name) {
      onEdit(trimmed); // ✅ update the name using zustand function
    }

    setEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-2 bg-gray-100 rounded">
      <div className="flex items-center gap-2 w-full">
        <input type="checkbox" checked={item.checked} onChange={onToggle} />

        {editing ? (
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleEditSubmit();
              if (e.key === "Escape") setEditing(false);
            }}
            autoFocus
            className="text-sm"
          />
        ) : (
          <span className={`flex-1 ${item.checked ? "line-through text-gray-400" : ""}`}>
            {item.name}
          </span>
        )}
      </div>

      <div className="flex gap-2 ml-2">
        {!item.checked && (
          editing ? (
            <Check
              onClick={handleEditSubmit}
              className="w-4 h-4 cursor-pointer text-green-600"
              title="Save"
            />
          ) : (
            <Pencil
              onClick={() => {
                setEditText(item.name);
                setEditing(true);
              }}
              className="w-4 h-4 cursor-pointer text-blue-600"
              title="Edit"
            />
          )
        )}

        {!item.checked && (
          <Trash2
            onClick={onDelete}
            className="w-4 h-4 cursor-pointer text-red-500"
            title="Delete"
          />
        )}
      </div>
    </div>
  );
}
