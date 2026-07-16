function Contacto(nombre, correo, telefono) {
  this.id = Date.now();
  this.nombre = nombre;
  this.correo = correo;
  this.telefono = telefono;
}

let listaContactos = [];
let editando = null;

function buscarContactoPorId(id) {
  for (let i = 0; i < listaContactos.length; i++) {
    if (listaContactos[i].id === id) {
      return listaContactos[i];
    }
  }
  return null;
}

function mostrarContactos(filtro = "") {
  const lista = document.getElementById("lista");
  const titulo = document.getElementById("titulo");

  const filtrados = listaContactos.filter((contact) =>
    contact.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  let html = "";
  for (let i = 0; i < filtrados.length; i++) {
    const c = filtrados[i];
    html +=
      "<li>" +
      c.nombre + " - " + c.correo + " - " + c.telefono +
      ' <button onclick="editarContacto(' + c.id + ')">Editar</button>' +
      ' <button onclick="eliminarContacto(' + c.id + ')">Eliminar</button>' +
      "</li>";
  }
  lista.innerHTML = html;
  titulo.innerHTML = "Agenda de Contactos (" + listaContactos.length + " contactos)";
}

export function guardarContacto() {
  const nombreInput = document.getElementById("nombreContacto");
  const correoInput = document.getElementById("correoContacto");
  const telefonoInput = document.getElementById("telefonoContacto");
  const btnGuardar = document.getElementById("btnGuardar");

  const nombre = nombreInput.value.trim();
  const correo = correoInput.value.trim();
  const telefono = telefonoInput.value.trim();

  // VALIDACION: campos vacios
  if (nombre === "" || correo === "" || telefono === "") {
    alert("Todos los campos son obligatorios");
    return;
  }

  // VALIDACION: formato de correo
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    alert("El correo electrónico no tiene un formato válido");
    return;
  }

  // VALIDACION: telefono solo numeros
  if (!/^\d+$/.test(telefono)) {
    alert("El teléfono no debe contener letras");
    return;
  }

  if (editando) {
    const contacto = buscarContactoPorId(editando);
    contacto.nombre = nombre;
    contacto.correo = correo;
    contacto.telefono = telefono;
    editando = null;
    btnGuardar.innerHTML = "Guardar";
  } else {
    listaContactos.push(new Contacto(nombre, correo, telefono));
  }

  nombreInput.value = "";
  correoInput.value = "";
  telefonoInput.value = "";

  mostrarContactos(document.getElementById("buscador").value);
}

function editarContacto(id) {
  const contacto = buscarContactoPorId(id);
  if (!contacto) return;

  document.getElementById("nombreContacto").value = contacto.nombre;
  document.getElementById("correoContacto").value = contacto.correo;
  document.getElementById("telefonoContacto").value = contacto.telefono;
  document.getElementById("btnGuardar").innerHTML = "Actualizar";

  editando = id;
}

function eliminarContacto(id) {
  const confirmar = window.confirm("¿Eliminar contacto?");
  if (!confirmar) return;

  listaContactos = listaContactos.filter((c) => c.id !== id);
  mostrarContactos(document.getElementById("buscador").value);
}

export function buscarContactos() {
  const filtro = document.getElementById("buscador").value;
  mostrarContactos(filtro);
}

// editarContacto/eliminarContacto se invocan desde HTML armado con innerHTML,
// por eso deben quedar colgados de window para que sean visibles ahí
window.editarContacto = editarContacto;
window.eliminarContacto = eliminarContacto;
