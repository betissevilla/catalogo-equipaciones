"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CompeticionesPage() {
  const [competiciones, setCompeticiones] = useState<string[]>([]);
  const [nuevaCompeticion, setNuevaCompeticion] = useState("");

  useEffect(() => {
    const guardadas = JSON.parse(
      localStorage.getItem("competiciones") || "[]"
    );

    if (guardadas.length === 0) {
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
      setCompeticiones(guardadas);
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        ⚽ Gestión de Competiciones
      </h1>

      <Link
        href="/gestion"
        className="text-blue-600 inline-block mb-6"
      >
        ← Volver
      </Link>

      <div className="bg-white rounded-lg shadow p-6 max-w-2xl">

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Nueva competición"
            value={nuevaCompeticion}
            onChange={(e) =>
              setNuevaCompeticion(e.target.value)
            }
            className="border p-2 rounded flex-1"
          />

          <button
            onClick={() => {
              if (
                nuevaCompeticion &&
                !competiciones.includes(
                  nuevaCompeticion
                )
              ) {
                const nuevas = [
                  ...competiciones,
                  nuevaCompeticion,
                ];

                setCompeticiones(nuevas);

                localStorage.setItem(
                  "competiciones",
                  JSON.stringify(nuevas)
                );

                setNuevaCompeticion("");
              }
            }}
            className="bg-green-600 text-white px-4 rounded"
          >
            Añadir
          </button>
        </div>

        <div className="space-y-3">
          {competiciones.map((competicion) => (
            <div
              key={competicion}
              className="flex justify-between items-center border rounded p-3"
            >
              <span>{competicion}</span>

              <button
                onClick={() => {
                  const nuevas =
                    competiciones.filter(
                      (c) =>
                        c !== competicion
                    );

                  setCompeticiones(nuevas);

                  localStorage.setItem(
                    "competiciones",
                    JSON.stringify(nuevas)
                  );
                }}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}