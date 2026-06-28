"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ClientesPage() {
  const [password24h, setPassword24h] =
    useState("");

  const [clientesVIP, setClientesVIP] =
    useState<any[]>([]);

  const [nuevoVIP, setNuevoVIP] =
    useState("");

  const [passwordVIP, setPasswordVIP] =
    useState("");
    const [telefonoVIP, setTelefonoVIP] =
  useState("");
  const [tipoClienteNuevo, setTipoClienteNuevo] =
  useState("Normal");
  const [descuentoVIP, setDescuentoVIP] =
  useState("15");
  useEffect(() => {
    const passwordGuardada =
      localStorage.getItem(
        "password24h"
      ) || "";

    setPassword24h(
      passwordGuardada
    );

    const vipGuardados = JSON.parse(
      localStorage.getItem(
        "clientesVIP"
      ) || "[]"
    );

    setClientesVIP(
      vipGuardados
    );
    const descuentoGuardado =
  localStorage.getItem(
    "descuentoVIP"
  ) || "15";

setDescuentoVIP(
  descuentoGuardado
);
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        🔐 Gestión de Clientes
      </h1>

      <Link
        href="/gestion"
        className="text-blue-600 inline-block mb-6"
      >
        ← Volver
      </Link>

      <div className="bg-white p-6 rounded-lg shadow max-w-3xl">

        <h2 className="text-2xl font-semibold mb-4">
          Contraseña temporal (24h)
        </h2>

        <div className="flex gap-3 mb-8">

          <input
            type="text"
            value={password24h}
            onChange={(e) =>
              setPassword24h(
                e.target.value
              )
            }
            className="border p-2 rounded flex-1"
            placeholder="Contraseña temporal"
          />

          <button
            onClick={() => {
              localStorage.setItem(
                "password24h",
                password24h
              );

              alert(
                "Contraseña guardada"
              );
            }}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Guardar
          </button>
          

        </div>

        <div className="border-t pt-6">
            <div className="border-t pt-6 mb-8">

  <h2 className="text-2xl font-semibold mb-4">
    👑 Descuento VIP
  </h2>

  <div className="flex gap-3">

    <input
      type="number"
      value={descuentoVIP}
      onChange={(e) =>
        setDescuentoVIP(
          e.target.value
        )
      }
      className="border p-2 rounded w-32"
    />

    <button
      onClick={() => {

        localStorage.setItem(
          "descuentoVIP",
          descuentoVIP
        );

        alert(
          "Descuento guardado"
        );

      }}
      className="bg-green-600 text-white px-4 rounded"
    >
      Guardar descuento
    </button>

  </div>

</div>
          <h2>👥 Clientes</h2>

          <div className="flex gap-3 mb-6">

            <input
              type="text"
              placeholder="Nombre"
              value={nuevoVIP}
              onChange={(e) =>
                setNuevoVIP(
                  e.target.value
                )
              }
              className="border p-2 rounded flex-1"
            />

            <input
              type="text"
              placeholder="Contraseña VIP"
              value={passwordVIP}
              onChange={(e) =>
                setPasswordVIP(
                  e.target.value
                )
              }
              className="border p-2 rounded flex-1"
            />
            <input
  type="text"
  placeholder="Teléfono"
  value={telefonoVIP}
  onChange={(e) =>
    setTelefonoVIP(
      e.target.value
    )
  }
  className="border p-2 rounded flex-1"
/>
           <select
  value={tipoClienteNuevo}
  onChange={(e) =>
    setTipoClienteNuevo(e.target.value)
  }
  className="border p-2 rounded"
>
  <option value="Normal">
    👤 Normal
  </option>

  <option value="VIP">
    👑 VIP
  </option>
</select>
            <button
              onClick={() => {

                if (
                  !nuevoVIP ||
                  !passwordVIP
                )
                  return;

                const nuevos = [
                  ...clientesVIP,
                 {
  id: Date.now(),
  nombre: nuevoVIP,
  password: passwordVIP,
  telefono: telefonoVIP,
  tipo: tipoClienteNuevo,
  compras: 0,
  reservas: 0,
}
                ];

                setClientesVIP(
                  nuevos
                );

                localStorage.setItem(
                  "clientesVIP",
                  JSON.stringify(
                    nuevos
                  )
                );

                setNuevoVIP("");
                setPasswordVIP("");
                setTelefonoVIP("");
              }}
              className="bg-green-600 text-white px-4 rounded"
            >
              Añadir Cliente
            </button>

          </div>

          <div className="space-y-2">

            {clientesVIP.map(
              (cliente) => (

                <div
                  key={cliente.id}
                  className="border rounded p-3 flex justify-between"
                >
                  <div>
                    <p className="font-semibold">
                      {cliente.nombre}
                    </p>
                  <p className="font-semibold">
  {cliente.tipo === "VIP"
    ? "👑 VIP"
    : "👤 Normal"}
</p>
                    <p className="text-gray-500 text-sm">
                      {cliente.password}
                    </p>

                    <p className="text-gray-500 text-sm">
  📞 {cliente.telefono}
</p>
<p className="text-sm mt-1">
  Tipo: {cliente.tipo}
</p>

<p className="text-sm">
  Compras: {cliente.compras || 0}
</p>

<p className="text-sm">
  Reservas: {cliente.reservas || 0}
</p>

<button
  onClick={() => {

    const nuevosClientes =
      clientesVIP.map((c) =>

        c.id === cliente.id
          ? {
              ...c,
              tipo:
                c.tipo === "VIP"
                  ? "Normal"
                  : "VIP",
            }
          : c
      );

    setClientesVIP(
      nuevosClientes
    );

    localStorage.setItem(
      "clientesVIP",
      JSON.stringify(
        nuevosClientes
      )
    );

  }}
  className="bg-yellow-500 text-white px-3 py-1 rounded mt-3"
>
  {cliente.tipo === "VIP"
    ? "⬇️ Pasar a Normal"
    : "👑 Convertir en VIP"}
</button>

</div>
                  </div>
                

              )
            )}

          </div>

        </div>

      </div>

    </main>
  );
}