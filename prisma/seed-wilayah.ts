import "dotenv/config";
import { prisma } from "../src/lib/prisma";

// Pemetaan provinsi ke pulau — ini keputusan kategorisasi kita sendiri,
// bukan dari API (karena API cuma kasih provinsi, bukan grouping pulau)
const ISLAND_MAP: Record<string, string> = {
  Aceh: "sumatera",
  "Sumatera Utara": "sumatera",
  "Sumatera Barat": "sumatera",
  Riau: "sumatera",
  Jambi: "sumatera",
  "Sumatera Selatan": "sumatera",
  Bengkulu: "sumatera",
  Lampung: "sumatera",
  "Kepulauan Bangka Belitung": "sumatera",
  "Kepulauan Riau": "sumatera",

  "DKI Jakarta": "jawa",
  "Jawa Barat": "jawa",
  "Jawa Tengah": "jawa",
  "Daerah Istimewa Yogyakarta": "jawa",
  "Jawa Timur": "jawa",
  Banten: "jawa",

  Bali: "bali-nusa-tenggara",
  "Nusa Tenggara Barat": "bali-nusa-tenggara",
  "Nusa Tenggara Timur": "bali-nusa-tenggara",

  "Kalimantan Barat": "kalimantan",
  "Kalimantan Tengah": "kalimantan",
  "Kalimantan Selatan": "kalimantan",
  "Kalimantan Timur": "kalimantan",
  "Kalimantan Utara": "kalimantan",

  "Sulawesi Utara": "sulawesi",
  "Sulawesi Tengah": "sulawesi",
  "Sulawesi Selatan": "sulawesi",
  "Sulawesi Tenggara": "sulawesi",
  Gorontalo: "sulawesi",
  "Sulawesi Barat": "sulawesi",

  Maluku: "maluku-papua",
  "Maluku Utara": "maluku-papua",
  Papua: "maluku-papua",
  "Papua Barat": "maluku-papua",
  "Papua Selatan": "maluku-papua",
  "Papua Tengah": "maluku-papua",
  "Papua Pegunungan": "maluku-papua",
  "Papua Barat Daya": "maluku-papua",
};

const ISLANDS = [
  { slug: "sumatera", name: "Sumatera" },
  { slug: "jawa", name: "Jawa" },
  { slug: "bali-nusa-tenggara", name: "Bali & Nusa Tenggara" },
  { slug: "kalimantan", name: "Kalimantan" },
  { slug: "sulawesi", name: "Sulawesi" },
  { slug: "maluku-papua", name: "Maluku & Papua" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-");
}

async function main() {
  // 1. Seed 6 pulau
  const islandRecords: Record<string, string> = {};
  for (const island of ISLANDS) {
    const record = await prisma.island.upsert({
      where: { slug: island.slug },
      update: {},
      create: island,
    });
    islandRecords[island.slug] = record.id;
  }
  console.log("Islands seeded:", Object.keys(islandRecords).length);

  // 2. Fetch provinsi dari API
  const res = await fetch("https://wilayah.id/api/provinces.json");
  const { data: provinces } = await res.json();

  // 3. Seed provinsi, dihubungkan ke pulau yang sesuai
  let count = 0;
  for (const prov of provinces as { code: string; name: string }[]) {
    const islandSlug = ISLAND_MAP[prov.name];
    if (!islandSlug) {
      console.warn(
        `Provinsi "${prov.name}" tidak ada di ISLAND_MAP, dilewati.`,
      );
      continue;
    }

    await prisma.province.upsert({
      where: { slug: slugify(prov.name) },
      update: {},
      create: {
        name: prov.name,
        slug: slugify(prov.name),
        islandId: islandRecords[islandSlug],
      },
    });
    count++;
  }
  console.log("Provinces seeded:", count);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
