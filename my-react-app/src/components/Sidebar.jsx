import { Link } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  const menuItems = [
    { icon: "🏠", text: "Home", link: "/" },
    { icon: "📦", text: "Products", link: "/products" },
    { icon: "⚙️", text: "Settings", link: "/settings" }
  ];

  return (
    <aside
      className={`${isOpen ? "w-64" : "w-0"} transition-all duration-300 
      bg-[#0f172a] text-white overflow-hidden h-screen`}
    >
      <div className="p-5 border-b border-gray-700">
        <h1 className="text-2xl font-bold">FrozenPOS</h1>
      </div>

      <nav className="mt-5 flex flex-col gap-1 px-3">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className="flex items-center gap-3 p-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded"
          >
            <span>{item.icon}</span>
            <span>{item.text}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
