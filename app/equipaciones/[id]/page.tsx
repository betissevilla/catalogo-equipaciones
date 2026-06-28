"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function EquipacionPage() {
  const params = useParams();
  const [equipacion, setEquipacion] = useState<any>(null);
  const [fotoPrincipal, setFotoPrincipal] = useState("");
  const [tallaSeleccionada, setTallaSeleccionada] =
  useState("");
const [tipoCliente, setTipoCliente] =
  useState("");
const [mostrarFormularioCliente,
  setMostrarFormularioCliente] =
  useState(false);

const [nombreCliente,
  setNombreCliente] =
  useState("");

const [telefonoCliente,
  setTelefonoCliente] =
  useState("");
useEffect(() => {
  const tipo =
  localStorage.getItem(
    "tipoCliente"
  ) || "";

setTipoCliente(tipo);
  const equipaciones = JSON.parse(
    localStorage.getItem("equipaciones") || "[]"
  );

  const encontrada = equipaciones.find(
    (e: any) => e.id.toString() === params.id
  );
console.log(encontrada);
  setEquipacion(encontrada);

  if (encontrada) {
    setFotoPrincipal(
      encontrada.foto ||
      encontrada.fotos?.[0] ||
      ""
    );
  }
}, [params.id]);
if (!equipacion) {
  return (
    <main className="p-8">
      Cargando equipación...
    </main>
  );
}
const stockTotal =
  typeof equipacion.stock === "object"
    ? Object.values(
        equipacion.stock as Record<string, number>
      ).reduce(
        (total, cantidad) =>
          total + Number(cantidad),
        0
      )
    : Number(equipacion.stock || 0);
 if (!equipacion) {
    return (
    <main className="p-8">
      <p>Equipación no encontrada.</p>
    </main>
  );
}

const tallasAdulto = [
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "3XL",
  "4XL",
];

const tallasInfantil = [
  "2 (16#)",
  "4 (18#)",
  "6 (20#)",
  "8 (22#)",
  "10 (24#)",
  "12 (26#)",
  "14 (28#)",
];

const tallasPermitidas =
  equipacion.tipoTalla === "Adulto"
    ? tallasAdulto
    : tallasInfantil;


  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <Link
        href="/equipaciones"
        className="text-blue-600 mb-6 inline-block"
      >
        ← Volver al catálogo
      </Link>

      <div className="bg-white rounded-lg shadow p-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        <div>
          <img
            src={fotoPrincipal}
            alt={equipacion.equipo}
            className="w-full h-[700px] object-contain rounded-lg"
          />

          <div className="flex gap-3 flex-wrap mt-4">
            {(equipacion.fotos || [equipacion.foto]).map(
              (foto: string, index: number) => (
                <img
                  key={index}
                  src={foto}
                  alt={`Foto ${index + 1}`}
                  onClick={() => setFotoPrincipal(foto)}
                  className="w-20 h-20 object-cover rounded border cursor-pointer hover:scale-105 transition"
                />
              )
            )}
          </div>
        </div>

        <div>
       <div className="flex items-center gap-4">

  {equipacion.escudo && (
    <img
      src={equipacion.escudo}
      alt=""
      className="w-16 h-16 object-contain"
    />
  )}

  <h1 className="text-4xl font-bold">
    {equipacion.equipo}
  </h1>

</div>

<p className="text-lg font-bold text-slate-700 mt-1">
  {equipacion.tipo === "Local"
    ? "Primera equipación"
    : equipacion.tipo === "Visitante"
    ? "Segunda equipación"
    : equipacion.tipo === "Tercera"
    ? "Tercera equipación"
    : "Equipación de entrenamiento"}
</p>
          <p className="text-2xl font-semibold mt-4">
            {equipacion.precio} €
          </p>
        {(tipoCliente === "TEMPORAL" ||
  tipoCliente === "VIP") && (

  <div className="flex gap-3 mt-6">

  </div>

)}  
<div className="mt-6 space-y-2 text-gray-700">

  <div>
    <span className="font-semibold">
      Temporada:
    </span>{" "}
    {equipacion.temporada}
  </div>

   <div>
    <span className="font-semibold">
      Tipo:
    </span>{" "}
    {equipacion.tipo}
  </div>

  <div>
    <span className="font-semibold">
      Categoría:
    </span>{" "}
    {equipacion.tipoTalla}
  </div>

</div>
<div className="mt-6">
  <h3 className="font-semibold mb-2">
    Competiciones
  </h3>

  <div className="flex flex-wrap gap-2">
    {(equipacion.competiciones || []).map(
      (competicion: string) => (
        <span
          key={competicion}
          className="bg-slate-200 px-3 py-1 rounded"
        >
          {competicion}
        </span>
      )
    )}
  </div>
</div>
          <p className="mt-4 text-gray-700">
            {equipacion.descripcion}
          </p>
    
          <div className="mt-4">
            Estado:
            <span className="ml-2 font-semibold">
              {equipacion.estado}
            </span>
          </div>
    
   <div className="mt-6">
  <label className="font-semibold block mb-2">
    Selecciona tu talla
  </label>

  <select
    value={tallaSeleccionada}
    onChange={(e) =>
      setTallaSeleccionada(e.target.value)
    }
    className="border p-2 rounded w-full max-w-xs"
  >
    <option value="">
      Elige una talla
    </option>

   {typeof equipacion.stock === "object" &&
    Object.entries(
equipacion.stock as Record<string, number>
)
.filter(([talla]) =>
tallasPermitidas.includes(talla)
)

   .sort(([a], [b]) => a.localeCompare(b))
    .map(([talla, cantidad]) => (
      <option key={talla} value={talla}>
        {Number(cantidad) > 0
  ? `Talla ${talla} - ${cantidad} disponibles`
  : `Talla ${talla} - Sin stock`}
    </option>
    ))}
  </select>
  {tallaSeleccionada && (
  <div className="mt-3 text-green-700 font-semibold">
    ✅ Talla seleccionada: {tallaSeleccionada}
  </div>
)}
{tallaSeleccionada &&
Number(
equipacion.stock?.[
tallaSeleccionada
] || 0
) > 0 && (


<div className="mt-2 text-green-600 font-medium">
  📌 Esta talla está disponible para reserva inmediata.
  La reserva se mantendrá durante 24 horas.
</div>


)}

{tallaSeleccionada &&
Number(
equipacion.stock?.[
tallaSeleccionada
] || 0
) === 0 && (


<div className="mt-2 text-blue-600 font-medium">
  📦 Esta talla no está disponible actualmente.
  Puedes solicitarla por encargo.
</div>


)}

<div className="grid md:grid-cols-2 gap-4 mt-6">

  {stockTotal > 0 && (
    <div className="border rounded-lg p-4 bg-green-50">

      <h3 className="font-bold text-lg">
        📌 Reserva con stock
      </h3>

      <p className="text-sm text-gray-600 mt-2">
        Reserva la equipación disponible.
      </p>

      <p className="text-sm text-gray-600">
        La reserva se mantendrá durante 24 horas.
      </p>

      <button
        className="bg-green-600 text-white px-4 py-2 rounded mt-4 w-full"
      >
        Añadir a reserva
      </button>

    </div>
  )}

  {stockTotal === 0 && (
    <div className="border rounded-lg p-4 bg-blue-50">

      <h3 className="font-bold text-lg">
        📦 Pedido por encargo
      </h3>

      <p className="text-sm text-gray-600 mt-2">
        Solicita esta equipación aunque no haya stock.
      </p>

      <p className="text-sm text-gray-600">
        Te informaremos sobre disponibilidad y plazo.
      </p>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full"
      >
        Añadir a encargo
      </button>

    </div>
  )}

</div>

</div>
{mostrarFormularioCliente && (

  <div className="mt-6 border rounded-lg p-4 bg-white">

    <h3 className="font-bold mb-4">
      👤 Completa tus datos
    </h3>

    <input
      type="text"
      placeholder="Nombre"
      value={nombreCliente}
      onChange={(e) =>
        setNombreCliente(
          e.target.value
        )
      }
      className="border p-2 rounded w-full mb-3"
    />

    <input
      type="text"
      placeholder="Teléfono"
      value={telefonoCliente}
      onChange={(e) =>
        setTelefonoCliente(
          e.target.value
        )
      }
      className="border p-2 rounded w-full mb-3"
    />

    <button
  onClick={() => {

    if (
      !nombreCliente ||
      !telefonoCliente
    ) {
      alert(
        "Completa todos los datos"
      );
      return;
    }

    const clientes =
      JSON.parse(
        localStorage.getItem(
          "clientesVIP"
        ) || "[]"
      );

    const nuevoCliente = {
      id: Date.now(),
      nombre: nombreCliente,
      telefono:
        telefonoCliente,
      tipo: "Normal",
      compras: 0,
      reservas: 1,
    };

    clientes.push(
      nuevoCliente
    );

    localStorage.setItem(
      "clientesVIP",
      JSON.stringify(
        clientes
      )
    );

    const reservas =
      JSON.parse(
        localStorage.getItem(
          "reservas"
        ) || "[]"
      );

    reservas.push({
      id: Date.now(),
      cliente:
        nombreCliente,
      fechaLimite: "",  
      telefono:
        telefonoCliente,
      tipoCliente:
        "Normal",
      equipo:
        equipacion.equipo,
      talla:
        tallaSeleccionada,
      fecha:
        new Date()
          .toLocaleString(),
      estado:
        "Pendiente",
    });

    localStorage.setItem(
      "reservas",
      JSON.stringify(
        reservas
      )
    );

    alert(
      "Reserva creada correctamente"
    );

    setMostrarFormularioCliente(
      false
    );

  }}
  className="bg-green-600 text-white px-4 py-2 rounded"
>
  Continuar
</button>

  </div>

)}


          <a
  href={
    tallaSeleccionada
      ? `https://wa.me/692484054?text=${encodeURIComponent(
          `Hola, estoy interesado en la equipación ${equipacion.equipo}.
Talla: ${tallaSeleccionada}`
        )}`
      : "#"
  }
  target="_blank"
  rel="noopener noreferrer"
  className={`mt-6 inline-block px-6 py-3 rounded-lg text-white ${
    tallaSeleccionada
      ? "bg-green-600"
      : "bg-gray-400 cursor-not-allowed"
  }`}
  onClick={(e) => {
    if (!tallaSeleccionada) {
      e.preventDefault();
      alert("Selecciona una talla antes de continuar.");
    }
  }}
>
  📲 Contactar por WhatsApp
</a>
        </div>

      </div>
    </main>
  );
}