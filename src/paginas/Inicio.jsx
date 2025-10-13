import { usersData } from "../assets/usuarios";
import { UserCard } from "../componentes/UserCard";
import Comentarios from "../componentes/Comentarios";

export function Inicio() {
  return (
    <div className="px-8 py-10 text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4 hover:text-violet-600">
        Bienvenido a mi Página
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum ipsum
        facilis explicabo ab quam natus accusamus atque ut mollitia aliquid.
      </p>

      <ul className="flex justify-center gap-6 text-blue-500 mb-10">
        <li className="hover:underline cursor-pointer">Nosotros</li>
        <li className="hover:underline cursor-pointer">Contacto</li>
        <li className="hover:underline cursor-pointer">Productos</li>
      </ul>

      {/* 🔹 Aquí mostramos las tarjetas de los usuarios */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
        {usersData.map((user) => (
          <UserCard
            key={user.id}
            imagen={user.imageLink}
            nombre={user.fullName}
            cargo={user.position} // 👈 usa "position", no "cargo"
          />
        ))}
      </div>

      {/* Aquí mostramos los comentarios directamente en la página de inicio */}
      <Comentarios />
    </div>

  );
}
