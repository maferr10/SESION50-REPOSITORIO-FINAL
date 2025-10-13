import { useState } from "react";

export function FormContacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [errores, setErrores] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!emailRegex.test(form.email)) nuevosErrores.email = "Correo inválido. Usa un formato correcto.";
    if (form.mensaje.trim().length < 10) nuevosErrores.mensaje = "El mensaje debe tener al menos 10 caracteres.";
    return nuevosErrores;
  };

  const limpiarFormulario = () => setForm({ nombre: "", email: "", mensaje: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    alert("Mensaje enviado con éxito ✅");
    console.log("Datos enviados:", form);
    limpiarFormulario();
    setErrores({});
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Contáctanos</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Nombre */}
        <div className="flex flex-col">
          <label className="font-medium mb-1">Nombre:</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
            className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errores.nombre ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errores.nombre && <p className="text-red-500 text-sm mt-1">{errores.nombre}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="font-medium mb-1">Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errores.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errores.email && <p className="text-red-500 text-sm mt-1">{errores.email}</p>}
        </div>

        {/* Mensaje */}
        <div className="flex flex-col">
          <label className="font-medium mb-1">Mensaje:</label>
          <textarea
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Escribe tu mensaje aquí..."
            rows="5"
            className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
              errores.mensaje ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errores.mensaje && <p className="text-red-500 text-sm mt-1">{errores.mensaje}</p>}
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors mt-2"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
