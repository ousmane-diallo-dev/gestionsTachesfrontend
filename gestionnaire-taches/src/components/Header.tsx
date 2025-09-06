// src/components/Header.tsx
import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow flex items-center justify-between px-6 py-3">
      <h1 className="text-lg font-semibold text-gray-700">Gestionnaire de tâches</h1>
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">2</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
          OD
        </div>
      </div>
    </header>
  );
}
