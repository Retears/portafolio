const references = [
  {
    initials: "AG",
    name: "Ana García",
    position: "Gerente de Proyectos",
    company: "TechSolutions",
    email: "ana.garcia@empresa.com",
    phone: "+34 600 123 456",
  },
  {
    initials: "JR",
    name: "Juan Rodríguez",
    position: "CTO",
    company: "InnovaWeb",
    email: "juan.rodriguez@empresa.com",
    phone: "+34 600 987 654",
  },
  {
    initials: "MD",
    name: "María Delgado",
    position: "CEO",
    company: "Diseño & Código",
    email: "maria.delgado@empresa.com",
    phone: "+34 600 456 789",
  },
];

export default function References() {
  return (
    <section
      id="referencias"
      className="bg-[#f7f8fa] px-6 py-20 sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="font-title text-center text-4xl font-medium text-[#17263d] sm:text-5xl">
          Referencias
        </h2>

        <div className="mx-auto my-6 h-[2px] w-14 bg-[#8295b5]" />

        <p className="mx-auto mb-14 max-w-2xl text-center text-sm leading-7 text-[#52627a]">
          Personas y profesionales que pueden aportar
          referencias sobre mi experiencia y forma de trabajar.
        </p>


        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {references.map((reference) => (
            <article
              key={reference.name}
              className="rounded-md border border-[#dfe4ea] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#17263d] text-sm font-semibold text-white">
                  {reference.initials}
                </div>

                <div>

                  <h3 className="font-title text-lg text-[#17263d]">
                    {reference.name}
                  </h3>

                  <p className="text-xs text-[#52627a]">
                    {reference.position}
                  </p>

                  <p className="text-xs text-[#8295b5]">
                    {reference.company}
                  </p>

                </div>

              </div>


              <div className="mt-6 border-t border-[#dfe4ea] pt-5">

                <p className="text-xs text-[#52627a]">
                  ✉ {reference.email}
                </p>

                <p className="mt-2 text-xs text-[#52627a]">
                  ☎ {reference.phone}
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}