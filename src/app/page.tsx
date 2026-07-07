import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/sections/Hero";
import Rotation from "@/components/sections/Rotation";
import Exploded from "@/components/sections/Exploded";
import Technology from "@/components/sections/Technology";
import MaterialMorph from "@/components/sections/MaterialMorph";
import Energy from "@/components/sections/Energy";
import Performance from "@/components/sections/Performance";
import Showcase from "@/components/sections/Showcase";
import FinalHero from "@/components/sections/FinalHero";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="grain relative">
        <Hero />
        <Rotation />
        <Exploded />
        <Technology />
        <MaterialMorph />
        <Energy />
        <Performance />
        <Showcase />
        <FinalHero />
      </main>
    </SmoothScroll>
  );
}
