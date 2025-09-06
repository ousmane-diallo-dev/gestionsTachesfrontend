interface Task {
  id: string;
  text: string;
  done: boolean;
}

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between p-2 bg-white rounded shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.done ? "line-through text-slate-400" : ""}>
          {task.text}
        </span>
      </div>
      <button onClick={() => onDelete(task.id)} className="text-red-500">
        Supprimer
      </button>
    </li>
  );
}
