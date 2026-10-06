"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

import { BusinessIntakeForm } from "@/components/shared/business-intake-form";
import type { BusinessLeadInput } from "@/lib/validators/public-forms";

type BusinessLeadDialogProps = {
  open: boolean;
  onClose: () => void;
  serviceSlug: string;
  serviceTitle: string;
  defaultGoal?: BusinessLeadInput["businessGoal"];
};

export function BusinessLeadDialog({
  open,
  onClose,
  serviceSlug,
  serviceTitle,
  defaultGoal = "company_formation",
}: BusinessLeadDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#041f29]/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Business consultancy enquiry"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[1.5rem] border border-[#073646]/10 bg-white p-5 shadow-2xl sm:rounded-[1.75rem] sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#073646]/10 text-[#073646] transition hover:border-[#d4af37]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        <BusinessIntakeForm
          sourcePage={`/services/${serviceSlug}`}
          serviceSlug={serviceSlug}
          serviceTitle={serviceTitle}
          defaultGoal={defaultGoal}
          title={`Enquire about ${serviceTitle}`}
          description="This form is for Business Consultancy only. Visa questions should use the visa consultation form."
          onSuccess={onClose}
        />
      </div>
    </div>
  );
}
