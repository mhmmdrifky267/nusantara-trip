"use client";

import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setLoading(false);
      setError("Email atau password salah.");
      return;
    }

    // signIn() tidak balikin data role — ambil session terbaru dulu
    const session = await getSession();
    const isAdmin = session?.user?.role === "ADMIN";

    setLoading(false);

    if (isAdmin) {
      router.push("/admin");
    } else {
      router.push(callbackUrl);
    }
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6">
      <h1 className="text-2xl font-bold mb-4">Masuk Akun</h1>
      <p className="text-sm text-gray-500 mb-6">
        Login untuk melihat detail paket & kendaraan.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border rounded px-3 py-2"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white rounded px-3 py-2"
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
      <p className="text-sm mt-4">
        Belum punya akun? <a href="/register" className="underline">Daftar</a>
      </p>
    </div>
  );
}