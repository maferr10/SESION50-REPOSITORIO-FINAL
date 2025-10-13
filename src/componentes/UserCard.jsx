export function UserCard({ imagen, nombre, cargo }) {
  return (
    <div className="p-4 bg-gray-100 rounded-xl shadow-md text-center">
      <img
        src={imagen}
        alt={nombre}
        className="w-20 h-20 mx-auto rounded-full mb-3"
      />
      <h3 className="text-lg font-semibold">{nombre}</h3>
      <h4 className="text-gray-600">{cargo}</h4>
    </div>
  );
}
