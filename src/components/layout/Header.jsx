import {
  Menu,
  Moon,
  Sun,
} from "lucide-react";

export default function Header({
  setSidebarOpen,
  darkMode,
  setDarkMode,
}) {

  return (

    <div className="bg-white dark:bg-slate-800 dark:text-white shadow-sm p-4 flex justify-between items-center transition-colors duration-300">

      <div className="flex items-center gap-3">

        <button
          className="md:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu />
        </button>

        <h2 className="text-2xl font-semibold">
          Dashboard Overview
        </h2>

      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700"
        >

          {darkMode ? <Sun /> : <Moon />}

        </button>

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">

          Login

        </button>

      </div>

    </div>
  );
}