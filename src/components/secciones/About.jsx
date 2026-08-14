const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git & GitHub",
  "Supabase",
];

export default function About() {
  return (
    <section
      id="habilidades"
      className="bg-[#f7f8fa] px-6 py-20 sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        
        <h2 className="font-title text-center text-4xl font-medium text-[#17263d] sm:text-5xl">
          Sobre mí & Habilidades
        </h2>

        <div className="mx-auto my-6 h-[2px] w-14 bg-[#8295b5]" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          
          {/* SOBRE MÍ */}

          <div>
            <h3 className="font-title text-2xl text-[#17263d]">
              Sobre mí
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-7 text-[#52627a]">
              <p>
                Soy desarrolladora web con pasión por crear
                soluciones digitales que combinen diseño,
                funcionalidad y rendimiento.
              </p>

              <p>
                Me especializo en el desarrollo de aplicaciones
                web modernas, responsive y escalables,
                utilizando tecnologías actuales y buenas
                prácticas.
              </p>

              <p>
                Me gusta aprender continuamente, enfrentar
                nuevos retos y construir proyectos que generen
                valor real.
              </p>
            </div>
          </div>


          {/* HABILIDADES */}

          <div className="border-t border-[#dfe4ea] pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            
            <h3 className="font-title text-2xl text-[#17263d]">
              Habilidades
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-4 rounded-md border border-[#dfe4ea] bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#f1f3f6] text-xs font-semibold text-[#17263d]">
                    {skill === "JavaScript"
                      ? "JS"
                      : skill === "Tailwind CSS"
                      ? "TW"
                      : skill === "Git & GitHub"
                      ? "GH"
                      : skill === "Supabase"
                      ? "SB"
                      : skill.substring(0, 2).toUpperCase()}
                  </div>

                  <span className="text-sm font-medium text-[#26354a]">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}