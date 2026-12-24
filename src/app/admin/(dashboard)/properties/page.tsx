import Link from "next/link";
import { getAdmin } from "@/lib/auth";
import { categoryLabel } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { deleteProperty, setPropertyPublished } from "@/app/admin/actions/properties";
import { ConfirmButton, PendingButton } from "@/components/admin/ConfirmButton";
import { AvailabilitySelect } from "@/components/admin/AvailabilitySelect";
import type { Property } from "@/types";

type Props = { searchParams: Promise<{ saved?: string }> };

export default async function AdminPropertiesPage({ searchParams }: Props) {
  const { saved } = await searchParams;
  const { supabase } = await getAdmin();
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  const properties = (data ?? []) as Property[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Properties</h1>
        <Link href="/admin/properties/new" className="btn-primary py-2 text-sm">Add property</Link>
      </div>
      {saved && <p className="rounded-lg bg-brand-50 px-4 py-2 text-sm text-brand-700">Property saved.</p>}
      {error && <p className="text-sm text-red-600">Couldn’t load properties: {error.message}</p>}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Availability</th>
              <th className="px-4 py-3 font-medium">On website</th>
              <th className="px-4 py-3 font-medium">Updated</th>
              <th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {properties.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.cover_image ? <img src={p.cover_image} alt="" className="h-10 w-14 rounded object-cover" /> : <span className="h-10 w-14 rounded bg-gray-100" />}
                    <div>
                      <p className="font-medium">{p.title}{p.is_featured && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-800">Featured</span>}</p>
                      <p className="text-xs text-gray-500">{p.location}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600">{categoryLabel(p.category)}</td>
                <td className="px-4 py-3">
                  <AvailabilitySelect id={p.id} availability={p.availability} />
                </td>
                <td className="px-4 py-3">
                  <form action={setPropertyPublished.bind(null, p.id, !p.is_published)}>
                    <PendingButton
                      className={p.is_published ? "rounded-full bg-brand-50 px-2.5 py-1 text-xs text-brand-700" : "rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"}
                    >
                      {p.is_published ? "Published" : "Hidden"}
                    </PendingButton>
                  </form>
                </td>
                <td className="px-4 py-3 text-gray-500">{formatDate(p.updated_at)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-4">
                    {p.is_published && <Link href={`/properties/${p.slug}`} target="_blank" className="text-gray-600 hover:underline">View</Link>}
                    <Link href={`/admin/properties/${p.id}`} className="text-brand-700 hover:underline">Edit</Link>
                    <form action={deleteProperty.bind(null, p.id)}>
                      <ConfirmButton message={`Delete “${p.title}”? This can’t be undone.`}>Delete</ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!properties.length && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                  No properties yet. <Link href="/admin/properties/new" className="text-brand-700 underline">Add your first property</Link>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500">Change availability from its dropdown. Select Published / Hidden to show or hide a property on the website.</p>
    </div>
  );
}
