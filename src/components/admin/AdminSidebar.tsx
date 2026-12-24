"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Building2, ExternalLink, Images, Inbox, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { signOut } from "@/app/admin/actions/auth";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/sliders", label: "Homepage slider", icon: Images },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
];

export function AdminSidebar({ email, newEnquiries }: { email?: string; newEnquiries: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <>
      <div className="flex items-center justify-between border-b bg-white px-4 py-3 lg:hidden">
        <span className="font-semibold">Marvel Spaces Admin</span>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <aside
        className={cn(
          "w-full shrink-0 flex-col border-r bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64",
          open ? "flex" : "hidden",
        )}
      >
        <div className="hidden px-6 py-6 text-lg font-semibold lg:block">Marvel Spaces Admin</div>
        <nav className="flex-1 space-y-1 px-3 py-2">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                isActive(href) ? "bg-brand-50 font-medium text-brand-700" : "text-gray-600 hover:bg-gray-50",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
              {href === "/admin/enquiries" && newEnquiries > 0 && (
                <span className="ml-auto rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">{newEnquiries}</span>
              )}
            </Link>
          ))}
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
            <ExternalLink className="h-4 w-4" aria-hidden />
            View website
          </Link>
        </nav>
        <div className="border-t px-6 py-4">
          <p className="truncate text-xs text-gray-500">{email}</p>
          <form action={signOut}>
            <button type="submit" className="mt-2 flex items-center gap-2 text-sm text-gray-700 hover:text-red-600">
              <LogOut className="h-4 w-4" aria-hidden /> Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
