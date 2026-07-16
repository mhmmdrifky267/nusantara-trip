import { prisma } from "@/lib/prisma";
import { updateCompanySettings } from "./actions";

export default async function AdminPengaturanPage() {
  const rows = await prisma.companySetting.findMany();
  const settings = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Pengaturan</h1>

      <form action={updateCompanySettings} className="space-y-4 bg-white p-6 rounded-lg border max-w-xl">
        <div>
          <label className="text-sm font-medium">Nomor WhatsApp</label>
          <input
            name="whatsapp"
            defaultValue={settings.whatsapp ?? ""}
            placeholder="6281234567890 (kode negara, tanpa tanda + atau spasi)"
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
          <p className="text-xs text-gray-400 mt-1">
            Dipakai di semua tombol &quot;Chat via WhatsApp&quot; dan footer.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            defaultValue={settings.email ?? ""}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Instagram (URL lengkap)</label>
          <input
            name="instagram"
            defaultValue={settings.instagram ?? ""}
            placeholder="https://instagram.com/nusatratrip"
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Alamat</label>
          <textarea
            name="address"
            rows={2}
            defaultValue={settings.address ?? ""}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
          Simpan Pengaturan
        </button>
      </form>
    </div>
  );
}