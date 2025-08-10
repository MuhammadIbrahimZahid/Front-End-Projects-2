import TeslaHeader from "@/components/layout/TeslaHeader";
import TeslaHero from "@/components/layout/TeslaHero";
import TeslaFooter from "@/components/layout/TeslaFooter";

export default function TeslaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <TeslaHeader />
        <TeslaHero />
      </main>
      <TeslaFooter />
    </div>
  );
}
