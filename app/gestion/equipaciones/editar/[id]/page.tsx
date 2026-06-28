"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditarEquipacionPage() {
  const params = useParams();

  const [equipo, setEquipo] = useState("");
  const [precio, setPrecio] = useState(0);

  const [tipoTalla, setTipoTalla] =
    useState("Infantil");
    
  const [competiciones, setCompeticiones] =
  useState<string[]>([]);
  const [competicionesSeleccionadas,
setCompeticionesSeleccionadas] =
  useState<string[]>([]);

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

  const [stockTallas, setStockTallas] =
    useState<Record<string, number>>({});

  const [estado, setEstado] = useState("Disponible");
  const [descripcion, setDescripcion] = useState("");
  const [fotos, setFotos] = useState<string[]>([]);
  const [fotoPortada, setFotoPortada] = useState("");
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => {
  const equipaciones = JSON.parse(
    localStorage.getItem("equipaciones") || "[]"
  );

  const competicionesGuardadas = JSON.parse(
    localStorage.getItem("competiciones") || "[]"
  );

  setCompeticiones(competicionesGuardadas);

  const equipacion = equipaciones.find(
    (e: any) => e.id.toString() === params.id
  );

  if (equipacion) {

    setCompeticionesSeleccionadas(
      equipacion.competiciones || []
    );

    setEquipo(equipacion.equipo);
    setPrecio(equipacion.precio);

    if (
      typeof equipacion.stock === "object" &&
      equipacion.stock !== null
    ) {
      setStockTallas(equipacion.stock);
    }

    setTipoTalla(
      equipacion.tipoTalla || "Infantil"
    );

    setEstado(equipacion.estado);
    setDescripcion(equipacion.descripcion || "");
    setFotos(equipacion.fotos || []);

    setFotoPortada(
      equipacion.foto ||
      equipacion.fotos?.[0] ||
      ""
    );
  }

}, [params.id]);

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        ✏️ Editar Equipación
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

          const equipaciones = JSON.parse(
            localStorage.getItem("equipaciones") || "[]"
          );

          const nuevasEquipaciones = equipaciones.map(
            (eq: any) =>
              eq.id.toString() === params.id
                ? {
                    ...eq,
                    equipo,
                    precio,
                    competiciones: competicionesSeleccionadas,
                    tipoTalla,
                    stock: stockTallas,
                    estado,
                    descripcion,
                    fotos,
                    foto:
  fotoPortada ||
  fotos[0] ||
  eq.foto,
                  }
                : eq
          );

          localStorage.setItem(
            "equipaciones",
            JSON.stringify(nuevasEquipaciones)
          );

          window.location.href =
            "/gestion/equipaciones";
        }}
      >
        <div className="mb-4">
          <label className="block mb-2 font-semibold">
            Equipo
          </label>

          <input
            type="text"
            value={equipo}
            onChange={(e) =>
              setEquipo(e.target.value)
            }
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">
            Precio
          </label>

          <input
            type="number"
            value={precio}
            onChange={(e) =>
              setPrecio(Number(e.target.value))
            }
            className="w-full border p-2 rounded"
          />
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
        <label>{talla}</label>

        <input
          type="number"
          value={stockTallas[talla] || 0}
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
    Competiciones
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
        

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Estado
          </label>

          <select
            value={estado}
            onChange={(e) =>
              setEstado(e.target.value)
            }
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
            value={descripcion}
            onChange={(e) =>
              setDescripcion(e.target.value)
            }
            className="w-full border p-2 rounded"
            rows={4}
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Fotos
          </label>

          <label className="cursor-pointer bg-slate-200 px-4 py-2 rounded inline-block">
  📁 Seleccionar fotos

  <input
    type="file"
    multiple
    accept="image/*"
    className="hidden"
    onChange={async (e) => {
  setSubiendo(true);

  const archivos = Array.from(
    e.target.files || []
  );

  const fotosBase64 = await Promise.all(
    archivos.map(
      (file) =>
        new Promise<string>((resolve) => {
          const reader = new FileReader();

          reader.onload = () => {
            resolve(reader.result as string);
          };

          reader.readAsDataURL(file);
        })
    )
  );

  setFotos((prevFotos) => [
    ...prevFotos,
    ...fotosBase64,
  ]);

  setSubiendo(false);
}}
  />
</label>
{subiendo && (
  <div className="mt-4">
    <p className="text-sm text-gray-600 mb-2">
      Procesando fotos...
    </p>

    <div className="w-full bg-gray-200 rounded-full h-3">
      <div className="bg-blue-600 h-3 rounded-full w-full animate-pulse"></div>
    </div>
  </div>
)}
        </div>
{fotos.length > 0 && (
  <div className="mb-6">
    <p className="font-semibold mb-2">
      Foto de portada
    </p>

    <img
      src={fotos[0]}
      alt="Portada"
      className="w-64 h-64 object-contain rounded-lg border"
    />
  </div>
)}
        <div className="flex gap-2 flex-wrap mb-6">
          
         {fotos.map((foto, index) => (
<div key={foto} className="relative">    <img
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

    <button
      type="button"
      onClick={() =>
        setFotos(
          fotos.filter((_, i) => i !== index)
        )
      }
      className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6"
    >
      ×
    </button>

    {foto === fotoPortada && (
      <div className="text-xs text-green-600 text-center mt-1">
        ⭐ Portada
      </div>
    )}
  </div>
))}
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Guardar Cambios
        </button>
      </form>
    </main>
  );
}