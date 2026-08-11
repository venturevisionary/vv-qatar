"use client";

import {
  AdminResourceForm,
  type AdminField,
} from "@/components/admin/admin-resource-form";

type AdminCreateFormCardProps = {
  title: string;
  endpoint: string;
  fields: AdminField[];
  submitLabel?: string;
  description?: string;
  transformBody?: (
    values: Record<string, string | boolean>
  ) => Record<string, unknown>;
};

export function AdminCreateFormCard(props: AdminCreateFormCardProps) {
  return <AdminResourceForm method="POST" submitLabel="Create" {...props} />;
}
