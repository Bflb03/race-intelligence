export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r border-slate-800 bg-slate-900 p-6">

      <h2 className="mb-8 text-sm uppercase text-gray-500">
        Navegação
      </h2>

      <nav>

        <ul className="space-y-5">

          <li className="cursor-pointer hover:text-green-500">
            🏠 Dashboard
          </li>

          <li className="cursor-pointer hover:text-green-500">
            🛰 Eventos NASA
          </li>

          <li className="cursor-pointer hover:text-green-500">
            🌦 Clima
          </li>

          <li className="cursor-pointer hover:text-green-500">
            🏎 Autódromos
          </li>

          <li className="cursor-pointer hover:text-green-500">
            🚨 Alertas
          </li>

          <li className="cursor-pointer hover:text-green-500">
            ⚙ Configurações
          </li>

        </ul>

      </nav>

    </aside>
  );
}