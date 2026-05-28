"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";
import { Field, Input } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";

export default function LoginPage() {
  const [state, formAction] = useActionState(login, undefined);

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-100 px-4">
      <form action={formAction} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <h1 className="text-xl font-bold text-[var(--club-secondary)]">Admin-Anmeldung</h1>
          <p className="mt-1 text-sm text-stone-500">Vereins-CMS</p>
        </div>

        <Field label="Passwort">
          <Input type="password" name="password" autoFocus required />
        </Field>

        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

        <SubmitButton className="w-full">Anmelden</SubmitButton>
      </form>
    </div>
  );
}
