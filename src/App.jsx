import './App.css'
import { Routes, Route } from 'react-router-dom'

// 📄 Páginas
import { Inicio } from './paginas/Inicio'
import { Nosotros } from './paginas/Nosotros'
import { Productos } from './paginas/Productos'
import { Detalle } from './paginas/Detalle'
import { FormContacto } from './paginas/Contacto' 

// 📄 Componentes
import { Navbar } from './componentes/Navbar'
import { Footer } from './componentes/Footer'
import Comentarios from "./componentes/Comentarios";

function App() {
  return (
    <>
      {/* Barra superior */}
      <Navbar />

      {/* Contenido principal */}
      <main className="min-h-screen bg-gray-50 p-6">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<Detalle />} />
          <Route path="/contacto" element={<FormContacto />} />
          <Route path="/comentarios" element={<Comentarios />} />
        </Routes>
      </main>

      {/* Pie de página */}
      <Footer />
    </>
  )
}

export default App
