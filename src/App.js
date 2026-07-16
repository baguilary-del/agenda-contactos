import { useState } from "react";

function App() {
  const [contactos, setContactos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: ""
  });

  // Capturar datos del input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Guardar o actualizar contacto
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.correo || !form.telefono) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (editando) {
      // Actualizar
      const nuevos = contactos.map((c) =>
        c.id === editando ? { ...form, id: editando } : c
      );
      setContactos(nuevos);
      setEditando(null);
    } else {
      // Crear nuevo
      setContactos([
        ...contactos,
        { ...form, id: Date.now() }
      ]);
    }

    setForm({ nombre: "", correo: "", telefono: "" });
  };

  // Eliminar
  const eliminar = (id) => {
    const confirmar = window.confirm("¿Eliminar contacto?");
    if (confirmar) {
      setContactos(contactos.filter((c) => c.id !== id));
    }
  };

  // Editar
  const editar = (contacto) => {
    setForm(contacto);
    setEditando(contacto.id);
  };

  // Buscar en tiempo real
  const filtrados = contactos.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Agenda de Contactos</h1>

      {/* BUSCADOR */}
      <input
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* FORMULARIO */}
      <form onSubmit={handleSubmit}>
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          name="correo"
          placeholder="Correo"
          value={form.correo}
          onChange={handleChange}
        />
        <input
          name="telefono"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={handleChange}
        />

        <button>
          {editando ? "Actualizar" : "Guardar"}
        </button>
      </form>

      {/* LISTA */}
      <ul>
        {filtrados.map((c) => (
          <li key={c.id}>
            {c.nombre} - {c.correo} - {c.telefono}
            <button onClick={() => editar(c)}>Editar</button>
            <button onClick={() => eliminar(c.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
