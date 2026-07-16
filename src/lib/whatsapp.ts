const ADMIN_WHATSAPP = "6281351521010"; // TODO: ganti nomor asli, nanti dipindah ke company_settings di Tahap 8

export function buildWhatsAppLink(packageName: string) {
  const text = `Halo, saya tertarik dengan paket "${packageName}". Bisa minta info lebih lanjut?`;
  return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
export function buildVehicleWhatsAppLink(vehicleName: string) {
  const text = `Halo, saya tertarik sewa "${vehicleName}". Bisa minta info ketersediaan & harga?`;
  return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(text)}`;
}