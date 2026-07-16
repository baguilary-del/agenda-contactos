import { guardarContacto, buscarContactos } from "./contactos";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "rgba(255, 255, 255, 0.92)",
          borderRadius: "10px",
          padding: "24px",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.25)",
        }}
      >
        <h1 id="titulo" style={{ textAlign: "center", marginTop: 0 }}>
          Agenda de Contactos (0 contactos)
        </h1>

        <input
          type="text"
          id="buscador"
          placeholder="Buscar por nombre..."
          onChange={buscarContactos}
          style={{ width: "100%", padding: "10px", marginBottom: "20px", boxSizing: "border-box" }}
        />

        <div
          id="formulario"
          style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}
        >
          <input type="text" id="nombreContacto" placeholder="Nombre" style={{ padding: "10px" }} />
          <input type="text" id="correoContacto" placeholder="Correo" style={{ padding: "10px" }} />
          <input type="text" id="telefonoContacto" placeholder="Teléfono" style={{ padding: "10px" }} />
          <button id="btnGuardar" type="button" onClick={guardarContacto} style={{ padding: "10px" }}>
            Guardar
          </button>
        </div>

        <ul id="lista"></ul>
      </div>
    </div>
  );
}

export default App;
