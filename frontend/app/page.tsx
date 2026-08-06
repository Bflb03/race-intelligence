export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-6xl font-bold text-green-500">
          🏁 Race Intelligence
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Plataforma de monitoramento climático e eventos naturais para
          autódromos e equipes de motorsport.
        </p>

        <button className="mt-10 rounded-xl bg-green-600 px-8 py-3 font-semibold hover:bg-green-700">
          Acessar Dashboard
        </button>
      </div>
    </main>
  );
}