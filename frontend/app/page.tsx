export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Cabeçalho */}
      <header className="border-b border-slate-800 p-5">
        <h1 className="text-3xl font-bold text-green-500">
          🏁 Race Intelligence
        </h1>
      </header>

      <div className="flex">

        {/* Menu */}
        <aside className="w-64 border-r border-slate-800 p-6 min-h-screen">

          <ul className="space-y-5">

            <li>🏠 Dashboard</li>

            <li>🛰 Eventos NASA</li>

            <li>🌦 Clima</li>

            <li>🏎 Autódromos</li>

            <li>🚨 Alertas</li>

            <li>⚙ Configurações</li>

          </ul>

        </aside>

        {/* Conteúdo */}

        <section className="flex-1 p-8">

          <div className="grid grid-cols-2 gap-6">

            <div className="rounded-xl bg-slate-900 h-64 p-5">
              🗺️ Mapa
            </div>

            <div className="rounded-xl bg-slate-900 h-64 p-5">
              🌦 Clima
            </div>

            <div className="rounded-xl bg-slate-900 h-64 p-5">
              🛰 Eventos NASA
            </div>

            <div className="rounded-xl bg-slate-900 h-64 p-5">
              🚨 Alertas
            </div>

          </div>

        </section>

      </div>

    </main>
  );
}