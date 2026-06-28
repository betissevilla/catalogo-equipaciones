"use client";

import { useEffect, useState } from "react";

export default function PedidosPage() {
  const [pedidos, setPedidos] =
    useState<any[]>([]);

  useEffect(() => {
    const guardadas = JSON.parse(
      localStorage.getItem(
        "reservas"
      ) || "[]"
    );

    setPedidos(guardadas);
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        📦 Pedidos
      </h1>

      <div className="space-y-4">

        {pedidos.length === 0 && (
          <p>
            No hay pedidos.
          </p>
        )}

        {pedidos.map(
          (pedidos) => (
            <div
              key={pedidos.id}
              className="border rounded p-4"
            >
              <p>
                <strong>
                  Cliente:
                </strong>{" "}
                {pedidos.cliente}
              </p>

              <p>
                <strong>
                  Tipo:
                </strong>{" "}
                {pedidos.tipoCliente}
              </p>

              <p>
                <strong>
                  Equipo:
                </strong>{" "}
                {pedidos.equipo}
              </p>

              <p>
                <strong>
                  Talla:
                </strong>{" "}
                {pedidos.talla}
              </p>

              <p>
                <strong>
                  Fecha:
                </strong>{" "}
                {pedidos.fecha}
              </p>

            </div>
          )
        )}

      </div>
    </main>
  );
}