"use client";

import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

/** Submit button that asks for confirmation first. Place inside a <form action={...}>. */
export function ConfirmButton({
  children,
  message = "Are you sure? This can’t be undone.",
  className,
}: {
  children: React.ReactNode;
  message?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className={cn("text-sm text-red-600 hover:underline disabled:opacity-50", className)}
    >
      {pending ? "Working…" : children}
    </button>
  );
}

export function PendingButton({
  children,
  className,
  disabled,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  title?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" title={title} disabled={pending || disabled} className={cn("disabled:opacity-50", className)}>
      {children}
    </button>
  );
}
