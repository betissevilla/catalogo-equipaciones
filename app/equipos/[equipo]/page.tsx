"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function EquipoPage() {
  const params = useParams();

  const [equipo, setEquipo] = useState<any>(null);
  const [equipaciones, setEquipaciones] = useState<any[]>([]);
  const [filtroTemporada, setFiltroTemporada] =
    useState("Todas");

  useEffect(() => {
  const equiposGuardados = JSON.parse(
    localStorage.getItem("equipos") || "[]"
  );

  console.log("params.equipo =", params.equipo);
  console.log("equiposGuardados =", equiposGuardados);
const normalizar = (texto: string | undefined) =>
  (texto || "")
    .toLowerCase()
    .replace(/[.\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
    const slug = normalizar(
  params.equipo?.toString()
);

const encontrado = equiposGuardados.find(
  (e: any) =>
    normalizar(e.nombre) === slug
);

  console.log(
  "comparando:",
  encontrado?.nombre,
  params.equipo
);

setEquipo(encontrado);

  console.log("encontrado =", encontrado);

  const todasLasEquipaciones = JSON.parse(
    localStorage.getItem("equipaciones") || "[]"
  );

  if (encontrado) {
    const delEquipo = todasLasEquipaciones.filter(
      (e: any) =>
      e.equipo.toLowerCase() ===
encontrado.nombre.toLowerCase()
    );

    setEquipaciones(delEquipo);
  } else {
    setEquipaciones([]);
  }

}, [params.equipo]);
  if (!equipo) {
    return (
      <main className="p-8">
        <p>Equipo no encontrado.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <Link
        href="/equipaciones"
        className="text-blue-600 inline-block mb-6"
      >
        ← Volver
      </Link>

      <div className="flex items-center gap-4 mb-8">

        {equipo.escudo && (
          <img
            src={equipo.escudo}
            alt=""
            className="w-20 h-20 object-contain"
          />
        )}

        <div>

          <h1 className="text-4xl font-bold">
            {equipo.nombre}
          </h1>

          <p className="text-gray-500 mt-2">
            {equipaciones.length} equipaciones disponibles
          </p>

        </div>

      </div>

      <div className="border-b mb-8"></div>

      <div className="mb-8">

        <select
          value={filtroTemporada}
          onChange={(e) =>
            setFiltroTemporada(e.target.value)
          }
          className="border p-2 rounded"
        >
          <option value="Todas">
            Todas las temporadas
          </option>

          {[...new Set(
            equipaciones.map(
              (e) => e.temporada
            )
          )].map((temporada) => (

            <option
              key={temporada}
              value={temporada}
            >
              {temporada}
            </option>

          ))}

        </select>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {equipaciones
          .filter(
            (equipacion) =>
              filtroTemporada === "Todas" ||
              equipacion.temporada ===
                filtroTemporada
          )
          .map((equipacion) => (

            <Link
              key={equipacion.id}
              href={`/equipaciones/${equipacion.id}`}
              className="bg-white rounded-lg shadow p-4 block hover:shadow-xl"
            >

              <img
                src={equipacion.foto}
                alt={equipacion.equipo}
                className="w-full h-64 object-cover rounded"
              />

              <h2 className="text-xl font-bold mt-4">
                {equipacion.tipo}
              </h2>

              <p className="text-gray-500">
                {equipacion.temporada}
              </p>

              <p className="text-lg font-semibold mt-2">
                {equipacion.precio} €
              </p>

              <div className="mt-3">

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm">
                  {equipacion.estado}
                </span>

              </div>

            </Link>

          ))}

      </div>

    </main>
  );
}