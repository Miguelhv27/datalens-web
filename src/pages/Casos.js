export default function Casos() {
  const casos = [
    {
      sector: "Banca",
      imagen: "/banca.png",
      tag: "Finanzas",
      problema: "Las entidades financieras enfrentan altos volúmenes de transacciones donde detectar fraude en tiempo real es crítico para reducir pérdidas.",
      solucion: "Implementamos modelos de machine learning que identifican patrones anómalos y predicen comportamientos sospechosos en tiempo real.",
      impacto: "Reducción de fraude, mejora en la gestión de riesgo y decisiones más rápidas.",
    },
    {
      sector: "Salud",
      imagen: "/salud.png",
      tag: "Salud",
      problema: "El sector salud requiere optimizar recursos y mejorar la calidad del servicio en entornos altamente demandantes.",
      solucion: "Desarrollamos modelos analíticos que permiten predecir demanda de servicios, optimizar asignación de recursos y apoyar decisiones clínicas.",
      impacto: "Mayor eficiencia operativa y mejora en la atención al paciente.",
    },
    {
      sector: "Industria",
      imagen: "/industria.png",
      tag: "Manufactura",
      problema: "Las empresas industriales necesitan anticipar la demanda y optimizar sus procesos productivos para mantenerse competitivas.",
      solucion: "Implementamos modelos predictivos que permiten estimar la demanda futura y mejorar la planificación de inventarios y producción.",
      impacto: "Reducción de costos operativos y mejora en la eficiencia productiva.",
    },
  ];

  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-gray-50 py-20 px-10 text-center">
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
          Industrias · Soluciones · Resultados
        </span>
        <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
          Casos de uso
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Aplicamos analítica avanzada para resolver problemas reales en distintas industrias,
          generando impacto tangible en la toma de decisiones y en los resultados del negocio.
        </p>
      </section>

      {/* CASOS */}
      <section className="py-24 px-10 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col gap-24">

          {casos.map((c, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                i % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Imagen */}
              <div className="flex-1">
                <div className="relative">
                  <img
                    src={c.imagen}
                    alt={c.sector}
                    className="w-full rounded-2xl object-cover shadow-lg"
                  />
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {c.tag}
                  </span>
                </div>
              </div>

              {/* Texto */}
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">
                  {c.sector}
                </h2>

                {/* Problema */}
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                    Desafío
                  </span>
                  <p className="text-gray-600">
                    {c.problema}
                  </p>
                </div>

                {/* Solución */}
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                    Solución
                  </span>
                  <p className="text-gray-600">
                    {c.solucion}
                  </p>
                </div>

                {/* Impacto */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1 block">
                    Impacto
                  </span>
                  <p className="text-blue-800 font-semibold text-sm">
                    {c.impacto}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-blue-600 text-white text-center px-10">
        <h2 className="text-3xl font-bold mb-4">
          ¿Tu industria tiene un reto similar?
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-blue-100">
          Cuéntanos tu caso y exploramos juntos cómo los datos pueden transformar
          tu operación y potenciar tus decisiones.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition">
          Agendar consultoría
        </button>
      </section>

    </div>
  );
}