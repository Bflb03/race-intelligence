"use client";

export default function Legend() {
  return (
    <div className="absolute bottom-5 left-5 z-[1000] rounded-xl border border-slate-700 bg-slate-900/95 p-4 text-sm text-white shadow-xl">

      <h3 className="mb-3 font-bold">
        Legenda
      </h3>

      <div className="space-y-2">

        <div>🏁 Autódromo</div>

        <div>🔥 Incêndio</div>

        <div>🌪️ Tempestade</div>

        <div>🌊 Enchente</div>

        <div>🌋 Vulcão</div>

        <div>🧊 Gelo</div>

        <div>🌫️ Poeira</div>

        <div>🛰️ Outros</div>

      </div>

    </div>
  );
}