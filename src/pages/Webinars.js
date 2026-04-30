import { useState } from "react";

function DescuentosSection({ openModal }) {
  return (
    <section className="py-16 px-10 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Descuentos y promociones
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Mientras más aprendes, más ahorras. Nuestros descuentos por volumen están diseñados
          para profesionales y equipos que quieren maximizar su formación.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">1 webinar</p>
            <p className="text-4xl font-bold text-gray-800 mb-1">0%</p>
            <p className="text-gray-500 text-sm mb-6">Precio regular</p>
            <ul className="text-sm text-gray-600 flex flex-col gap-2 text-left">
              <li>— Acceso a la sesión en vivo</li>
              <li>— Grabación disponible 30 días</li>
              <li>— Material de apoyo en PDF</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-2xl border-2 border-blue-300 shadow-md p-6 text-center relative">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
              Recomendado
            </span>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-3">2 webinars</p>
            <p className="text-4xl font-bold text-blue-700 mb-1">10%</p>
            <p className="text-blue-500 text-sm mb-6">Descuento sobre el total</p>
            <ul className="text-sm text-blue-700 flex flex-col gap-2 text-left">
              <li>— Todo lo del plan individual</li>
              <li>— Grabación disponible 60 días</li>
              <li>— Sesión de preguntas por correo</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">3 o más webinars</p>
            <p className="text-4xl font-bold text-gray-800 mb-1">20%</p>
            <p className="text-gray-500 text-sm mb-6">Descuento sobre el total</p>
            <ul className="text-sm text-gray-600 flex flex-col gap-2 text-left">
              <li>— Todo lo del plan 2 webinars</li>
              <li>— Grabación disponible 90 días</li>
              <li>— 30 min de consultoría individual</li>
              <li>— Certificado de participación</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">
                ¿Quieres inscribir a tu equipo?
              </h3>
              <p className="text-gray-500 text-sm max-w-lg">
                Diseñamos paquetes a medida para equipos que quieren formarse juntos.
                Cuéntanos cuántas personas son, qué temas les interesan y te preparamos
                una propuesta con descuento corporativo.
              </p>
            </div>
            <button
              onClick={() => openModal("paqueteGrupal")}
              className="flex-shrink-0 flex flex-col items-center bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md text-center"
            >
              <span className="text-sm font-bold">Cotizar paquete grupal</span>
              <span className="text-xs text-blue-200 mt-0.5">Respuesta en menos de 24h</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WebinarDetalle({ w, formatPrecio, openModal, onVolver }) {
  return (
    <div>
      <section className="bg-gray-50 py-16 px-10">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onVolver}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-8 hover:underline"
          >
            ← Volver a webinars
          </button>

          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <div className="relative">
                <img
                  src={w.imagen}
                  alt={w.titulo}
                  className="w-full rounded-2xl object-cover shadow-lg"
                />
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {w.tag}
                </span>
                {w.agotado && (
                  <div className="absolute inset-0 bg-gray-900 bg-opacity-60 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl tracking-widest">AGOTADO</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{w.titulo}</h1>
              <p className="text-gray-600 mb-6">{w.descripcion}</p>

              <div className="flex items-center gap-3 mb-6 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {w.ponente.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{w.ponente}</p>
                  <p className="text-gray-500 text-xs">{w.cargoponente}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: "Fecha", valor: w.fecha },
                  { label: "Horario", valor: w.hora },
                  { label: "Modalidad", valor: w.modalidad },
                  { label: "Plataforma", valor: w.plataforma },
                  { label: "Duración", valor: w.duracion },
                  { label: "Cupos disponibles", valor: w.agotado ? "Sin cupos" : w.cupos + " cupos" },
                ].map((d, i) => (
                  <div key={i} className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-1">{d.label}</p>
                    <p className={`text-sm font-medium ${d.label === "Cupos disponibles" && w.agotado ? "text-red-500" : "text-gray-800"}`}>
                      {d.valor}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">Inversión</p>
                <p className="text-3xl font-bold text-blue-700 mb-4">{formatPrecio(w.precio)}</p>
                {w.agotado ? (
                  <>
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-500 py-3 rounded-xl font-semibold cursor-not-allowed mb-3"
                    >
                      Inscripciones cerradas
                    </button>
                    <button
                      onClick={() => openModal("consultoria")}
                      className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm"
                    >
                      Avisarme de la próxima edición
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => openModal("webinar")}
                      className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mb-3"
                    >
                      Inscribirme ahora
                    </button>
                    <button
                      onClick={() => openModal("paqueteGrupal")}
                      className="w-full border-2 border-blue-200 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm"
                    >
                      Inscribir a mi equipo con descuento
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-10 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Sobre este webinar</h2>
            <p className="text-gray-600 leading-relaxed">{w.detalle}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Temas cubiertos</h2>
            <ul className="flex flex-col gap-3">
              {w.temas.map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Webinars({ openModal }) {
  const [webinarSeleccionado, setWebinarSeleccionado] = useState(null);
  const [filtroTag, setFiltroTag] = useState("Todos");

  const webinars = [
    {
      id: 1,
      titulo: "Detección de fraude en banca",
      imagen: "/fraude_banca.png",
      descripcion: "Aprende cómo implementar modelos predictivos para identificar transacciones sospechosas y reducir pérdidas financieras.",
      tag: "Finanzas",
      agotado: false,
      precio: 1199000,
      ponente: "Dr. Andrés Morales",
      cargoponente: "Data Scientist Senior — Bancolombia",
      fecha: "15 de agosto, 2026",
      hora: "9:00 AM – 1:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 8,
      detalle: "Este webinar aborda los principales métodos de detección de anomalías aplicados al sector financiero. Cubrimos desde análisis exploratorio de datos transaccionales hasta la implementación de modelos de machine learning supervisados y no supervisados.",
      temas: [
        "Fundamentos de detección de anomalías",
        "Modelos supervisados: Random Forest y XGBoost para fraude",
        "Detección en tiempo real con streaming de datos",
        "Gestión de falsos positivos y calibración de umbrales",
        "Caso práctico: dataset de transacciones reales (anonimizado)",
      ],
    },
    {
      id: 2,
      titulo: "Optimización de inventarios con ML",
      imagen: "/inventarios.png",
      descripcion: "Descubre cómo predecir la demanda y mejorar la gestión de inventarios mediante modelos de machine learning.",
      tag: "Operaciones",
      agotado: true,
      precio: 1399000,
      ponente: "Ing. Camila Restrepo",
      cargoponente: "Supply Chain Analytics Lead — Grupo Éxito",
      fecha: "22 de agosto, 2026",
      hora: "2:00 PM – 6:00 PM (COT)",
      modalidad: "Presencial",
      plataforma: "Bogotá — Zona Rosa Business Center",
      duracion: "4 horas",
      cupos: 0,
      detalle: "Aprenderás a construir modelos de pronóstico de demanda y a integrarlos con sistemas de gestión de inventarios. Abordaremos métodos clásicos de series de tiempo y enfoques modernos basados en redes neuronales.",
      temas: [
        "Series de tiempo: ARIMA, Prophet y Exponential Smoothing",
        "Redes LSTM para pronóstico de demanda",
        "Segmentación ABC-XYZ de inventarios",
        "Cálculo de stock de seguridad con modelos probabilísticos",
        "Implementación en Python con casos reales del retail colombiano",
      ],
    },
    {
      id: 3,
      titulo: "Analítica clínica en el sector salud",
      imagen: "/datos_salud.png",
      descripcion: "Explora cómo los datos clínicos pueden mejorar la eficiencia operativa y apoyar decisiones médicas.",
      tag: "Salud",
      agotado: false,
      precio: 1299000,
      ponente: "Dra. Valeria Ospina",
      cargoponente: "Health Data Scientist — Clínica del Country",
      fecha: "5 de septiembre, 2026",
      hora: "8:00 AM – 12:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Microsoft Teams",
      duracion: "4 horas",
      cupos: 22,
      detalle: "Exploraremos el uso de analítica avanzada en contextos clínicos, con énfasis en la privacidad de los datos, el cumplimiento regulatorio y la generación de insights accionables para equipos médicos y administrativos.",
      temas: [
        "Regulación y manejo ético de datos clínicos en Colombia",
        "Modelos predictivos de readmisión hospitalaria",
        "Optimización de agendas médicas con ML",
        "Dashboards clínicos en Tableau y Power BI",
        "Caso práctico: análisis de urgencias en clínica de mediana complejidad",
      ],
    },
    {
      id: 4,
      titulo: "Business Intelligence para gerentes",
      imagen: "/BI.png",
      descripcion: "Domina las herramientas de BI más usadas en el mercado y aprende a construir dashboards que impulsen decisiones.",
      tag: "Estrategia",
      agotado: false,
      precio: 1199000,
      ponente: "Juan Pablo Gómez",
      cargoponente: "BI Consultant — McKinsey & Company Colombia",
      fecha: "12 de septiembre, 2026",
      hora: "10:00 AM – 2:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 30,
      detalle: "Un webinar diseñado para líderes y tomadores de decisiones que quieren aprovechar el poder de los datos sin necesidad de un perfil técnico profundo. Aprenderás a definir métricas clave, interpretar dashboards y comunicar hallazgos estratégicamente.",
      temas: [
        "Definición de KPIs alineados a objetivos de negocio",
        "Power BI: construcción de dashboards desde cero",
        "Storytelling con datos para audiencias ejecutivas",
        "Conexión y transformación de múltiples fuentes de datos",
        "Errores comunes en la interpretación de métricas",
      ],
    },
    {
      id: 5,
      titulo: "Estrategia de datos para startups",
      imagen: "/estrategia.png",
      descripcion: "Aprende a construir una estrategia de datos escalable desde etapas tempranas de tu empresa.",
      tag: "Estrategia",
      agotado: false,
      precio: 1199000,
      ponente: "Santiago Vargas",
      cargoponente: "Head of Data — Rappi",
      fecha: "19 de septiembre, 2026",
      hora: "3:00 PM – 7:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 25,
      detalle: "Diseñado para fundadores, CPOs y equipos de producto que necesitan tomar decisiones respaldadas por datos en contextos de alta incertidumbre y recursos limitados. Cubrimos desde la infraestructura mínima viable hasta los primeros modelos analíticos.",
      temas: [
        "Stack de datos mínimo viable para una startup",
        "Definición de métricas North Star y métricas de activación",
        "Pipelines de datos con herramientas low-cost",
        "Cultura de datos en equipos pequeños",
        "Caso práctico: growth analytics en una fintech colombiana",
      ],
    },
    {
      id: 6,
      titulo: "Analítica predictiva en retail",
      imagen: "/predictiva.png",
      descripcion: "Implementa modelos de churn, recomendación y pricing dinámico orientados al comercio minorista.",
      tag: "Finanzas",
      agotado: true,
      precio: 1799000,
      ponente: "María Fernanda Torres",
      cargoponente: "Principal Data Scientist — Falabella Colombia",
      fecha: "26 de septiembre, 2026",
      hora: "9:00 AM – 1:00 PM (COT)",
      modalidad: "Presencial",
      plataforma: "Medellín — Ruta N Centro de Innovación",
      duracion: "4 horas",
      cupos: 0,
      detalle: "Uno de nuestros webinars más demandados. Cubrimos tres casos de uso clave para el retail: predicción de abandono de clientes, sistemas de recomendación de productos y estrategias de pricing dinámico basado en modelos de elasticidad.",
      temas: [
        "Modelos de churn prediction con datos transaccionales",
        "Sistemas de recomendación: filtrado colaborativo y basado en contenido",
        "Pricing dinámico y modelos de elasticidad de precio",
        "Segmentación de clientes con clustering",
        "Implementación y monitoreo en producción",
      ],
    },
  ];

  const tags = ["Todos", ...Array.from(new Set(webinars.map((w) => w.tag)))];
  const filtrados = filtroTag === "Todos" ? webinars : webinars.filter((w) => w.tag === filtroTag);
  const disponibles = filtrados.filter((w) => !w.agotado);
  const agotados = filtrados.filter((w) => w.agotado);
  const ordenados = [...disponibles, ...agotados];

  const formatPrecio = (precio) =>
    precio.toLocaleString("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 });

  if (webinarSeleccionado) {
    return (
      <WebinarDetalle
        w={webinarSeleccionado}
        formatPrecio={formatPrecio}
        openModal={openModal}
        onVolver={() => setWebinarSeleccionado(null)}
      />
    );
  }

  return (
    <div>
      <section className="bg-gray-50 py-20 px-10 text-center">
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
          Formación aplicada · Expertos del sector · Casos reales
        </span>
        <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
          Webinars especializados
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Sesiones intensivas con expertos del sector para resolver problemas reales con datos.
          Formación práctica, directamente aplicable a tu organización.
        </p>
      </section>

      <section className="bg-blue-600 py-8 px-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white">
            <p className="font-bold text-lg mb-1">Inscribe más de un webinar y ahorra</p>
            <p className="text-blue-100 text-sm">
              2 webinars → 10% de descuento &nbsp;·&nbsp; 3 o más → 20% de descuento en el total
            </p>
          </div>
          <button
            onClick={() => openModal("paqueteIndividual")}
            className="flex flex-col items-center bg-white text-blue-600 px-7 py-3 rounded-xl font-semibold hover:bg-blue-50 transition flex-shrink-0 shadow-sm text-center"
          >
            <span className="text-sm font-bold">Cotizar paquete</span>
            <span className="text-xs text-blue-400 mt-0.5">Respuesta en menos de 24h</span>
          </button>
        </div>
      </section>

      <section className="py-8 px-10 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto flex gap-2 flex-wrap">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFiltroTag(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                filtroTag === tag
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 px-10 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {ordenados.map((w) => (
            <div
              key={w.id}
              className={`group relative bg-gray-50 rounded-2xl overflow-hidden border transition-all ${
                w.agotado
                  ? "border-gray-200 opacity-75"
                  : "border-gray-100 hover:shadow-xl hover:border-blue-100"
              }`}
            >
              <div className="relative">
                <img
                  src={w.imagen}
                  alt={w.titulo}
                  className={`w-full h-44 object-cover transition-transform duration-300 ${
                    !w.agotado ? "group-hover:scale-105" : "grayscale"
                  }`}
                />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {w.tag}
                </span>
                {w.agotado && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Agotado
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold text-gray-800 mb-2 leading-snug">{w.titulo}</h3>
                <p className="text-gray-500 text-sm mb-3 leading-relaxed">{w.descripcion}</p>

                <div className="flex flex-col gap-1 mb-4">
                  <p className="text-xs text-gray-400">{w.fecha} · {w.modalidad}</p>
                  <p className="text-xs text-gray-400">{w.ponente}</p>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-blue-700 font-bold text-base">{formatPrecio(w.precio)}</span>
                  {!w.agotado && w.cupos <= 10 && (
                    <span className="text-xs text-orange-500 font-semibold">
                      Solo {w.cupos} cupos
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setWebinarSeleccionado(w)}
                    className="w-full border border-blue-600 text-blue-600 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50 transition"
                  >
                    Ver detalles
                  </button>
                  {!w.agotado ? (
                    <button
                      onClick={() => openModal("webinar")}
                      className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                    >
                      Inscribirme
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-200 text-gray-400 py-2 rounded-lg text-sm font-semibold cursor-not-allowed"
                    >
                      Inscripciones cerradas
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <DescuentosSection openModal={openModal} />

      <section className="py-20 bg-blue-600 text-white text-center px-10">
        <h2 className="text-3xl font-bold mb-4">¿Tu equipo necesita formación personalizada?</h2>
        <p className="max-w-2xl mx-auto mb-8 text-blue-100">
          Ofrecemos versiones corporativas de nuestros webinars adaptadas a los datos y retos específicos de tu organización.
        </p>
        <button
          onClick={() => openModal("paqueteGrupal")}
          className="flex flex-col items-center mx-auto bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition shadow-md text-center"
        >
          <span className="text-sm font-bold">Consultar formato corporativo</span>
          <span className="text-xs text-blue-400 mt-0.5">Adaptado a tu organización</span>
        </button>
      </section>
    </div>
  );
}