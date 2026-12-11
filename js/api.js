import { API_BASE, API_PRUEBA, endpoints } from "./endpoints.js";

const lista = document.querySelector("#endpoints");
const filtros = document.querySelector("#filtros");
const resumen = document.querySelector("#resumen");

let recursoActivo = "todos";

function crearElemento(etiqueta, clase = "", texto = "") {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function iniciar() {
  document.querySelector("#apiBase").textContent = API_BASE;
  document.querySelector("#apiPrueba").textContent = API_PRUEBA;
  pintarFiltros();
  pintarEndpoints();
}

function pintarFiltros() {
  const recursos = ["todos", ...new Set(endpoints.map((ep) => ep.recurso))];
  filtros.innerHTML = "";

  recursos.forEach((rec) => {
    const total =
      rec === "todos"
        ? endpoints.length
        : endpoints.filter((ep) => ep.recurso === rec).length;

    const nombre = rec.charAt(0).toUpperCase() + rec.slice(1);
    const btn = crearElemento(
      "button",
      `filtro ${recursoActivo === rec ? "activo" : ""}`,
      `${nombre} (${total})`
    );
    btn.type = "button";

    btn.addEventListener("click", () => {
      recursoActivo = rec;
      pintarFiltros();
      pintarEndpoints();
    });

    filtros.appendChild(btn);
  });
}

function pintarEndpoints() {
  const filtrados =
    recursoActivo === "todos"
      ? endpoints
      : endpoints.filter((ep) => ep.recurso === recursoActivo);

  resumen.textContent = `Mostrando ${filtrados.length} de ${endpoints.length} endpoints · Recurso: ${recursoActivo}.`;
  lista.innerHTML = "";

  filtrados.forEach((ep) => {
    const tarjeta = crearElemento("article", "tarjeta-endpoint");

    const cabecera = crearElemento("div", "ep-cabecera");
    cabecera.append(
      crearElemento("span", `metodo metodo-${ep.metodo}`, ep.metodo),
      crearElemento("span", "ruta", ep.ruta),
      crearElemento("span", "operacion", ep.operacion)
    );

    const descripcion = crearElemento("p", "ep-descripcion", `${ep.id}. ${ep.caso}.`);

    const detalles = crearElemento("div", "ep-detalles");
    detalles.append(
      "Equivalente en DummyJSON: ",
      crearElemento("code", "", `${ep.metodo} ${API_PRUEBA}${ep.prueba}`)
    );

    const btnProbar = crearElemento("button", "btn-probar", "▶ Probar en DummyJSON");
    btnProbar.type = "button";

    const resultado = crearElemento("div", "resultado");

    btnProbar.addEventListener("click", () => probarEndpoint(ep, btnProbar, resultado));

    tarjeta.append(cabecera, descripcion, detalles, btnProbar, resultado);
    lista.appendChild(tarjeta);
  });
}

async function probarEndpoint(ep, boton, resultado) {
  boton.disabled = true;
  boton.textContent = "Consultando...";
  resultado.className = "resultado";
  resultado.innerHTML = "";

  const opciones = {
    method: ep.metodo,
    headers: { "Content-Type": "application/json" }
  };

  if (ep.body) {
    opciones.body = JSON.stringify(ep.body);
  }

  try {
    const res = await fetch(`${API_PRUEBA}${ep.prueba}`, opciones);
    const datos = await res.json();

    resultado.classList.add(res.ok ? "bien" : "mal");

    const estado = crearElemento(
      "div",
      `estado-http ${res.ok ? "estado-ok" : "estado-error"}`,
      `HTTP ${res.status} · ${res.ok ? "Respuesta recibida" : "Error en solicitud"}`
    );

    const pre = crearElemento("pre", "", JSON.stringify(datos, null, 2));
    resultado.append(estado, pre);
  } catch (error) {
    resultado.classList.add("mal");
    const estadoError = crearElemento(
      "div",
      "estado-http estado-naranja",
      "Sin respuesta · Verifica tu conexión a internet."
    );
    resultado.appendChild(estadoError);
  } finally {
    boton.disabled = false;
    boton.textContent = "▶ Probar en DummyJSON";
  }
}

iniciar();