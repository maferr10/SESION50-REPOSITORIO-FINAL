import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { useUser } from "../context/userContext";

export default function NavBar({ onOpenLogin }) {
  const [isOpen, setIsOpen] = useState(false);
const { user, isAuthenticated, logout } = useUser();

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

          {/* Usuario */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="text-right">
                <p className="text-sm font-medium leading-4">{user.nombre}</p>
                <p className="text-xs text-gray-500">{user.cargo}</p>
              </div>

              <button
                onClick={logout}
                className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <button
              onClick={onOpenLogin}
              className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Iniciar sesión
            </button>
          )}
        </div>
        </div>
      )}
    </nav>
  );
}
