import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./components/dashboard/Dashboard";
import Modal from "./components/common/Modal";

function App() {

  // Sidebar State
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (

    <div className={darkMode ? "dark" : ""}>

      <div className="flex min-h-screen bg-gray-100 dark:bg-slate-900 transition-colors duration-300">

        {/* Sidebar */}
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Main Content */}
        <div className="flex-1">

          {/* Header */}
          <Header
            setSidebarOpen={setSidebarOpen}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* Main Section */}
          <main className="p-6">

            {/* Modal Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="mb-6 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
            >

              Open Modal

            </button>

            {/* Dashboard */}
            <Dashboard darkMode={darkMode} />

            {/* Modal Component */}
            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
            />

          </main>

        </div>

      </div>

    </div>
  );
}

export default App;