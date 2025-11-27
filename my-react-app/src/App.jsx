import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={sidebarOpen} />

      <div className="flex-1 flex flex-col bg-slate-100">
        <Header onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="p-5">
          <Routes>
            <Route path="/" element={<h1>Contents here</h1>} />
            <Route path="/products" element={<h1>Products Page</h1>} />
            <Route path="/settings" element={<h1>Settings Page</h1>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
