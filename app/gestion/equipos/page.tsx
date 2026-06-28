"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function EquiposPage() {
  const [equipos, setEquipos] =
    useState<any[]>([]);
  const [busquedaEquipo, setBusquedaEquipo] =
  useState("");
  const [nuevoEquipo, setNuevoEquipo] =
    useState("");
   const [editandoEquipo, setEditandoEquipo] =
  useState("");
  const [nuevoEscudo, setNuevoEscudo] =
  useState("");
    const [nuevoNombre, setNuevoNombre] =
  useState(""); 
   const [escudo, setEscudo] =
  useState(""); 

  useEffect(() => {
    const guardados = JSON.parse(
      localStorage.getItem("equipos") || "[]"
    );

    if (guardados.length === 0) {
      const iniciales = [
  { nombre: "Real Madrid", escudo: "" },
  { nombre: "FC Barcelona", escudo: "" },
  { nombre: "Atlético de Madrid", escudo: "" },
  { nombre: "Real Betis", escudo: "" },
  { nombre: "Sevilla FC", escudo: "" },
  { nombre: "Valencia CF", escudo: "" },
  { nombre: "Athletic Club", escudo: "" },
  { nombre: "Real Sociedad", escudo: "" },
  { nombre: "Villarreal CF", escudo: "" },
  { nombre: "Girona FC", escudo: "" },

  { nombre: "Manchester City", escudo: "" },
  { nombre: "Liverpool", escudo: "" },
  { nombre: "Arsenal", escudo: "" },
  { nombre: "Chelsea", escudo: "" },
  { nombre: "Manchester United", escudo: "" },
  { nombre: "Tottenham", escudo: "" },
  { nombre: "Newcastle United", escudo: "" },

  { nombre: "Juventus", escudo: "" },
  { nombre: "Inter", escudo: "" },
  { nombre: "AC Milan", escudo: "" },
  { nombre: "Napoli", escudo: "" },
  { nombre: "Roma", escudo: "" },

  { nombre: "Bayern Múnich", escudo: "" },
  { nombre: "Borussia Dortmund", escudo: "" },
  { nombre: "Bayer Leverkusen", escudo: "" },

  { nombre: "Paris Saint-Germain", escudo: "" },
  { nombre: "Olympique Marsella", escudo: "" },

  { nombre: "Benfica", escudo: "" },
  { nombre: "Porto", escudo: "" },
  { nombre: "Sporting CP", escudo: "" },

  { nombre: "Ajax", escudo: "" },
  { nombre: "PSV Eindhoven", escudo: "" },

  { nombre: "Galatasaray", escudo: "" },
  { nombre: "Fenerbahçe", escudo: "" },

  { nombre: "Al Nassr", escudo: "" },
  { nombre: "Al Hilal", escudo: "" },

  { nombre: "Inter Miami", escudo: "" },

  { nombre: "Boca Juniors", escudo: "" },
  { nombre: "River Plate", escudo: "" },

  { nombre: "Flamengo", escudo: "" },
  { nombre: "Palmeiras", escudo: "" },

  { nombre: "Club América", escudo: "" },
  { nombre: "Chivas Guadalajara", escudo: "" }
];

      setEquipos(iniciales);

      localStorage.setItem(
        "equipos",
        JSON.stringify(iniciales)
      );
    } else {
      setEquipos(guardados);
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        ⚽ Gestión de Equipos
      </h1>

      <Link
        href="/gestion"
        className="text-blue-600 mb-6 inline-block"
      >
        ← Volver
      </Link>

      <div className="bg-white rounded-lg shadow p-6 max-w-3xl">
<div className="mb-6">

  <input
    type="text"
    placeholder="🔍 Buscar equipo..."
    value={busquedaEquipo}
    onChange={(e) =>
      setBusquedaEquipo(e.target.value)
    }
    className="w-full border p-2 rounded"
  />
<input
  type="file"
  accept="image/*"
  onChange={(e) => {

    const archivo =
      e.target.files?.[0];

    if (archivo) {

      const reader =
        new FileReader();

      reader.onload = () => {

        setNuevoEscudo(
          reader.result as string
        );

      };

      reader.readAsDataURL(
        archivo
      );

    }

  }}
  className="border p-2 rounded"
/>
</div>
<div className="mb-6">

  <input
    type="text"
    placeholder="Nuevo equipo"
    value={nuevoEquipo}
    onChange={(e) =>
      setNuevoEquipo(e.target.value)
    }
    className="border p-2 rounded flex-1"
  />

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const archivo = e.target.files?.[0];

      if (archivo) {
        const reader = new FileReader();

        reader.onload = () => {
          setEscudo(
            reader.result as string
          );
        };

        reader.readAsDataURL(archivo);
      }
    }}
    className="border p-2 rounded"
  />

  <button
    onClick={() => {
      if (
        nuevoEquipo &&
        !equipos.some(
          (e) => e.nombre === nuevoEquipo
        )
      ) {
        const nuevos = [
          ...equipos,
          {
            nombre: nuevoEquipo,
            escudo,
          },
        ];

        setEquipos(nuevos);

        localStorage.setItem(
          "equipos",
          JSON.stringify(nuevos)
        );

        setNuevoEquipo("");
        setEscudo("");
      }
    }}
    className="bg-green-600 text-white px-4 rounded"
  >
    Añadir
  </button>

</div>

<div className="space-y-3">

  {equipos
    .filter((equipo) =>
      equipo.nombre
        .toLowerCase()
        .includes(
          busquedaEquipo.toLowerCase()
        )
    )
    .sort((a, b) =>
      a.nombre.localeCompare(b.nombre)
    )
    .map((equipo) => (

      <div
        key={equipo.nombre}
        className="border rounded p-3 flex justify-between items-center"
      >

        <div>

          <div className="flex items-center gap-3">

            {equipo.escudo && (
              <img
                src={equipo.escudo}
                alt=""
                className="w-10 h-10 object-contain"
              />
            )}

            <span className="font-semibold">
              {equipo.nombre}
            </span>

          </div>

          {editandoEquipo === equipo.nombre && (

            <div className="mt-3 flex gap-2">

              <input
                type="text"
                value={nuevoNombre}
                onChange={(e) =>
                  setNuevoNombre(
                    e.target.value
                  )
                }
                className="border p-2 rounded"
              />
          <input
  type="file"
  accept="image/*"
  onChange={(e) => {

    const archivo =
      e.target.files?.[0];

    if (archivo) {

      const reader =
        new FileReader();

      reader.onload = () => {

        setNuevoEscudo(
          reader.result as string
        );

      };

      reader.readAsDataURL(
        archivo
      );

    }

  }}
  className="border p-2 rounded"
/>
              <button
                onClick={() => {

                  const nuevos =
  equipos.map((e) =>
    e.nombre === equipo.nombre
      ? {
          ...e,
          nombre: nuevoNombre,
          escudo: nuevoEscudo,
        }
      : e
  );

                  setEquipos(nuevos);

                  localStorage.setItem(
                    "equipos",
                    JSON.stringify(nuevos)
                  );

                  setEditandoEquipo("");

                }}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Guardar
              </button>

            </div>

          )}

        </div>

        <div className="flex gap-2">

          <button
            onClick={() => {

  setEditandoEquipo(
    equipo.nombre
  );

  setNuevoNombre(
    equipo.nombre
  );

  setNuevoEscudo(
    equipo.escudo
  );

}}
            className="bg-yellow-500 text-white px-3 py-1 rounded"
          >
            ✏
          </button>

          <button
        onClick={() => {

  setEditandoEquipo(
    equipo.nombre
  );

  setNuevoNombre(
    equipo.nombre
  );

  setNuevoEscudo(
    equipo.escudo
  );

}}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            🗑
          </button>

        </div>

      </div>

    ))}
</div>

</div>

</main>
);
}
