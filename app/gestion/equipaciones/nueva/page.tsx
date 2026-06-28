"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function NuevaEquipacionPage() {
const [nombreArchivo, setNombreArchivo] = useState("");
const [equipo, setEquipo] = useState("");
const [busquedaEquipo, setBusquedaEquipo] =
  useState("");
const [nuevoEquipo, setNuevoEquipo] = useState("");
const [equipos, setEquipos] =
  useState<any[]>([]);
const [temporada, setTemporada] =
  useState("2025/2026");

const [competiciones, setCompeticiones] =
  useState<string[]>([]);

const [competicionesSeleccionadas,
setCompeticionesSeleccionadas] =
  useState<string[]>([]);
useEffect(() => {

  const competicionesGuardadas = JSON.parse(
    localStorage.getItem("competiciones") || "[]"
  );

  if (competicionesGuardadas.length === 0) {

    const iniciales = [
      "LaLiga",
      "Premier League",
      "Serie A",
      "Bundesliga",
      "Champions League",
    ];

    setCompeticiones(iniciales);

    localStorage.setItem(
      "competiciones",
      JSON.stringify(iniciales)
    );

  } else {

    setCompeticiones(competicionesGuardadas);

  }

  const equiposGuardados = JSON.parse(
    localStorage.getItem("equipos") || "[]"
  );

  setEquipos(equiposGuardados);

}, []);


const [tipo, setTipo] =
  useState("Local");
const [estado, setEstado] = useState("Disponible");
  const [descripcion, setDescripcion] = useState("");
  const [fotoPortada, setFotoPortada] = useState("");
  const [fotos, setFotos] = useState<string[]>([]);
  const [tipoTalla, setTipoTalla] =
  useState("Infantil");
  const tallasInfantil = [
  "2 (16#)",
  "4 (18#)",
  "6 (20#)",
  "8 (22#)",
  "10 (24#)",
  "12 (26#)",
  "14 (28#)",
];

const tallasAdulto = [
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "3XL",
  "4XL",
];
  const [stockTallas, setStockTallas] = useState({
  "2 (16#)": 0,
  "4 (18#)": 0,
  "6 (20#)": 0,
  "8 (22#)": 0,
  "10 (24#)": 0,
  "12 (26#)": 0,
  "14 (28#)": 0,
});
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        ➕ Nueva Equipación
      </h1>

      <Link
        href="/gestion/equipaciones"
        className="inline-block mb-6 text-blue-600"
      >
        ← Volver a Equipaciones
      </Link>

      <form
        className="bg-white p-6 rounded-lg shadow max-w-2xl"
        onSubmit={(e) => {
          e.preventDefault();

         const nuevaEquipacion = {
  id: Date.now(),
  equipo,
  escudo: equipos.find(
    (e) => e.nombre === equipo
  )?.escudo || "",
  foto: fotoPortada || fotos[0] || "/equipaciones/segunda.jpeg",
  fotos,
  temporada,
  competiciones: competicionesSeleccionadas,
  tipo,
  tipoTalla,
  precio: 24.99,
  stock: stockTallas,
  estado,
  descripcion,
};

          const existentes = JSON.parse(
            localStorage.getItem("equipaciones") || "[]"
          );

          localStorage.setItem(
            "equipaciones",
            JSON.stringify([
              ...existentes,
              nuevaEquipacion,
            ])
          );

          window.location.href =
            "/gestion/equipaciones";
        }}
      >
       
<div className="mb-4">

  <label className="block mb-2 font-semibold">
    Equipo
  </label>

  <div className="space-y-3">

    <input
      type="text"
      placeholder="🔍 Buscar equipo..."
      value={busquedaEquipo}
      onChange={(e) =>
        setBusquedaEquipo(e.target.value)
      }
      className="w-full border p-2 rounded"
    />

    <div className="max-h-64 overflow-y-auto border rounded">

  {equipos
    .filter((equipoItem) =>
      equipoItem.nombre
        .toLowerCase()
        .includes(
          busquedaEquipo.toLowerCase()
        )
    )
    .sort((a, b) =>
      a.nombre.localeCompare(b.nombre)
    )
    .map((equipoItem) => (

      <div
        key={equipoItem.nombre}
        className={`p-2 cursor-pointer hover:bg-slate-100 flex items-center gap-3 ${
          equipo === equipoItem.nombre
            ? "bg-blue-100"
            : ""
        }`}
        onClick={() =>
          setEquipo(equipoItem.nombre)
        }
      >
   
        {equipoItem.escudo && (
          <img
            src={equipoItem.escudo}
            alt=""
            className="w-8 h-8 object-contain"
          />
        )}

        <span>
          {equipoItem.nombre}
        </span>

      </div>

    ))}

</div>

  </div>

</div>
        <div className="mb-4">
  <label className="block mb-2 font-semibold">
    Temporada
  </label>

  <input
    type="text"
    value={temporada}
    onChange={(e) =>
      setTemporada(e.target.value)
    }
    className="w-full border p-2 rounded"
    placeholder="2025/2026"
  />
</div>
{equipo && (
  <div className="bg-green-100 text-green-700 p-3 rounded mt-3">

    Equipo seleccionado:

    <span className="font-bold ml-2">
      {equipo}
    </span>

  </div>
)}
<div className="mb-4">
  <label className="block mb-2 font-semibold">
    Competición
  </label>

 <div className="grid grid-cols-2 gap-2">
  {competiciones.map((competicion) => (
    <label
      key={competicion}
      className="flex items-center gap-2"
    >
      <input
        type="checkbox"
        checked={competicionesSeleccionadas.includes(
          competicion
        )}
        onChange={(e) => {
          if (e.target.checked) {
            setCompeticionesSeleccionadas([
              ...competicionesSeleccionadas,
              competicion,
            ]);
          } else {
            setCompeticionesSeleccionadas(
              competicionesSeleccionadas.filter(
                (c) => c !== competicion
              )
            );
          }
        }}
      />

      {competicion}
    </label>
  ))}
</div>
</div>

<div className="mb-4">
  <label className="block mb-2 font-semibold">
    Tipo
  </label>

  <select
    value={tipo}
    onChange={(e) =>
      setTipo(e.target.value)
    }
    className="w-full border p-2 rounded"
  >
    <option>Local</option>
    <option>Visitante</option>
    <option>Tercera</option>
    <option>Entrenamiento</option>
  </select>
</div>

<div className="mb-6">
  <label className="block mb-2 font-semibold">
    Tipo de Talla
  </label>

  <select
    value={tipoTalla}
    onChange={(e) =>
      setTipoTalla(e.target.value)
    }
    className="w-full border p-2 rounded mb-4"
  >
    <option>Infantil</option>
    <option>Adulto</option>
  </select>

  <label className="block mb-2 font-semibold">
    Stock por Tallas
  </label>

  <div className="grid grid-cols-2 gap-3">
    {(tipoTalla === "Infantil"
      ? tallasInfantil
      : tallasAdulto
    ).map((talla) => (
      <div key={talla}>
        <label className="text-sm font-medium">
          {talla}
        </label>

        <input
          type="number"
          min="0"
          value={
            stockTallas[
              talla as keyof typeof stockTallas
            ] || 0
          }
          onChange={(e) =>
            setStockTallas({
              ...stockTallas,
              [talla]: Number(e.target.value),
            })
          }
          className="w-full border p-2 rounded"
        />
      </div>
    ))}
  </div>
</div>

          <div className="mb-6">
  <label className="block mb-2 font-semibold">
    Estado
  </label>

  <select
  value={estado}
  onChange={(e) => setEstado(e.target.value)}
  className="w-full border p-2 rounded"
>
  <option value="Disponible">
  🟢 Disponible
</option>

<option value="Bajo Reserva">
  🟡 Bajo Reserva
</option>
</select>
</div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Descripción
          </label>

          <textarea
            className="w-full border p-2 rounded"
            rows={4}
            placeholder="Camiseta oficial temporada 2025/2026..."
            value={descripcion}
            onChange={(e) =>
              setDescripcion(e.target.value)
            }
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Foto de la Equipación
          </label>

          <label className="cursor-pointer bg-slate-200 px-4 py-2 rounded inline-block">
            📁 Seleccionar imágenes

            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const archivos = Array.from(
                  e.target.files || []
                );

                const fotosBase64 =
                  await Promise.all(
                    archivos.map(
                      (file) =>
                        new Promise<string>(
                          (resolve) => {
                            const reader =
                              new FileReader();

                            reader.onload =
                              () => {
                                resolve(
                                  reader.result as string
                                );
                              };

                            reader.readAsDataURL(
                              file
                            );
                          }
                        )
                    )
                  );

                setFotos((prevFotos) => [
                  ...prevFotos,
                  ...fotosBase64,
                ]);
if (!fotoPortada && fotosBase64.length > 0) {
  setFotoPortada(fotosBase64[0]);
}
                setNombreArchivo(
                  `${fotosBase64.length} foto(s) añadida(s)`
                );
              }}
            />
          </label>

          {nombreArchivo && (
            <p className="mt-2 text-sm text-gray-600">
              {nombreArchivo}
            </p>
          )}

          {fotos.length > 0 && (
            <div className="mt-4">
              <p className="font-semibold mb-2">
                Foto de portada
              </p>

              <img
                src={fotoPortada}
                alt="Portada"
                className="w-72 h-72 object-contain rounded-lg border"
              />
            </div>
          )}

          <div className="flex gap-2 flex-wrap mt-4">
            {fotos.map((foto, index) => (
              <div
                key={foto}
                className="flex flex-col items-center"
              >
                <img
                  src={foto}
                  alt=""
                  className={`w-24 h-24 object-cover rounded border-2 cursor-pointer ${
                    foto === fotoPortada
                      ? "border-green-600"
                      : "border-gray-300"
                  }`}
                  onClick={() => {
  setFotoPortada(foto);
}}
                />

                {foto === fotoPortada && (
                  <span className="text-xs text-green-600">
                    ⭐ Portada
                  </span>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setFotos(
                      fotos.filter(
                        (_, i) => i !== index
                      )
                    )
                  }
                  className="mt-1 text-xs bg-red-600 text-white px-2 py-1 rounded"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Guardar Equipación
        </button>
      </form>
    </main>
  );
}