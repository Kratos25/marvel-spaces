import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { next } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border bg-white p-8 shadow-sm">
        <Image src="/logo-full.png" alt="Marvel Spaces" width={96} height={96} className="h-24 w-24" />
        <h1 className="mt-6 text-xl font-semibold">Sign in to the admin panel</h1>
        <p className="mt-1 text-sm text-gray-500">Manage properties, the homepage slider and enquiries.</p>
        <div className="mt-6">
          <LoginForm next={next ?? "/admin"} />
        </div>
      </div>
    </div>
  );
}
