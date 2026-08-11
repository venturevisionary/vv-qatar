import { AdminProviders } from "@/components/admin/admin-providers";
import { AdminCreateForm } from "@/components/admin/admin-create-form";

export default function AdminCreatePage() {
  return (
    <AdminProviders>
      <AdminCreateForm />
    </AdminProviders>
  );
}
