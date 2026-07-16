import { auth, signOut } from "@/auth";

export default async function AdminDashboard() {
  const session = await auth();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-xl font-bold">Dashboard Admin</h1>
      <p className="text-sm text-gray-600 mt-2">
        Login sebagai: {session?.user?.email}
      </p>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/admin/login" });
        }}
        className="mt-4"
      >
        <button type="submit" className="text-sm text-red-600 underline">
          Logout
        </button>
      </form>
    </main>
  );
}