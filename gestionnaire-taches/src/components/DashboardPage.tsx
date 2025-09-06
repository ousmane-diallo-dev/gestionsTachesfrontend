// src/pages/DashboardPage.tsx
import Card from "../components/Card";
import { useAppContext } from "../context/AppContext";

export default function DashboardPage() {
  const { tasks, users } = useAppContext();

  const completed = tasks.filter((t) => t.done).length;
  const pending = tasks.length - completed;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card title="Utilisateurs" value={users.length} color="blue" />
      <Card title="Tâches terminées" value={completed} color="green" />
      <Card title="Tâches en attente" value={pending} color="orange" />
    </div>
  );
}
