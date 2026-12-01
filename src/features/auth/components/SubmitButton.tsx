interface SubmitButtonProps {
  label: string
  pendingLabel: string
  pending: boolean
}

export function SubmitButton({ label, pendingLabel, pending }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="rounded-md bg-foreground px-4 py-2 font-medium text-background disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  )
}
