import Swal from "sweetalert2";
import type { SweetAlertIcon } from "sweetalert2";

import "sweetalert2/dist/sweetalert2.min.css";

const brandClasses = {
  popup: "vv-swal-popup",
  title: "vv-swal-title",
  htmlContainer: "vv-swal-text",
  confirmButton: "vv-swal-confirm",
  cancelButton: "vv-swal-cancel",
  denyButton: "vv-swal-cancel",
  actions: "vv-swal-actions",
};

type AlertInput = {
  icon: SweetAlertIcon;
  title: string;
  text?: string;
  confirmButtonText?: string;
  showCancelButton?: boolean;
  cancelButtonText?: string;
  timer?: number;
  timerProgressBar?: boolean;
  dangerConfirm?: boolean;
};

function fire(input: AlertInput) {
  return Swal.fire({
    icon: input.icon,
    title: input.title,
    text: input.text,
    confirmButtonText: input.confirmButtonText ?? "OK",
    showCancelButton: input.showCancelButton ?? false,
    cancelButtonText: input.cancelButtonText ?? "Cancel",
    timer: input.timer,
    timerProgressBar: input.timerProgressBar,
    buttonsStyling: false,
    reverseButtons: true,
    customClass: {
      ...brandClasses,
      confirmButton: input.dangerConfirm
        ? "vv-swal-confirm vv-swal-confirm-danger"
        : brandClasses.confirmButton,
    },
  });
}

export function showSuccess(title: string, text?: string) {
  return fire({
    icon: "success",
    title,
    text,
    timer: 3200,
    timerProgressBar: true,
  });
}

export function showError(title: string, text?: string) {
  return fire({
    icon: "error",
    title,
    text,
    confirmButtonText: "Try again",
  });
}

export function showInfo(title: string, text?: string) {
  return fire({
    icon: "info",
    title,
    text,
  });
}

export async function showConfirm(
  title: string,
  text?: string,
  confirmText = "Yes, continue"
) {
  const result = await fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    dangerConfirm: true,
  });
  return result.isConfirmed;
}

export { Swal };
