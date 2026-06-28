"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function EquipacionesPage() {

   const [equipaciones, setEquipaciones] = useState<any[]>([
      {
        
  id: 1,
      equipo: "Real Betis",
      foto: "/equipaciones/segunda.jpeg",
      temporada: "2025/2026",
      tipo: "Local",
      precio: 24.99,
      stock: 12,
      descripcion: "Primera equipación oficial",
      estado: "Disponible",
},
    {
      id: 2,
      equipo: "Real Madrid",
      foto: "/equipaciones/segunda.jpeg",
      temporada: "2025/2026",
      tipo: "Visitante",
      precio: 24.99,
      stock: 8,
      estado: "Disponible",
    },
      ]);
const [competiciones, setCompeticiones] =
  useState<string[]>([]);

const [filtroCompeticion, setFiltroCompeticion] =
  useState("Todas");
  const [busqueda, setBusqueda] = useState("");


const [filtroTipo, setFiltroTipo] =
  useState("Todas");

const [filtroCategoria, setFiltroCategoria] =
  useState("Todas");

const [filtroEstado, setFiltroEstado] =
  useState("Todas");
useEffect(() => {
  const guardadas = localStorage.getItem("equipaciones");

  if (guardadas) {
    setEquipaciones(JSON.parse(guardadas));
  }
}, []);

/*
useEffect(() => {
  localStorage.setItem(
    "equipaciones",
    JSON.stringify(equipaciones)
  );
}, [equipaciones]);
*/
     

  return ( 
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        👕 Gestión de Equipaciones
      </h1>
<div className="mb-4">
  <input
    type="text"
    placeholder="🔍 Buscar equipo..."
    value={busqueda}
    onChange={(e) => setBusqueda(e.target.value)}
    className="border p-2 rounded w-full max-w-md"
  />
</div>
<div className="grid md:grid-cols-4 gap-3 mb-6">

  <select
    value={filtroTipo}
    onChange={(e) =>
      setFiltroTipo(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">Todos los tipos</option>
    <option value="Local">Local</option>
    <option value="Visitante">Visitante</option>
    <option value="Tercera">Tercera</option>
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
    <option value="Todas">Todas las categorías</option>
    <option value="Infantil">Infantil</option>
    <option value="Adulto">Adulto</option>
  </select>

  <select
    value={filtroEstado}
    onChange={(e) =>
      setFiltroEstado(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">Todos los estados</option>
    <option value="Disponible">🟢 Disponible</option>
    <option value="Reservada">🟡 Bajo Reserva </option>
    
  </select>

  <select
    value={filtroCompeticion}
    onChange={(e) =>
      setFiltroCompeticion(e.target.value)
    }
    className="border p-2 rounded"
  >
    <option value="Todas">Todas las competiciones</option>
    <option value="LaLiga">LaLiga</option>
    <option value="Premier League">Premier League</option>
    <option value="Serie A">Serie A</option>
    <option value="Bundesliga">Bundesliga</option>
    <option value="Champions League">
      Champions League
    </option>
  </select>

</div>
      <div className="mb-6">
        <Link
  href="/gestion/equipaciones/nueva"
  className="bg-blue-600 text-white px-4 py-2 rounded-lg inline-block"
>
  ➕ Nueva Equipación
</Link>

      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <table className="w-full">
 
    <thead>
  <tr className="border-b">
    <th className="text-left p-2">Foto</th>
    <th className="text-left p-2">Equipo</th>
    <th className="text-left p-2">Temporada</th>
    <th className="text-left p-2">Tipo</th>
    <th className="text-left p-2">Precio</th>
    <th className="text-left p-2">Stock</th>
    <th className="text-left p-2">Estado</th>
    <th className="text-left p-2">Descripción</th>
    <th className="text-left p-2">Editar</th>
    <th className="text-left p-2">Eliminar</th>
     

  </tr>
</thead>

    
      
  

          <tbody>
  {equipaciones
  .filter((equipacion) => {
  const coincideBusqueda =
    equipacion.equipo
      .toLowerCase()
      .includes(busqueda.toLowerCase());

  const coincideTipo =
    filtroTipo === "Todas" ||
    equipacion.tipo === filtroTipo;

  const coincideCategoria =
    filtroCategoria === "Todas" ||
    equipacion.tipoTalla === filtroCategoria;

  const coincideEstado =
    filtroEstado === "Todas" ||
    equipacion.estado === filtroEstado;

  const coincideCompeticion =
    filtroCompeticion === "Todas" ||
    equipacion.competicion === filtroCompeticion;

  return (
    coincideBusqueda &&
    coincideTipo &&
    coincideCategoria &&
    coincideEstado &&
    coincideCompeticion
  );
})
  .map((equipacion) => (
    <tr key={equipacion.id}>
  

        <td className="p-2">
  <img
    src={equipacion.foto}
    alt={equipacion.equipo}
    className="w-12 h-12 object-cover rounded"
  />
</td>

<td className="p-2">{equipacion.equipo}</td>

<td className="p-2">{equipacion.temporada}</td>

<td className="p-2">{equipacion.tipo}</td>

<td className="p-2">{equipacion.precio} €</td>

<td className="p-2">
  {typeof equipacion.stock === "object"
    ? Object.values(
        equipacion.stock as Record<
          string,
          number
        >
      ).reduce(
        (total, cantidad) =>
          total + Number(cantidad),
        0
      )
    : equipacion.stock}
</td>

<td className="p-2">
  <select
  value={equipacion.estado}
  onChange={(e) => {
    const nuevasEquipaciones =
      equipaciones.map((eq) =>
        eq.id === equipacion.id
          ? { ...eq, estado: e.target.value }
          : eq
      );

    setEquipaciones(nuevasEquipaciones);

    localStorage.setItem(
      "equipaciones",
      JSON.stringify(nuevasEquipaciones)
    );
  }}
>
  <option value="Disponible">
    🟢 Disponible
  </option>

  <option value="Bajo Reserva">
    🟡 Bajo Reserva
  </option>
</select>
</td>

<td className="p-2">
  {equipacion.descripcion || "-"}
</td>

<td className="p-2">
  <Link
    href={`/gestion/equipaciones/editar/${equipacion.id}`}
  className="bg-yellow-500 text-white px-3 py-1 rounded inline-block"
>
  ✏️
</Link>
</td>

  <td className="p-2">
    <button
      onClick={() => {
        const ok = confirm(
          `¿Eliminar ${equipacion.equipo}?`
        );

  if (ok) {
  const nuevasEquipaciones = equipaciones.filter(
    (e) => e.id !== equipacion.id
  );

  setEquipaciones(nuevasEquipaciones);

  localStorage.setItem(
    "equipaciones",
    JSON.stringify(nuevasEquipaciones)
  );
}
      }}
      className="bg-red-600 text-white px-3 py-1 rounded"
    >
      🗑️
    </button>
  </td>
</tr>
  ))}
</tbody>
        </table>
      </div>
    </main>
  );
}