import { useState } from "react";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

interface Props {
  onAdd: (task: Task) => void;
}

export default function AddTask({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ id: Date.now().toString(), text: text.trim(), done: false });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nouvelle tâche..."
        className="flex-1 p-2 border rounded"
      />
      <button className="p-2 bg-blue-600 text-white rounded">Ajouter</button>
    </form>
  );
}
