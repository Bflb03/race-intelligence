"use client";

interface Props {
  activeTool: string;
  setActiveTool: (tool: string) => void;
}

const tools = [
  {
    id: "layers",
    icon: "🗂️",
    title: "Camadas",
  },
  {
    id: "weather",
    icon: "🌤️",
    title: "Clima",
  },
  {
    id: "rain",
    icon: "🌧️",
    title: "Radar",
  },
  {
    id: "wind",
    icon: "💨",
    title: "Vento",
  },
  {
    id: "nasa",
    icon: "🛰️",
    title: "NASA",
  },
  {
    id: "circuits",
    icon: "🏁",
    title: "Circuitos",
  },
];

export default function MapToolbar({
  activeTool,
  setActiveTool,
}: Props) {
  return (
    <div
      className="
        absolute
        left-4
        top-4
        z-[1200]
        flex
        flex-col
        gap-3
      "
    >
      {tools.map((tool) => (
        <button
          key={tool.id}
          title={tool.title}
          onClick={() => setActiveTool(tool.id)}
          className={`
            h-12
            w-12
            rounded-xl
            border
            text-xl
            shadow-xl
            transition-all

            ${
              activeTool === tool.id
                ? "bg-green-600 border-green-400 scale-105"
                : "bg-slate-900 border-slate-700 hover:bg-slate-800"
            }
          `}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  );
}