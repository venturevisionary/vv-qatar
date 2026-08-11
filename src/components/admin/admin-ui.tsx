import type { ReactNode } from "react";

/** Clean page title — no dark banner. */
export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl text-[#073646] sm:text-4xl">{title}</h1>
        {description ? (
          <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
        ) : null}
      </div>
      {actions ? <div>{actions}</div> : null}
    </div>
  );
}

export function AdminPanel({
  title,
  description,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border border-[#073646]/10 bg-white shadow-[0_12px_36px_rgba(7,54,70,0.05)] ${className}`}
    >
      {(title || description) && (
        <div className="border-b border-[#073646]/8 bg-[#f7fbfc] px-5 py-4">
          {title ? (
            <h2 className="font-heading text-xl text-[#073646] sm:text-2xl">{title}</h2>
          ) : null}
          {description ? (
            <p className="mt-1 text-sm text-slate-600">{description}</p>
          ) : null}
        </div>
      )}
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}
