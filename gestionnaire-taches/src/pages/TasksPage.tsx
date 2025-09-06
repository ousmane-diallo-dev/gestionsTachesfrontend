import { useAppContext } from "../context/AppContext";
import { useState } from "react";

export default function TasksPage() {
  const { tasks, users, addTask, updateTask, deleteTask } = useAppContext();
  const [form, setForm] = useState({ title: "", userId: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;
    addTask({ title: form.title, done: false, userId: Number(form.userId) || undefined });
    setForm({ title: "", userId: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Gestion des tâches</h2>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Titre de la tâche"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <select
          className="border p-2 rounded"
          value={form.userId}
          onChange={(e) => setForm({ ...form, userId: e.target.value })}
        >
          <option value="">Aucun utilisateur</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <button className="bg-green-500 text-white px-4 py-2 rounded">Ajouter</button>
      </form>
      <ul className="space-y-2">
        {tasks.map(t => (
          <li key={t.id} className="flex justify-between bg-gray-100 p-2 rounded">
            <span className={t.done ? "line-through" : ""}>
              {t.title} {t.userId && `(Assignée à ${users.find(u => u.id === t.userId)?.name})`}
            </span>
            <div className="space-x-2">
              <button
                onClick={() => updateTask(t.id, { done: !t.done })}
                className="text-blue-500"
              >
                {t.done ? "Annuler" : "Terminer"}
              </button>
              <button onClick={() => deleteTask(t.id)} className="text-red-500">Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
