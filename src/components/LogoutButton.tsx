"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="w-full bg-red-600 hover:bg-red-700 transition text-white rounded-lg px-4 py-2 font-medium"
    >
      Logout
    </button>
  );
}