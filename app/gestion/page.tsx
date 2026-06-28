import Link from "next/link";
export default function GestionPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        ⚽ CAMISETEO FUTBOLERO
      </h1>

      <h2 className="text-2xl mb-8">
  Panel de Administración
</h2>

<div className="grid grid-cols-2 gap-4 max-w-4xl">

  <Link href="/gestion/equipaciones">
    <div className="bg-white p-6 rounded-lg shadow hover:bg-blue-50 cursor-pointer">
      👕 Equipaciones
    </div>
  </Link>
  <Link href="/gestion/equipos">
  <div className="bg-white p-6 rounded-lg shadow hover:bg-blue-50 cursor-pointer">
    ⚽ Equipos
  </div>
</Link>

<Link href="/gestion/competiciones">
  <div className="bg-white p-6 rounded-lg shadow hover:bg-blue-50 cursor-pointer">
    🏆 Competiciones
  </div>
</Link>
<Link
  href="/gestion/reservas"
  className="border rounded-lg p-6 bg-white shadow hover:shadow-lg"
>
  📌 Reservas
</Link>

<Link
  href="/gestion/pedidos"
  className="border rounded-lg p-6 bg-white shadow hover:shadow-lg"
>
  📦 Pedidos
</Link>

<Link
  href="/gestion/clientes"
  className="border rounded-lg p-6 bg-white shadow hover:shadow-lg"
>

👥 clientes
</Link>
    
      </div>
    </main>
  );
}