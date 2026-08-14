

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid min-h-screen grid-cols-1 pt-[90px] bg-[#f7f8fa] lg:grid-cols-2"
    >
      {/* FOTO */}

      <div className="relative min-h-[55vh] overflow-hidden lg:min-h-screen">
        <Image
          src="/foto_perfil.jpg"
          alt="foto perfil"
          width={500}
          height={600}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/5 to-transparent" />
      </div>

      {/* CONTENIDO */}

      <div className="flex min-h-[50vh] flex-col justify-center px-8 py-20 sm:px-12 lg:px-[12%]">
        <span className="mb-5 text-sm uppercase tracking-[2px] text-[#52627a]">
          Portfolio profesional
        </span>

        <h1 className="font-title text-5xl font-medium leading-[1.05] text-[#17263d] sm:text-6xl lg:text-7xl xl:text-8xl">
          Linda Pelech 
        </h1>

        <div className="my-6 h-[2px] w-14 bg-[#8295b5]" />

        <p className="max-w-md font-title text-xl leading-relaxed text-[#17263d] sm:text-2xl">
          Desarrolladora de Aplicaciones Web
        </p>

        <p className="mt-5 max-w-lg text-sm leading-7 text-[#52627a]">
          Creo experiencias web modernas, funcionales y centradas
          en las personas, combinando diseño, tecnología y buenas
          prácticas.
        </p>

        <a
          href="#habilidades"
          className="mt-8 w-fit rounded bg-[#17263d] px-6 py-3 text-sm text-white transition hover:-translate-y-1 hover:bg-[#243853]"
        >
          Conoce más sobre mí ↓
        </a>
      </div>
    </section>
  );
}