"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });
    console.log("HASIL LOGIN:", result); // TAMBAHKAN INI


    setIsLoading(false);

    if (result?.error) {
      setError("Email atau password salah.");
      return;
    }
     console.log("SEBELUM PUSH KE /admin"); // TAMBAHKAN INI
    router.push("/admin");
    router.refresh();
      console.log("SETELAH PUSH KE /admin"); // TAMBAHKAN INI

  }

  return (
    <main className="max-w-sm mx-auto mt-20 p-6">
      <h1 className="text-xl font-bold mb-6">Login Admin</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input name="email" type="email" required className="w-full border rounded px-3 py-2 text-sm mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input name="password" type="password" required className="w-full border rounded px-3 py-2 text-sm mt-1" />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded px-4 py-2 text-sm font-medium"
        >
          {isLoading ? "Masuk..." : "Masuk"}
        </button>
      </form>
    </main>
  );
}