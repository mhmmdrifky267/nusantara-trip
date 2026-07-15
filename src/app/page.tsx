import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
const [featuredPackages, popularDestinations, testimonials] = await Promise.all([
    prisma.tourPackage.findMany({
      where: { isActive: true, isFeatured: true },
      include: { category: true, destinations: { include: { destination: true } } },
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
    prisma.destination.findMany({ take: 6, orderBy: { name: "asc" } }),
    prisma.testimonial.findMany({
      where: { isFeatured: true },
      take: 3,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <main>
      {/* Hero */}
      <section className="bg-gray-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Nusatra Trip</h1>
        <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
          Jelajahi keindahan alam Indonesia bareng kami — dari sunrise Bromo
          sampai blue fire Ijen.
        </p>
        <Link
          href="/paket"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium"
        >
          Lihat Semua Paket
        </Link>
      </section>

      {/* About */}
      <section className="max-w-3xl mx-auto py-16 px-6 text-center">
        <h2 className="text-2xl font-bold">Tentang Kami</h2>
        <p className="mt-4 text-gray-600">
          Nusatra Trip adalah penyedia jasa tour & travel yang fokus di
          destinasi-destinasi alam Indonesia. Kami menyediakan paket private
          trip maupun open trip dengan itinerary yang jelas dan harga
          transparan.
        </p>
      </section>

      {/* Destinasi Populer */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Destinasi Populer
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {popularDestinations.map((d) => (
              <Link
                key={d.id}
                href={`/paket?destinasi=${d.slug}`}
                className="border rounded-lg p-4 text-center hover:shadow-md transition bg-white"
              >
                <h3 className="font-medium">{d.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Paket Unggulan */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-2xl font-bold mb-8 text-center">
          Paket Unggulan
        </h2>
        {featuredPackages.length === 0 ? (
          <p className="text-gray-500 text-center">
            Belum ada paket unggulan. Tandai paket sebagai featured di
            database.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredPackages.map((pkg) => (
              <Link
                key={pkg.id}
                href={`/paket/${pkg.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg">{pkg.name}</h3>
                <p className="text-sm text-gray-500">
                  {pkg.durationDays}D{pkg.durationNights}N · {pkg.category.name}
                </p>
                <p className="text-sm mt-2">{pkg.shortDescription}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
      {/* Testimoni */}
      {testimonials.length > 0 && (
        <section className="bg-gray-50 py-16 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">Kata Mereka</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white border rounded-lg p-4">
                  <p className="text-sm italic">&quot;{t.content}&quot;</p>
                  <p className="text-sm font-medium mt-3">— {t.authorName}</p>
                  {t.rating && (
                    <p className="text-yellow-500 text-sm">{"★".repeat(t.rating)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}