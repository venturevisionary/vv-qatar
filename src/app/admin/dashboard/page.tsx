const cards = [
  "Leads Today",
  "Pending Inquiries",
  "Popular Countries",
  "Upcoming Callbacks",
];

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Dashboard
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">
            Admin module foundation
          </h1>
          <p className="max-w-3xl text-slate-300">
            This route will grow into the protected KPI overview for leads, content
            publishing, and staff workflow.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-sm text-slate-400">{card}</p>
              <p className="mt-4 text-3xl font-semibold text-white">--</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
