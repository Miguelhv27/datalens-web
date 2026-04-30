import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home({ openModal }) {
  const [servicioActivo, setServicioActivo] = useState(0);
  const navigate = useNavigate();

  const servicios = [
    {
      titulo: "Analítica predictiva",
      imagen: "/predictiva.png",
      p1: "Desarrollamos modelos avanzados que permiten anticipar comportamientos clave del negocio, como el riesgo de fraude, la demanda futura o la probabilidad de abandono de clientes.",
      p2: "Estas soluciones permiten tomar decisiones proactivas, optimizar recursos y reducir incertidumbre en entornos altamente competitivos.",
    },
    {
      titulo: "Business Intelligence",
      imagen: "/BI.png",
      p1: "Diseñamos dashboards interactivos y sistemas de indicadores que facilitan el monitoreo continuo del desempeño organizacional.",
      p2: "Integramos múltiples fuentes de datos para construir una visión unificada del negocio, permitiendo decisiones más rápidas, informadas y alineadas con los objetivos estratégicos.",
    },
    {
      titulo: "Estrategia de datos",
      imagen: "/estrategia.png",
      p1: "Acompañamos a las organizaciones en la definición e implementación de su estrategia analítica, alineando el uso de datos con los objetivos de negocio.",
      p2: "Desde la definición de KPIs hasta la estructuración de pipelines de datos, garantizamos una base sólida para la toma de decisiones basada en evidencia.",
    },
  ];

  return (
    <div>

      {/* HERO */}
      <section className="bg-gray-50 py-20 px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

          <div className="flex-1 text-left">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
              Analítica avanzada · BI · Modelos predictivos
            </span>
            <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Convertimos datos en decisiones
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              En Datalens ayudamos a organizaciones a transformar grandes volúmenes de datos en
              información estratégica, combinando analítica avanzada, inteligencia de negocio y modelos predictivos
              para mejorar la eficiencia, reducir riesgos y potenciar el crecimiento.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => navigate("/webinars")}
                className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
              >
                Explorar webinars
              </button>
              <button
                onClick={() => openModal("consultoria")}
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded font-semibold hover:bg-blue-50 transition"
              >
                Agendar consultoría
              </button>
            </div>
          </div>

          <div className="flex-1">
            <img
              src="/datos_decisiones.png"
              alt="Analítica de datos"
              className="w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* SERVICIOS — carrusel */}
      <section className="py-24 px-10 bg-white">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Soluciones diseñadas para decisiones estratégicas
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Nuestro enfoque combina análisis técnico con entendimiento del negocio,
          permitiendo implementar soluciones que generan impacto tangible en la operación y la estrategia.
        </p>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-center">

          <div className="flex-1">
            <img
              src={servicios[servicioActivo].imagen}
              alt={servicios[servicioActivo].titulo}
              className="w-full rounded-2xl object-cover shadow-md transition-all duration-300"
            />
          </div>

          <div className="flex-1">

            <div className="flex gap-2 mb-8 flex-wrap">
              {servicios.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setServicioActivo(i)}
                  className={`px-3 py-1 rounded-full text-sm font-semibold transition ${
                    servicioActivo === i
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {s.titulo}
                </button>
              ))}
            </div>

            <div className="transition-all">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                {servicios[servicioActivo].titulo}
              </h3>
              <p className="text-gray-600 mb-4">
                {servicios[servicioActivo].p1}
              </p>
              <p className="text-gray-600">
                {servicios[servicioActivo].p2}
              </p>
            </div>

            <div className="flex gap-2 mt-8">
              {servicios.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setServicioActivo(i)}
                  className={`h-2 rounded-full transition-all ${
                    servicioActivo === i ? "w-8 bg-blue-600" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section className="py-24 px-10 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Quiénes somos
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          Creemos que los datos no solo describen lo que ha ocurrido en una organización,
          sino que representan una oportunidad para entender, anticipar y transformar su futuro.
          En un entorno cada vez más competitivo, la capacidad de tomar decisiones informadas
          se convierte en una ventaja estratégica clave.
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

          {/* MISIÓN */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src="/motor.png"
              alt="Nuestra misión"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                Nuestra misión
              </h3>
              <p className="text-gray-600 mb-3">
                Democratizar el acceso a la analítica avanzada, permitiendo que organizaciones
                de cualquier tamaño puedan tomar decisiones estratégicas basadas en datos con
                el mismo nivel de sofisticación que las grandes corporaciones.
              </p>
              <p className="text-gray-600">
                Combinamos experiencia técnica con comprensión profunda del negocio para entregar
                soluciones que generan impacto real, medible y sostenible en cada organización
                que acompañamos.
              </p>
            </div>
          </div>

          {/* VISIÓN */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src="/evidencia.png"
              alt="Nuestra visión"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                Nuestra visión
              </h3>
              <p className="text-gray-600 mb-3">
                Ser el referente en analítica de datos para organizaciones en América Latina,
                construyendo un ecosistema donde los datos sean el centro de cada decisión
                estratégica y operativa.
              </p>
              <p className="text-gray-600">
                Nuestro enfoque busca cerrar la brecha entre el análisis técnico y la toma de decisiones,
                asegurando que los insights generados se traduzcan en acciones concretas y resultados
                tangibles para cada cliente.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* VALORES */}
      <section className="py-24 px-10 bg-white">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Lo que nos diferencia
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Más allá de la tecnología, son nuestros principios los que guían cada proyecto
          y cada relación con nuestros clientes.
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icono: "📊",
              titulo: "Rigor analítico",
              descripcion:
                "Cada solución está respaldada por metodologías estadísticas sólidas y validadas, garantizando resultados confiables y reproducibles.",
            },
            {
              icono: "🤝",
              titulo: "Enfoque en el negocio",
              descripcion:
                "No solo entregamos modelos, entendemos el contexto organizacional para asegurar que cada insight sea accionable y relevante.",
            },
            {
              icono: "🚀",
              titulo: "Impacto tangible",
              descripcion:
                "Medimos nuestro éxito por los resultados reales que generamos: eficiencia operativa, reducción de riesgos y crecimiento sostenible.",
            },
          ].map((v, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all"
            >
              <div className="text-4xl mb-4">{v.icono}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">{v.titulo}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Convierte tus datos en una ventaja competitiva
        </h2>
        <p className="max-w-2xl mx-auto mb-8">
          Agenda una sesión con nuestro equipo y descubre cómo implementar soluciones analíticas
          que generen impacto real en tu organización.
        </p>
        <button
          onClick={() => openModal("consultoria")}
          className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition"
        >
          Agendar consultoría
        </button>
      </section>

    </div>
  );
}