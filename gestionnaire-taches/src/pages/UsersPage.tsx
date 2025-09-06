// src/pages/UsersPage.tsx
import { useAppContext } from "../context/AppContext";
import { useState } from "react";

type FormState = { name: string; email: string };

export default function UsersPage() {
  const { users, addUser, updateUser, deleteUser } = useAppContext();
  const [form, setForm] = useState<FormState>({ name: "", email: "" });

  // état pour l'édition
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<FormState>({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addUser({ name: form.name.trim(), email: form.email.trim() });
    setForm({ name: "", email: "" });
  };

  const startEdit = (u: { id: number; name: string; email: string }) => {
    setEditingId(u.id);
    setEditForm({ name: u.name, email: u.email });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ name: "", email: "" });
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId === null) return;
    if (!editForm.name.trim() || !editForm.email.trim()) return;
    updateUser(editingId, { name: editForm.name.trim(), email: editForm.email.trim() });
    setEditingId(null);
    setEditForm({ name: "", email: "" });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Gestion des utilisateurs</h2>

      {/* Formulaire d'ajout */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded flex-1"
          placeholder="Nom"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 rounded flex-1"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Ajouter
        </button>
      </form>

      {/* Liste des utilisateurs */}
      <ul className="space-y-2">
        {users.length === 0 && <li className="text-sm text-gray-500">Aucun utilisateur</li>}

        {users.map((u) => (
          <li key={u.id} className="flex items-center justify-between bg-gray-100 p-3 rounded">
            {/* Si on est en mode édition pour cet utilisateur : afficher le formulaire inline */}
            {editingId === u.id ? (
              <form onSubmit={saveEdit} className="flex gap-2 items-center w-full">
                <input
                  className="border p-2 rounded flex-1"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
                <input
                  className="border p-2 rounded flex-1"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                />
                <div className="flex items-center gap-2">
                  <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded">
                    Enregistrer
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-300 text-gray-800 px-3 py-1 rounded"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-sm text-gray-600">{u.email}</div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => startEdit(u)}
                    className="text-blue-600 hover:underline"
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      // optional: confirm before delete
                      if (confirm(`Supprimer ${u.name} ?`)) deleteUser(u.id);
                    }}
                    className="text-red-600 hover:underline"
                  >
                    Supprimer
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
