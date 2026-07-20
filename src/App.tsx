import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/sections/Hero/Hero";
import { About } from "@/sections/About/About";
import { HeroPortrait } from "@/components/hero/HeroPortrait";
import { useHeroAnimation } from "@/hooks/useHeroAnimation";

function App() {
  const {
    heroRef,
    scale,
    x,
    y,
    rotate,
    heroOpacity,
    heroY,
    backgroundOpacity,
    aboutOpacity,
    aboutY,
  } = useHeroAnimation();
  return (
    <>
      <Navbar />
      <>
        <HeroPortrait scale={scale} x={x} y={y} rotate={rotate} />
        <Hero
          heroRef={heroRef}
          heroOpacity={heroOpacity}
          heroY={heroY}
          backgroundOpacity={backgroundOpacity}
        />
        <About />
      </>
    </>
  );
}

export default App;
