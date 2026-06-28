"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CatalogoPage() {

const [equipaciones, setEquipaciones] =
  useState<any[]>([]);

const [equipos, setEquipos] =
  useState<any[]>([]);

const [filtroEquipo, setFiltroEquipo] =
  useState("Todos");

const [competiciones, setCompeticiones] =
  useState<string[]>([]);

const [busqueda, setBusqueda] =
  useState("");

const [filtroCompeticion, setFiltroCompeticion] =
  useState("Todas");

const [filtroTipo, setFiltroTipo] =
  useState("Todas");

const [filtroCategoria, setFiltroCategoria] =
  useState("Todas");

const [filtroEstado, setFiltroEstado] =
  useState("Todas");

const [tipoCliente, setTipoCliente] =
  useState("");

useEffect(() => {
  const guardadas = JSON.parse(
    localStorage.getItem("equipaciones") || "[]"
  );

  setEquipaciones(guardadas);

  const equiposGuardados = JSON.parse(
    localStorage.getItem("equipos") || "[]"
  );

  setEquipos(equiposGuardados);

const competicionesGuardadas = JSON.parse(
  localStorage.getItem("competiciones") || "[]"
);

setCompeticiones(competicionesGuardadas);

const tipo =
  localStorage.getItem(
    "tipoCliente"
  ) || "";

setTipoCliente(tipo);

}, []);
  
return (
  <main className="min-h-screen bg-slate-100 p-8">
     <div className="flex justify-between items-center mb-8">

  <h1 className="text-4xl font-bold">
    👕 Catálogo de Equipaciones
  </h1>

 {!tipoCliente && (
  <Link
    href="/acceso-cliente"
    className="text-blue-600"
  >
    🔐 Acceso Privado
  </Link>
)}

{tipoCliente === "TEMPORAL" && (

  <div className="flex items-center gap-3">

    <span>
      🔐 Acceso Privado
    </span>

    <button
      onClick={() => {

        localStorage.removeItem(
          "tipoCliente"
        );

        window.location.reload();

      }}
      className="text-red-600"
    >
      🚪 Salir
    </button>

  </div>

)}

{tipoCliente === "VIP" && (

  <div className="flex items-center gap-3">

    <span>
      👑 Acceso VIP
    </span>

    <button
      onClick={() => {

        localStorage.removeItem(
          "tipoCliente"
        );

        window.location.reload();

      }}
      className="text-red-600"
    >
      🚪 Salir
    </button>

  </div>

)}
</div>
    

<div className="grid md:grid-cols-4 gap-3 mb-8">
  <select
  value={filtroEquipo}
  onChange={(e) =>
    setFiltroEquipo(e.target.value)
  }
  className="border p-2 rounded"
>
  <option value="Todos">
    Todos los equipos
  </option>

  {equipos
    .sort((a, b) =>
      a.nombre.localeCompare(b.nombre)
    )
    .map((equipo) => (
      <option
        key={equipo.nombre}
        value={equipo.nombre}
      >
        {equipo.nombre}
      </option>
    ))}
</select>
  <select
    value={filtroCompeticion}
    onChange={(e) =>
      setFiltroCompeticion(e.target.value)
    }
    className="border p-2 rounded"
  >
    
  <option value="Todas">
    Todas las competiciones
  </option>

  {competiciones.map((competicion) => (
    <option
      key={competicion}
      value={competicion}
    >
      {competicion}
    </option>
  ))}
</select>
  <select
    value={filtroTipo}
    onChange={(e) =>
      setFiltroTipo(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">
      Todos los tipos
    </option>
    <option value="Local">Local</option>
    <option value="Visitante">
      Visitante
    </option>
    <option value="Tercera">
      Tercera
    </option>
    <option value="Entrenamiento">
      Entrenamiento
    </option>
  </select>

  <select
    value={filtroCategoria}
    onChange={(e) =>
      setFiltroCategoria(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">
      Todas las categorías
    </option>
    <option value="Infantil">
      Infantil
    </option>
    <option value="Adulto">
      Adulto
    </option>
  </select>

  <select
    value={filtroEstado}
    onChange={(e) =>
      setFiltroEstado(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">
      Todos los estados
    </option>
    <option value="Disponible">
      Disponible
    </option>
    <option value="Bajo Reserva">
      Bajo Reserva
    </option>
    
  </select>

</div>
      {equipaciones.length === 0 ? (
        <p>No hay equipaciones disponibles.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {equipaciones
  .filter((equipacion) => {
    const coincideEquipo =
  filtroEquipo === "Todos" ||
  equipacion.equipo ===
    filtroEquipo;

    const coincideBusqueda =
      equipacion.equipo
        .toLowerCase()
        .includes(
          busqueda.toLowerCase()
        );

    const coincideCompeticion =
  filtroCompeticion === "Todas" ||
  equipacion.competiciones?.includes(
    filtroCompeticion
    );

    const coincideTipo =
      filtroTipo === "Todas" ||
      equipacion.tipo === filtroTipo;

    const coincideCategoria =
      filtroCategoria === "Todas" ||
      equipacion.tipoTalla ===
        filtroCategoria;

    const coincideEstado =
      filtroEstado === "Todas" ||
      equipacion.estado ===
        filtroEstado;

   return (
  coincideBusqueda &&
  coincideCompeticion &&
  coincideTipo &&
  coincideCategoria &&
  coincideEstado &&
  coincideEquipo
);
  })
  .map((equipacion) => (
            <Link
              href={`/equipaciones/${equipacion.id}`}
              key={equipacion.id}
              className="bg-white rounded-lg shadow p-4 block hover:shadow-xl"
            >
              <img
                src={equipacion.foto}
                alt={equipacion.equipo}
                className="w-full h-64 object-cover rounded"
              />

              <div className="flex items-center gap-3 mt-4">

  {equipacion.escudo && (
    <img
      src={equipacion.escudo}
      alt=""
      className="w-10 h-10 object-contain"
    />
  )}

  <h2 className="text-xl font-bold">
    {equipacion.equipo}
  </h2>

</div>

              {tipoCliente === "VIP" ? (

  <div>

    <p className="text-gray-500 line-through">
      {equipacion.precio} €
    </p>

    <p className="text-xl font-bold text-green-600">
      {(
        Number(equipacion.precio) *
        (
          1 -
          (
            Number(
              localStorage.getItem(
                "descuentoVIP"
              ) || "15"
            ) / 100
          )
        )
      ).toFixed(2)} €
    </p>

    <p className="text-xs text-green-700">
      👑 Precio VIP
    </p>

  </div>

) : (

  <p className="text-lg font-semibold">
    {equipacion.precio} €
  </p>

)}

              <p className="text-gray-600 mt-2">
                {equipacion.descripcion || ""}
              </p>

              <div className="mt-4">
                <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">
                  {equipacion.estado}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}