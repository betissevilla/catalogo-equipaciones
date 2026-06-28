"use client";

import { useEffect, useState } from "react";

export default function ReservasPage() {

  const [reservas, setReservas] =
    useState<any[]>([]);

  const [
    reservasSeleccionadas,
    setReservasSeleccionadas
  ] = useState<number[]>([]);

  useEffect(() => {

    const guardadas = JSON.parse(
      localStorage.getItem(
        "reservas"
      ) || "[]"
    );

    setReservas(
      guardadas
    );

  }, []);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        📌 Reservas
      </h1>

      <div className="space-y-4">

        {reservas.length === 0 && (
          <p>
            No hay reservas.
          </p>
        )}

        {reservas.map(
             (reserva) => (
    
            <div
  key={reserva.id}
  className={`border rounded p-4 ${
    reserva.estado === "Confirmada"
      ? "bg-green-50"
      : "bg-yellow-50"
  }`}
>
              <p>
                <strong>
                  Cliente:
                </strong>{" "}
                {reserva.cliente}
              </p>

              <p>
  <strong>Teléfono:</strong>{" "}
  {reserva.telefono}
</p>

              <p>
                <strong>
                  Equipo:
                </strong>{" "}
                {reserva.equipo}
              </p>

              <p>
                <strong>
                  Talla:
                </strong>{" "}
                {reserva.talla}
              </p>
            <p>
  <strong>Estado:</strong>{" "}
  {reserva.estado}
</p>

{reserva.fechaLimite && (
  <p>
    <strong>Recoger antes de:</strong>{" "}
    {reserva.fechaLimite}
  </p>
)}
<div className="flex items-center gap-3 mb-3">

  <input
    type="checkbox"
    checked={
      reservasSeleccionadas.includes(
        reserva.id
      )
    }
    onChange={(e) => {

      if (e.target.checked) {

        setReservasSeleccionadas([
          ...reservasSeleccionadas,
          reserva.id,
        ]);

      } else {

        setReservasSeleccionadas(
          reservasSeleccionadas.filter(
            (id) =>
              id !== reserva.id
          )
        );

      }

    }}
  />

  <span className="font-semibold">
    Seleccionar reserva
  </span>
<div className="border-t mt-8 pt-6">

  <div className="flex gap-3 mb-4">

    

  </div>

  <div className="flex flex-wrap gap-3">

    
      </div>

  </div>
</div>

              <p>
                <strong>
                  Fecha:
                </strong>{" "}
                {reserva.fecha}
              </p>
        
            </div>
          
          )
           )}

      </div>
     <div className="flex flex-wrap gap-2 mt-3">

 </div> 
<div className="border-t mt-8 pt-6">
    <p className="mt-4 text-gray-600">
    Reservas seleccionadas:{" "}
    {reservasSeleccionadas.length}
  </p>

  <h2 className="text-xl font-bold mb-4">
    Acciones sobre reserva seleccionada
  </h2>

  <div className="flex flex-wrap gap-3">

    <button
  onClick={() => {

    const nuevasReservas =
      reservas.map((r) =>

        reservasSeleccionadas.includes(
          r.id
        )
          ? {
    ...r,
    estado: "Confirmada",
    fechaLimite:
      new Date(
        Date.now() +
        24 * 60 * 60 * 1000
      ).toLocaleString(),

    mensajeEnviado: false,
    fechaMensaje: null,
  }
          : r
      );
      const seleccionadas =
  nuevasReservas.filter(
    (r) =>
      reservasSeleccionadas.includes(
        r.id
      )
  );

if (seleccionadas.length === 1) {

  const r = seleccionadas[0];

  window.open(
    `https://wa.me/34${r.telefono}?text=${encodeURIComponent(
      `Hola ${r.cliente}.

Tu reserva ha sido confirmada.

⚽ Equipación: ${r.equipo}
📏 Talla: ${r.talla}

⏳ Disponible hasta:

${r.fechaLimite}

Gracias por confiar en Camiseteo Futbolero.`
    )}`
  );

}

    setReservas(
      nuevasReservas
    );

    localStorage.setItem(
      "reservas",
      JSON.stringify(
        nuevasReservas
      )
    );

  }}
  className="bg-green-600 text-white px-4 py-2 rounded"
>
  ✅ Confirmar
</button>

        <button
  onClick={() => {

    const seleccionadas =
      reservas.filter((r) =>
        reservasSeleccionadas.includes(
          r.id
        )
      );

    const ventas = JSON.parse(
      localStorage.getItem(
        "ventas"
      ) || "[]"
    );

    const nuevasVentas = [
      ...ventas,
      ...seleccionadas.map((r) => ({
        ...r,
        fechaVenta:
          new Date().toLocaleString(),
      })),
    ];

    localStorage.setItem(
      "ventas",
      JSON.stringify(
        nuevasVentas
      )
    );

    const nuevasReservas =
      reservas.filter(
        (r) =>
          !reservasSeleccionadas.includes(
            r.id
          )
      );

    setReservas(
      nuevasReservas
    );

    localStorage.setItem(
      "reservas",
      JSON.stringify(
        nuevasReservas
      )
    );

    setReservasSeleccionadas([]);

  }}
  className="bg-green-700 text-white px-4 py-2 rounded"
>
  ✅ Entregada
</button>

    <button
      className="bg-yellow-500 text-white px-4 py-2 rounded"
    >
      ⏳ Ampliar plazo
    </button>

    <button
  onClick={() => {

    if (
      !confirm(
        "¿Cancelar las reservas seleccionadas?"
      )
    ) {
      return;
    }

    const nuevasReservas =
      reservas.filter(
        (r) =>
          !reservasSeleccionadas.includes(
            r.id
          )
      );

    setReservas(
      nuevasReservas
    );

    localStorage.setItem(
      "reservas",
      JSON.stringify(
        nuevasReservas
      )
    );

    setReservasSeleccionadas([]);

  }}
  className="bg-red-600 text-white px-4 py-2 rounded"
>
  ❌ Cancelar
</button>

  </div>

</div>
    </main>
   );
}
