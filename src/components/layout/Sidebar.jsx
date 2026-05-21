import { X } from "lucide-react";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {

  return (

    <>

      {/* Mobile Overlay */}

      {sidebarOpen && (

        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />

      )}

      {/* Sidebar */}

      <div className={`
        fixed md:static top-0 left-0 z-50
        h-screen w-64 bg-slate-900 text-white p-5
        transform transition-transform duration-300
        
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        
        md:translate-x-0
      `}>

        {/* Close Button */}

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-2xl font-bold">
            Dashboard
          </h1>

          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>

        </div>

        <ul className="space-y-4">

          <li className="hover:text-blue-400 cursor-pointer">
            Home
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Analytics
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Users
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Settings
          </li>

        </ul>

      </div>

    </>
  );
}