import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold mb-4">
        ⚽ CAMISETEO FUTBOLERO
      </h1>

      <p className="text-xl text-gray-600 mb-10">
        Gestión de camisetas de fútbol
      </p>

      <div className="flex gap-4">
        <Link
          href="/gestion"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Entrar como Administrador
        </Link>

        <Link
          href="/equipaciones"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Acceder al Catálogo
        </Link>
      </div>
    </main>
  );
}