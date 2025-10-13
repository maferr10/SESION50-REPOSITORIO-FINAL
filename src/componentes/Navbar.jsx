import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // para menú móvil

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-violet-600">
            La casa de la oficina
          </Link>

          {/* Links de escritorio */}
          <div className="hidden md:flex space-x-6">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/nosotros"
              className={({ isActive }) =>
                `text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
              }
            >
              Nosotros
            </NavLink>
            <NavLink
              to="/productos"
              className={({ isActive }) =>
                `text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
              }
            >
              Productos
            </NavLink>
            <NavLink
              to="/contacto"
              className={({ isActive }) =>
                `text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
              }
            >
              Contacto
            </NavLink>
          </div>

          {/* Botón menú móvil */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? '✖' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 space-y-2 shadow-lg">
          <NavLink
            to="/"
            end
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/nosotros"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
            }
          >
            Nosotros
          </NavLink>
          <NavLink
            to="/productos"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
            }
          >
            Productos
          </NavLink>
          <NavLink
            to="/contacto"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block text-gray-700 hover:text-blue-600 font-medium ${isActive ? 'text-blue-600' : ''}`
            }
          >
            Contacto
          </NavLink>
        </div>
      )}
    </nav>
  );
}
