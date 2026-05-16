const registros = JSON.parse(localStorage.getItem("registros")) || [];

document.getElementById("btnValidar").addEventListener("click", () => {
  const producto = document.getElementById("producto").value.trim();
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const unidad = document.getElementById("unidad").value.trim();
  const dia = document.getElementById("dia").value;
  const responsable = document.getElementById("responsable").value.trim();
  const resultado = document.getElementById("resultado");

  resultado.innerHTML = "";

  // Validaciones avanzadas
  if (!producto || !unidad || !dia || !responsable) {
    mostrarMensaje("Todos los campos son obligatorios.", "error");
    return;
  }

  if (!/^[a-zA-Z\s]+$/.test(producto)) {
    mostrarMensaje("El producto debe contener solo letras.", "error");
    return;
  }

  if (isNaN(cantidad) || cantidad <= 0) {
    mostrarMensaje("La cantidad debe ser un número mayor a cero.", "error");
    return;
  }

  if (cantidad > 10000) {
    mostrarMensaje("Cantidad inusualmente alta, revise el dato.", "advertencia");
    return;
  }

  const fechaHoy = new Date().toISOString().split("T")[0];
  if (dia > fechaHoy) {
    mostrarMensaje("La fecha no puede ser futura.", "error");
    return;
  }

  // Guardar registro válido
  const registro = { producto, cantidad, unidad, dia, responsable };
  registros.push(registro);
  localStorage.setItem("registros", JSON.stringify(registros));

  mostrarMensaje("✅ Registro válido y guardado en historial.", "exito");
  actualizarTabla();
});

function mostrarMensaje(texto, tipo) {
  const colores = {
    error: "text-red-600 font-semibold",
    advertencia: "text-yellow-600 font-semibold",
    exito: "text-green-700 font-semibold"
  };
  document.getElementById("resultado").innerHTML = `<p class="${colores[tipo]}">${texto}</p>`;
}

function actualizarTabla() {
  const tabla = document.getElementById("tablaRegistros");
  tabla.innerHTML = registros.map(r => `
    <tr>
      <td class="border p-2">${r.producto}</td>
      <td class="border p-2">${r.cantidad}</td>
      <td class="border p-2">${r.unidad}</td>
      <td class="border p-2">${r.dia}</td>
      <td class="border p-2">${r.responsable}</td>
    </tr>
  `).join("");
}

document.getElementById("btnExportar").addEventListener("click", () => {
  const csv = registros.map(r => `${r.producto},${r.cantidad},${r.unidad},${r.dia},${r.responsable}`).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "registros.csv";
  a.click();
});

actualizarTabla();
