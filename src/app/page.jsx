import Shell from "@/components/layout/Shell";
import Hero from "@/components/secciones/Hero";
import About from "@/components/secciones/About";
import Certificates from "@/components/secciones/Certificates";
import References from "@/components/secciones/References";

export default function Home() {
  return (
    <Shell>
      <Hero />
      <About />
      <Certificates />
      <References />

    </Shell>
  );
}