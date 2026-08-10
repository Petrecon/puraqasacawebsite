import HeroSlider from "@/components/home/HeroSlider";
import MasVendidosCarousel from "@/components/home/MasVendidosCarousel";

export const revalidate = 0;

export default function HomePage() {
  return (
    <div>
      <HeroSlider />
      <MasVendidosCarousel />
    </div>
  );
}
