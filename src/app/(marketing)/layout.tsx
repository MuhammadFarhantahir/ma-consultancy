import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { navCatalog } from "@/lib/catalog";

// Public marketing chrome. Portal/admin live outside this group and get their
// own shells, so the consultancy nav/footer never wrap the app screens.
export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const catalog = await navCatalog();
  return (
    <>
      <TopBar />
      <Navbar catalog={catalog} />
      {children}
      <Footer catalog={catalog} />
      <WhatsAppFloat />
    </>
  );
}
