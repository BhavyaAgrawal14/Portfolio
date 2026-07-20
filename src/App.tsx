import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/sections/Hero/Hero";
import { About } from "@/sections/About/About";
import { HeroPortrait } from "@/components/hero/HeroPortrait";
import { useHeroAnimation } from "@/hooks/useHeroAnimation";

function App() {
  const { heroRef, scale, x, pixelation } = useHeroAnimation();
  return (
    <>
      <Navbar />
      <>
        <HeroPortrait
  scale={scale}
  x={x}
  pixelation={pixelation}
/>
        <Hero heroRef={heroRef} />
        <About />
      </>
    </>
  );
}

export default App;
