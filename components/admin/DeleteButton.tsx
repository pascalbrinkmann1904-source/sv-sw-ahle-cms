"use client";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  id: number;
  label?: string;
  confirmText?: string;
};

export default function DeleteButton({ action, id, label = "Löschen", confirmText = "Wirklich löschen?" }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 transition hover:bg-red-50"
      >
        {label}
      </button>
    </form>
  );
}
