"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import UserMenu from "./UserMenu";

const NAV_ITEMS = [
  { label: "Paket Tour", href: "/paket" },
  { label: "Sewa Mobil", href: "/sewa-mobil" },
  { label: "Destinasi", href: "/destinasi" },
  { label: "Blog", href: "/blog" },
];

export default function Header({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-blue-700 text-white sticky top-0 z-50 shadow-sm">
    <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-8">
        <Link href="/" className="text-xl font-bold">
          Nusantara Trip
        </Link>

        {/* Desktop nav */}
       <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm ${
                  isActive ? "text-yellow-400 font-medium" : "text-white hover:text-yellow-300"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          
            <a href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-gray-900 font-medium px-4 py-2 rounded text-sm hover:bg-yellow-300"
          >
            Whatsapp
          </a>

          {status === "authenticated" ? (
            <UserMenu name={session.user?.name ?? "Akun"} role={session.user?.role ?? "USER"} />
          ) : status === "unauthenticated" ? (
            <Link
              href="/login"
              className="text-sm bg-white/10 hover:bg-white/20 transition rounded-full px-4 py-2"
            >
              Login
            </Link>
          ) : null}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {isMenuOpen && (
        <nav className="md:hidden bg-blue-800 px-6 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm"
            >
              {item.label}
            </Link>
          ))}

          
            <a href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-gray-900 font-medium px-4 py-2 rounded text-sm text-center"
          >
            Whatsapp
          </a>

          {status === "authenticated" ? (
            <>
              <Link href="/akun" onClick={() => setIsMenuOpen(false)} className="text-sm">
                Halo, {session.user?.name ?? "Akun"}
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-left text-white/80 underline"
              >
                Logout
              </button>
            </>
          ) : status === "unauthenticated" ? (
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="text-sm">
              Login
            </Link>
          ) : null}
        </nav>
      )}
    </header>
  );
}