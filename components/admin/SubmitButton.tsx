"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  children = "Speichern",
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50 ${className}`}
    >
      {pending ? "Speichern…" : children}
    </button>
  );
}
