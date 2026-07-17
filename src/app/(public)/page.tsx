import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import PackageCard from "@/components/PackageCard";

export default async function HomePage() {
  const [featuredPackages, popularDestinations, testimonials] = await Promise.all([
    prisma.tourPackage.findMany({
      where: { isActive: true, isFeatured: true },
      include: {
        category: true,
        destinations: { include: { destination: true } },
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
    prisma.destination.findMany({
      take: 6,
      orderBy: { name: "asc" },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
    }),
    prisma.testimonial.findMany({
      where: { isFeatured: true },
      take: 3,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <main>
      {/* Hero */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <Image
          src="/images/hero-bromo.jpg"
          alt="Sunrise di Gunung Bromo"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Nusantara Trip</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-xl mx-auto">
            Jelajahi keindahan alam Indonesia bareng kami — dari sunrise Bromo
            sampai blue fire Ijen.
          </p>
          <Link
            href="/paket"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium"
          >
            Lihat Semua Paket
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="max-w-3xl mx-auto py-16 px-6 text-center">
        <h2 className="text-2xl font-bold">Tentang Kami</h2>
        <p className="mt-4 text-gray-600">
          Nusantara Trip adalah penyedia jasa tour & travel yang fokus di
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
            {popularDestinations.map((d) => {
              const coverImage = d.heroImageUrl ?? d.images[0]?.imageUrl;
              return (
                <Link
                  key={d.id}
                  href={`/paket?destinasi=${d.slug}`}
                  className="group border rounded-lg overflow-hidden hover:shadow-md transition bg-white"
                >
                  {coverImage ? (
                    <div className="relative aspect-video">
                      <Image
                        src={coverImage}
                        alt={d.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                      Belum ada foto
                    </div>
                  )}
                  <div className="p-3 text-center">
                    <h3 className="font-medium">{d.name}</h3>
                  </div>
                </Link>
              );
            })}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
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