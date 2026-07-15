import { prisma } from "../src/lib/prisma";

async function main() {
  const openTrip = await prisma.category.upsert({
    where: { slug: "open-trip" },
    update: {},
    create: { name: "Open Trip", slug: "open-trip" },
  });

  const bromo = await prisma.destination.upsert({
    where: { slug: "bromo" },
    update: {},
    create: { name: "Bromo", slug: "bromo", description: "Gunung berapi aktif di Jawa Timur" },
  });

  const ijen = await prisma.destination.upsert({
    where: { slug: "ijen" },
    update: {},
    create: { name: "Ijen", slug: "ijen", description: "Kawah dengan blue fire terkenal" },
  });

 const paket = await prisma.tourPackage.upsert({
    where: { slug: "bromo-ijen-2d1n" },
    update: {},
    create: {
      categoryId: openTrip.id,
      name: "Bromo Ijen 2D1N",
      slug: "bromo-ijen-2d1n",
      durationDays: 2,
      durationNights: 1,
      shortDescription: "Paket sharing Bromo sunrise + Ijen blue fire",
      isFeatured: true,
      destinations: {
        create: [
          { destinationId: bromo.id, isPrimary: true },
          { destinationId: ijen.id, isPrimary: false },
        ],
      },
      priceTiers: {
        create: [
          { minPax: 2, maxPax: 3, pricePerPax: 1500000 },
          { minPax: 4, maxPax: 6, pricePerPax: 1200000 },
          { minPax: 7, maxPax: null, pricePerPax: 950000 },
        ],
      },
      itineraries: {
        create: [
          { dayNumber: 1, timeLabel: "14.00", activity: "Penjemputan di meeting point, perjalanan menuju Bromo", sortOrder: 1 },
          { dayNumber: 1, timeLabel: "23.00", activity: "Menuju penanjakan untuk sunrise Bromo", sortOrder: 2 },
          { dayNumber: 2, timeLabel: "04.00", activity: "Sunrise di Penanjakan 1", sortOrder: 1 },
          { dayNumber: 2, timeLabel: "08.00", activity: "Explore kawah Bromo & padang savana", sortOrder: 2 },
          { dayNumber: 2, timeLabel: "13.00", activity: "Perjalanan menuju Ijen, trekking blue fire", sortOrder: 3 },
        ],
      },
      facilities: {
        create: [
          { type: "INCLUDE", item: "Transportasi selama trip (jeep + mobil)", sortOrder: 1 },
          { type: "INCLUDE", item: "Tiket masuk wisata", sortOrder: 2 },
          { type: "INCLUDE", item: "Guide lokal", sortOrder: 3 },
          { type: "EXCLUDE", item: "Tiket transportasi menuju meeting point", sortOrder: 1 },
          { type: "EXCLUDE", item: "Sewa masker gas (opsional di Ijen)", sortOrder: 2 },
        ],
      },
      images: {
        create: [
          { imageUrl: "/images/bromo-sunrise.jpg", altText: "Sunrise di Bromo", sortOrder: 1 },
          { imageUrl: "/images/ijen-bluefire.jpg", altText: "Blue fire Ijen", sortOrder: 2 },
        ],
      },
    },
  });

  const settings = [
    { key: "whatsapp", value: "6281234567890" },
    { key: "email", value: "info@nusatratrip.com" },
    { key: "instagram", value: "https://instagram.com/nusatratrip" },
    { key: "address", value: "Malang, Jawa Timur, Indonesia" },
  ];

  for (const setting of settings) {
    await prisma.companySetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }

  await prisma.testimonial.upsert({
    where: { id: "seed-testimonial-1" },
    update: {},
    create: {
      id: "seed-testimonial-1",
      packageId: paket.id,
      authorName: "Rina W.",
      content: "Sunrise Bromo-nya luar biasa, guide-nya ramah dan on-time. Recommended banget!",
      rating: 5,
      isFeatured: true,
    },
  });

  console.log({ paket });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());