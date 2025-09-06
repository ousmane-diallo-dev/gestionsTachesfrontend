import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = { id: number; name: string; email: string };
type Task = { id: number; title: string; done: boolean; userId?: number };

type AppContextType = {
  users: User[];
  tasks: Task[];
  addUser: (user: Omit<User, "id">) => void;
  updateUser: (id: number, data: Partial<User>) => void;
  deleteUser: (id: number) => void;
  addTask: (task: Omit<Task, "id">) => void;
  updateTask: (id: number, data: Partial<Task>) => void;
  deleteTask: (id: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => {
    return JSON.parse(localStorage.getItem("users") || "[]");
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addUser = (user: Omit<User, "id">) =>
    setUsers([...users, { id: Date.now(), ...user }]);

  const updateUser = (id: number, data: Partial<User>) =>
    setUsers(users.map(u => (u.id === id ? { ...u, ...data } : u)));

  const deleteUser = (id: number) =>
    setUsers(users.filter(u => u.id !== id));

  const addTask = (task: Omit<Task, "id">) =>
    setTasks([...tasks, { id: Date.now(), ...task }]);

  const updateTask = (id: number, data: Partial<Task>) =>
    setTasks(tasks.map(t => (t.id === id ? { ...t, ...data } : t)));

  const deleteTask = (id: number) =>
    setTasks(tasks.filter(t => t.id !== id));

  return (
    <AppContext.Provider
      value={{ users, tasks, addUser, updateUser, deleteUser, addTask, updateTask, deleteTask }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
