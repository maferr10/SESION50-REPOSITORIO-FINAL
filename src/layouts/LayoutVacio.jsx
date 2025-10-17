// src/layouts/LayoutVacio.jsx
import { Outlet } from "react-router-dom";

export default function LayoutVacio() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      {/* Este Outlet renderiza el contenido de las páginas que usen este layout */}
      <Outlet />
    </div>
  );
}
