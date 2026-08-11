"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

export function AdminProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider basePath="/api/admin/auth">{children}</SessionProvider>
  );
}
