import { Suspense } from "react";

import { AdminProviders } from "@/components/admin/admin-providers";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <AdminProviders>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#041f29] text-white">
            Loading…
          </div>
        }
      >
        <AdminLoginForm />
      </Suspense>
    </AdminProviders>
  );
}
