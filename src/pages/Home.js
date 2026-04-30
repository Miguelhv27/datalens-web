import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home({ openModal }) {
  const webinarRef = useRef(null);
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

  const webinarsPreview = [
    {
      titulo: "Detección de fraude en banca",
      imagen: "/fraude_banca.png",
      descripcion: "Modelos predictivos para identificar transacciones sospechosas y reducir pérdidas financieras.",
      tag: "Finanzas",
      fecha: "15 ago 2025",
      precio: 1199000,
    },
    {
      titulo: "Analítica clínica en el sector salud",
      imagen: "/datos_salud.png",
      descripcion: "Cómo los datos clínicos pueden mejorar la eficiencia operativa y apoyar decisiones médicas.",
      tag: "Salud",
      fecha: "5 sep 2025",
      precio: 1299000,
    },
    {
      titulo: "Business Intelligence para gerentes",
      imagen: "/BI.png",
      descripcion: "Dashboards, KPIs y storytelling con datos para líderes y tomadores de decisiones.",
      tag: "Estrategia",
      fecha: "12 sep 2025",
      precio: 1199000,
    },
  ];

  const formatPrecio = (precio) =>
    precio.toLocaleString("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 });

  return (
    <div>

      {/* HERO */}
      <section className="bg-gray-50 py-20 px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

          {/* Texto */}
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

          {/* Imagen */}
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

          {/* Imagen izquierda — cambia con el servicio activo */}
          <div className="flex-1">
            <img
              src={servicios[servicioActivo].imagen}
              alt={servicios[servicioActivo].titulo}
              className="w-full rounded-2xl object-cover shadow-md transition-all duration-300"
            />
          </div>

          {/* Carrusel derecha */}
          <div className="flex-1">

            {/* Tabs */}
            <div className="flex gap-2 mb-8">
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

            {/* Contenido activo */}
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

            {/* Indicadores */}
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

      {/* NUESTRA VISIÓN */}
      <section className="py-24 px-10 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          Nuestra visión
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          Creemos que los datos no solo describen lo que ha ocurrido en una organización,
          sino que representan una oportunidad para entender, anticipar y transformar su futuro.
          En un entorno cada vez más competitivo, la capacidad de tomar decisiones informadas
          se convierte en una ventaja estratégica clave.
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src="/evidencia.png"
              alt="Decisiones basadas en evidencia"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                Decisiones basadas en evidencia
              </h3>
              <p className="text-gray-600 mb-3">
                Promovemos un enfoque en el que las decisiones no dependen únicamente de la intuición,
                sino que se apoyan en el análisis riguroso de datos. Esto permite reducir la incertidumbre
                y aumentar la precisión en la planificación estratégica.
              </p>
              <p className="text-gray-600">
                A través de herramientas analíticas y modelos estadísticos, es posible identificar patrones,
                tendencias y oportunidades que no son evidentes a simple vista.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src="/motor.png"
              alt="Datos como motor de crecimiento"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                Datos como motor de crecimiento
              </h3>
              <p className="text-gray-600 mb-3">
                Entendemos los datos como un activo estratégico que puede impulsar la innovación
                y la eficiencia dentro de las organizaciones. Su correcta utilización permite optimizar procesos,
                mejorar la experiencia del cliente y descubrir nuevas oportunidades de negocio.
              </p>
              <p className="text-gray-600">
                Nuestro enfoque busca cerrar la brecha entre el análisis técnico y la toma de decisiones,
                asegurando que los insights generados se traduzcan en acciones concretas.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* WEBINARS PREVIEW */}
      <section ref={webinarRef} className="py-24 px-10 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3">
                Próximos webinars
              </h2>
              <p className="text-gray-600 max-w-xl">
                Formación aplicada con expertos del sector. Sesiones intensivas orientadas
                a resolver problemas reales con datos.
              </p>
            </div>
            <button
              onClick={() => navigate("/webinars")}
              className="flex-shrink-0 border border-blue-600 text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-blue-50 transition text-sm"
            >
              Ver todos los webinars →
            </button>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
            {webinarsPreview.map((w, i) => (
              <div
                key={i}
                className="group bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all"
              >
                <div className="relative">
                  <img
                    src={w.imagen}
                    alt={w.titulo}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {w.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-gray-800 mb-2 leading-snug">{w.titulo}</h3>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">{w.descripcion}</p>
                  <p className="text-xs text-gray-400 mb-4">{w.fecha}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-blue-700 font-bold">{formatPrecio(w.precio)}</span>
                  </div>
                  <button
                    onClick={() => navigate("/webinars")}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
                  >
                    Ver más
                  </button>
                </div>
              </div>
            ))}
          </div>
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