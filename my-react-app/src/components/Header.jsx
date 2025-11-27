import { FaBell, FaSearch } from "react-icons/fa";

export default function Header({ onSidebarToggle }) {
  return (
    <header className="flex items-center justify-between px-5 py-3 bg-white shadow">
      
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button onClick={onSidebarToggle} className="text-gray-700 text-2xl">
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg gap-2 w-64">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none flex-1"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <FaBell className="text-gray-600 text-xl" />

        <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center cursor-pointer">
          KR
        </div>
      </div>
    </header>
  );
}
