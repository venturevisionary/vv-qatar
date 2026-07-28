export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Admin Access
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          Secure dashboard login
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          This screen will be connected to Auth.js credentials login, role checks, and
          optional 2FA in the backend phase.
        </p>
      </div>
    </main>
  );
}
