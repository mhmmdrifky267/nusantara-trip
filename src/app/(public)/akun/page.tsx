import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default async function AkunPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/akun");
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-8">
      <h1 className="text-2xl font-bold mb-6">Profil Saya</h1>

      <div className="border rounded-lg p-5 space-y-3">
        <div>
          <p className="text-xs text-gray-500">Nama</p>
          <p className="font-medium">{session.user.name ?? "-"}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Email</p>
          <p className="font-medium">{session.user.email}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Status Akun</p>
          <p className="font-medium">
            {session.user.role === "ADMIN" ? "Admin" : "Pelanggan"}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <LogoutButton />
      </div>
    </main>
  );
}