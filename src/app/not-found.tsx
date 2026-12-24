import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-semibold text-brand-600">404</p>
      <h1 className="mt-4 text-2xl">This page doesn’t exist</h1>
      <p className="mt-2 text-muted">The property may have been sold or the link is out of date.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/properties" className="btn-primary">Browse properties</Link>
        <Link href="/" className="btn-outline">Go home</Link>
      </div>
    </div>
  );
}
