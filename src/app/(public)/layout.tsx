import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const setting = await prisma.companySetting.findUnique({ where: { key: "whatsapp" } });
  const whatsappNumber = setting?.value ?? "6281234567890";

  return (
    <>
      <Header whatsappNumber={whatsappNumber} />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}