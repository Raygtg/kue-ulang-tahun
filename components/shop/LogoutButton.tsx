"use client";

import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg border border-[#3B2417]/15 px-4 py-2.5 text-sm font-medium text-[#3B2417] transition-all duration-200 hover:bg-[#FBEAF0] hover:border-[#D1477A]/30 hover:text-[#993556] active:scale-[0.98] disabled:opacity-60"
    >
      {pending ? "Keluar..." : "Keluar dari akun"}
    </button>
  );
}

export default function LogoutButton({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action}>
      <SubmitButton />
    </form>
  );
}