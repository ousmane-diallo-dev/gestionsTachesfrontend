import { useMemo } from "react";
import TaskItem from "./TaskItem";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  const remaining = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  return (
    <section className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Tâches ({tasks.length})</h2>
        <div>{remaining} restantes</div>
      </div>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
    </section>
  );
}
