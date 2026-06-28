"use client";

import { useState } from "react";

export default function AccesoClientePage() {

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        🔐 Acceso Privado
      </h1>

      <div className="bg-white p-6 rounded-lg shadow max-w-md">

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="border p-2 rounded w-full mb-4"
        />

        <button
  onClick={() => {

    const vipGuardados = JSON.parse(
      localStorage.getItem(
        "clientesVIP"
      ) || "[]"
    );

    const vip = vipGuardados.find(
      (v: any) =>
        v.password === password
    );

    if (vip) {

      localStorage.setItem(
        "tipoCliente",
        "VIP"
      );

      window.location.href =
        "/equipaciones";

      return;
    }

    const passwordPrivada =
      localStorage.getItem(
        "password24h"
      ) || "";

    if (
      password === passwordPrivada
    ) {

      localStorage.setItem(
        "tipoCliente",
        "TEMPORAL"
      );

      window.location.href =
        "/equipaciones";

      return;
    }

    setError(
      "Contraseña incorrecta"
    );

  }}
  className="bg-blue-600 text-white px-4 py-2 rounded w-full"
>
  Entrar
</button>

        {error && (
          <p className="text-red-600 mt-4">
            {error}
          </p>
        )}

      </div>

    </main>
  );
}