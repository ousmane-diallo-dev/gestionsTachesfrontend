// src/components/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { LayoutDashboard, ListTodo, Users } from "lucide-react";

const links = [
  
  { to: "/", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { to: "/tasks", label: "Tâches", icon: <ListTodo size={18} /> },
  { to: "/users", label: "Utilisateurs", icon: <Users size={18} /> },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">
      <div className="p-6 text-xl font-bold text-blue-600 border-b">Ousmane Diallo</div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                isActive ? "bg-blue-100 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {l.icon}
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
