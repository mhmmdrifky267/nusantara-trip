import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const MENU = [
  { label: "Dashboard", href: "/admin" },
  { label: "Paket Tour", href: "/admin/paket" },
  { label: "Destinasi", href: "/admin/destinasi" },
  { label: "Sewa Mobil", href: "/admin/sewa-mobil" },
  { label: "Blog", href: "/admin/blog" },
  { label: "Inquiry", href: "/admin/inquiry" },
  { label: "Pengaturan", href: "/admin/pengaturan" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-gray-900 text-white p-4 flex flex-col">
        <h2 className="font-bold mb-6">Nusantara Admin</h2>
        <nav className="flex flex-col gap-1 flex-1">
          {MENU.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm px-3 py-2 rounded hover:bg-gray-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-xs text-gray-400 mt-4 border-t border-gray-700 pt-4">
          <p>{session.user?.email}</p>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button type="submit" className="text-red-400 underline mt-1">
              Logout
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
    </div>
  );
}