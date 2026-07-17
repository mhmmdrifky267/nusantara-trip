import { getCompanySettings } from "@/lib/settings";
import Link from "next/link";

export default async function Footer() {
  const settings = await getCompanySettings();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 mt-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-semibold text-lg">Nusantara Trip</h3>
          <p className="text-sm mt-2">{settings.address}</p>
        </div>

        <div>
          <h3 className="text-white font-medium mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link href="/paket" className="hover:text-white">Paket Tour</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-medium mb-2">Kontak</h3>
          <ul className="space-y-1 text-sm">
            {settings.whatsapp && (
              <li>
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp: {settings.whatsapp}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.instagram && (
              <li>
                <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 mt-8">
        © {new Date().getFullYear()} Nusantara Trip. All rights reserved.
      </p>
    </footer>
  );
}