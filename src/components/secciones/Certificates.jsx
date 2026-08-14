"use client";

import { useState } from "react";

const certificates = [
  {
    title: "Desarrollo de Aplicaciones con Tecnologías Web",
    description: "Nivel 3 · Lanbide",
  },
  {
    title: "JavaScript Moderno",
    description: "ES6+ · Udemy",
  },
  {
    title: "React",
    description: "De cero a experto · Udemy",
  },
  {
    title: "Desarrollo Frontend",
    description: "HTML · CSS · JavaScript",
  },
  {
    title: "Next.js",
    description: "Aplicaciones Web Modernas",
  },
];

export default function Certificates() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) =>
      prev >= certificates.length - 3 ? 0 : prev + 1
    );
  };

  const previous = () => {
    setCurrent((prev) =>
      prev <= 0 ? certificates.length - 3 : prev - 1
    );
  };

  return (
    <section
      id="certificados"
      className="bg-white px-6 py-20 sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="font-title text-center text-4xl font-medium text-[#17263d] sm:text-5xl">
          Certificados
        </h2>

        <div className="mx-auto my-6 h-[2px] w-14 bg-[#8295b5]" />

        <p className="mx-auto mb-14 max-w-2xl text-center text-sm leading-7 text-[#52627a]">
          Formación y certificaciones que respaldan mis
          conocimientos y desarrollo profesional.
        </p>


        {/* CARRUSEL */}

        <div className="relative">

          <button
            onClick={previous}
            className="absolute -left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfe4ea] bg-white shadow-md transition hover:bg-[#17263d] hover:text-white lg:-left-16"
            aria-label="Anterior"
          >
            ←
          </button>


          <div className="overflow-hidden px-1 py-2">

            <div
              className="flex gap-5 transition-transform duration-500"
              style={{
                transform: `translateX(calc(-${current} * (33.333% + 6.67px)))`,
              }}
            >

              {certificates.map((certificate) => (
                <article
                  key={certificate.title}
                  className="min-w-full rounded-md border border-[#dfe4ea] bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:min-w-[calc((100%-20px)/2)] lg:min-w-[calc((100%-40px)/3)]"
                >

                  <span className="text-xs uppercase tracking-[1px] text-[#8295b5]">
                    Certificado
                  </span>

                  <h3 className="mt-4 font-title text-xl text-[#17263d]">
                    {certificate.title}
                  </h3>

                  <p className="mt-5 text-sm text-[#52627a]">
                    {certificate.description}
                  </p>

                </article>
              ))}

            </div>

          </div>


          <button
            onClick={next}
            className="absolute -right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfe4ea] bg-white shadow-md transition hover:bg-[#17263d] hover:text-white lg:-right-16"
            aria-label="Siguiente"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}