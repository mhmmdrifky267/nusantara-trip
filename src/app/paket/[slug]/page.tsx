import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default async function PaketDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pkg = await prisma.tourPackage.findUnique({
    where: { slug },
    include: {
      category: true,
      destinations: { include: { destination: true } },
      priceTiers: { orderBy: { minPax: "asc" } },
      itineraries: { orderBy: [{ dayNumber: "asc" }, { sortOrder: "asc" }] },
      facilities: { orderBy: { sortOrder: "asc" } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!pkg) notFound();

  const includes = pkg.facilities.filter((f) => f.type === "INCLUDE");
  const excludes = pkg.facilities.filter((f) => f.type === "EXCLUDE");

  const itineraryByDay = pkg.itineraries.reduce<Record<number, typeof pkg.itineraries>>(
    (acc, item) => {
      acc[item.dayNumber] = acc[item.dayNumber] ? [...acc[item.dayNumber], item] : [item];
      return acc;
    },
    {}
  );

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold">{pkg.name}</h1>
      <p className="text-gray-500">
        {pkg.durationDays}D{pkg.durationNights}N · {pkg.category.name}
      </p>
      <p className="mt-4">{pkg.shortDescription}</p>

      {/* Galeri */}
      {pkg.images.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mt-6">
          {pkg.images.map((img) => (
            <div key={img.id} className="relative aspect-video">
              <Image
                src={img.imageUrl}
                alt={img.altText ?? pkg.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      )}

      {/* Destinasi */}
      <section className="mt-6">
        <h2 className="font-semibold">Destinasi</h2>
        <ul className="list-disc list-inside">
          {pkg.destinations.map((d) => (
            <li key={d.destinationId}>
              {d.destination.name} {d.isPrimary && "(utama)"}
            </li>
          ))}
        </ul>
      </section>

      {/* Itinerary */}
      <section className="mt-6">
        <h2 className="font-semibold">Itinerary</h2>
        {Object.entries(itineraryByDay).map(([day, items]) => (
          <div key={day} className="mt-2">
            <h3 className="font-medium">Hari {day}</h3>
            <ul className="mt-1 space-y-1">
              {items.map((item) => (
                <li key={item.id} className="text-sm">
                  {item.timeLabel && <span className="font-mono text-gray-500">{item.timeLabel} — </span>}
                  {item.activity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Include / Exclude */}
      <section className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <h2 className="font-semibold text-green-700">Termasuk</h2>
          <ul className="list-disc list-inside text-sm mt-1">
            {includes.map((f) => (
              <li key={f.id}>{f.item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-red-700">Tidak Termasuk</h2>
          <ul className="list-disc list-inside text-sm mt-1">
            {excludes.map((f) => (
              <li key={f.id}>{f.item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Harga */}
      <section className="mt-6">
        <h2 className="font-semibold">Harga per Orang</h2>
        <table className="w-full text-sm mt-2 border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="py-1">Jumlah Pax</th>
              <th className="py-1">Harga/Pax</th>
            </tr>
          </thead>
          <tbody>
            {pkg.priceTiers.map((tier) => (
              <tr key={tier.id} className="border-b">
                <td className="py-1">
                  {tier.minPax}
                  {tier.maxPax ? ` - ${tier.maxPax}` : "+"} pax
                </td>
                <td className="py-1">
                  Rp{Number(tier.pricePerPax).toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      
      {/* CTA WhatsApp */}
      <section className="mt-8">
        
        <a href={await buildWhatsAppLink(pkg.name)} 
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-green-600 hover:bg-green-700 transition text-white rounded-lg px-4 py-3 font-medium">
        
          Chat via WhatsApp
        </a>
      </section>

      {/* Form Inquiry */}
      <section className="mt-6 mb-16">
        <h2 className="font-semibold mb-3">Atau Kirim Permintaan</h2>
        <InquiryForm packageId={pkg.id} packageName={pkg.name} />
      </section>
    </main>
  );
}