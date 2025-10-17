// src/App.jsx
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Inicio } from "./paginas/Inicio";
import {Nosotros} from "./paginas/Nosotros";
import {Productos} from "./paginas/Productos";
import { FormContacto } from "./paginas/Contacto";
import Comentarios from "./componentes/Comentarios";
import LayoutPrincipal from "./layouts/LayoutPrincipal"; // layout
import LayoutVacio from "./layouts/LayoutVacio";  // 
import { UserProvider } from "./context/UserContext";

// Un ejemplo de página vacía
function PaginaEnBlanco() {
  return <h1 className="text-gray-400 text-3xl">Página en blanco 😶</h1>;
}


export default function App() {
  return (
      <UserProvider>
        <Routes>
          {/* 🧱 Todas las páginas usan el mismo Layout */}
          <Route element={<LayoutPrincipal />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/contacto" element={<FormContacto />} />
            <Route path="/comentarios" element={<Comentarios />} />
          </Route>

           {/* 🌿 Layout vacío (sin navbar ni footer) */}
        <Route element={<LayoutVacio />}>
          <Route path="/vacio" element={<PaginaEnBlanco />} />
        </Route>
        </Routes>
      </UserProvider>
  );
}