type DashboardCardProps = {
  title: string;
  description: string;
};

export default function DashboardCard({
  title,
  description,
}: DashboardCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg hover:border-green-500 transition-all">
      <h2 className="text-xl font-bold text-white">{title}</h2>

      <p className="mt-3 text-gray-400">
        {description}
      </p>
    </div>
  );
}