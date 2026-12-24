import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string; hint?: string };

export function TextField({ label, name, error, hint, className, ...rest }: InputProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="admin-label">
        {label}
        {rest.required && <span className="text-red-600"> *</span>}
      </label>
      <input id={name} name={name} aria-invalid={Boolean(error)} className={cn("admin-input", error && "border-red-500")} {...rest} />
      {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

type AreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; name: string; error?: string; hint?: string };

export function TextArea({ label, name, error, hint, className, ...rest }: AreaProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="admin-label">{label}</label>
      <textarea id={name} name={name} aria-invalid={Boolean(error)} className={cn("admin-input", error && "border-red-500")} {...rest} />
      {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function Checkbox({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 rounded border-gray-300 accent-brand-600" />
      {label}
    </label>
  );
}

export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}
