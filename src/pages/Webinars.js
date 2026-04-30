import { useState } from "react";

function DescuentosSection({ openModal }) {
  return (
    <section className="py-16 px-10 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Descuentos y promociones
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Mientras mas aprendes, mas ahorras. Nuestros descuentos por volumen estan disenados
          para profesionales y equipos que quieren maximizar su formacion.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">1 webinar</p>
            <p className="text-4xl font-bold text-gray-800 mb-1">0%</p>
            <p className="text-gray-500 text-sm mb-6">Precio regular</p>
            <ul className="text-sm text-gray-600 flex flex-col gap-2 text-left">
              <li>- Acceso a la sesion en vivo</li>
              <li>- Grabacion disponible 30 dias</li>
              <li>- Material de apoyo en PDF</li>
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
              <li>- Todo lo del plan individual</li>
              <li>- Grabacion disponible 60 dias</li>
              <li>- Sesion de preguntas por correo</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">3 o mas webinars</p>
            <p className="text-4xl font-bold text-gray-800 mb-1">20%</p>
            <p className="text-gray-500 text-sm mb-6">Descuento sobre el total</p>
            <ul className="text-sm text-gray-600 flex flex-col gap-2 text-left">
              <li>- Todo lo del plan 2 webinars</li>
              <li>- Grabacion disponible 90 dias</li>
              <li>- 30 min de consultoria individual</li>
              <li>- Certificado de participacion</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">
                Quieres inscribir a tu equipo?
              </h3>
              <p className="text-gray-500 text-sm max-w-lg">
                Disenamos paquetes a medida para equipos que quieren formarse juntos.
                Cuentanos cuantas personas son, que temas les interesan y te preparamos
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

function WebinarDetalle({ w, formatPrecio, openModal, onVolver, usuario, carrito, agregarAlCarrito, quitarDelCarrito }) {
  const estaEnCarrito = carrito.some((c) => c.id === w.id);

  const handleAgregar = () => {
    if (!usuario) {
      openModal("loginRequerido");
      return;
    }
    if (estaEnCarrito) {
      quitarDelCarrito(w.id);
    } else {
      agregarAlCarrito(w);
    }
  };

  const handleComprar = () => {
    if (!usuario) {
      openModal("loginRequerido");
      return;
    }
    if (!estaEnCarrito) agregarAlCarrito(w);
    openModal("carrito");
  };

  return (
    <div>
      <section className="bg-gray-50 py-16 px-10">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onVolver}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-8 hover:underline"
          >
            Volver a webinars
          </button>

          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <div className="relative">
                <img src={w.imagen} alt={w.titulo} className="w-full rounded-2xl object-cover shadow-lg" />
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
                  { label: "Duracion", valor: w.duracion },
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
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">Inversion</p>
                <p className="text-3xl font-bold text-blue-700 mb-4">{formatPrecio(w.precio)}</p>
                {w.agotado ? (
                  <>
                    <button disabled className="w-full bg-gray-300 text-gray-500 py-3 rounded-xl font-semibold cursor-not-allowed mb-3">
                      Inscripciones cerradas
                    </button>
                    <button
                      onClick={() => openModal("consultoria")}
                      className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm"
                    >
                      Avisarme de la proxima edicion
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleComprar}
                      className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mb-3"
                    >
                      Comprar ahora
                    </button>
                    <button
                      onClick={handleAgregar}
                      className={`w-full border-2 py-3 rounded-xl font-semibold transition text-sm ${
                        estaEnCarrito
                          ? "border-red-300 text-red-500 hover:bg-red-50"
                          : "border-blue-200 text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      {estaEnCarrito ? "Quitar del carrito" : "Agregar al carrito"}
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

export default function Webinars({ openModal, usuario, carrito, agregarAlCarrito, quitarDelCarrito }) {
  const [webinarSeleccionado, setWebinarSeleccionado] = useState(null);
  const [filtroTag, setFiltroTag] = useState("Todos");

  const webinars = [
    {
      id: 1,
      titulo: "Deteccion de fraude en banca",
      imagen: "/fraude_banca.png",
      descripcion: "Aprende como implementar modelos predictivos para identificar transacciones sospechosas y reducir perdidas financieras.",
      tag: "Finanzas",
      agotado: false,
      precio: 1199000,
      ponente: "Dr. Andres Morales",
      cargoponente: "Data Scientist Senior - Bancolombia",
      fecha: "15 de agosto, 2026",
      hora: "9:00 AM - 1:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 8,
      detalle: "Este webinar aborda los principales metodos de deteccion de anomalias aplicados al sector financiero. Cubrimos desde analisis exploratorio de datos transaccionales hasta la implementacion de modelos de machine learning supervisados y no supervisados.",
      temas: [
        "Fundamentos de deteccion de anomalias",
        "Modelos supervisados: Random Forest y XGBoost para fraude",
        "Deteccion en tiempo real con streaming de datos",
        "Gestion de falsos positivos y calibracion de umbrales",
        "Caso practico: dataset de transacciones reales (anonimizado)",
      ],
    },
    {
      id: 2,
      titulo: "Optimizacion de inventarios con ML",
      imagen: "/inventarios.png",
      descripcion: "Descubre como predecir la demanda y mejorar la gestion de inventarios mediante modelos de machine learning.",
      tag: "Operaciones",
      agotado: true,
      precio: 1399000,
      ponente: "Ing. Camila Restrepo",
      cargoponente: "Supply Chain Analytics Lead - Grupo Exito",
      fecha: "22 de agosto, 2026",
      hora: "2:00 PM - 6:00 PM (COT)",
      modalidad: "Presencial",
      plataforma: "Bogota - Zona Rosa Business Center",
      duracion: "4 horas",
      cupos: 0,
      detalle: "Aprenderas a construir modelos de pronostico de demanda y a integrarlos con sistemas de gestion de inventarios. Abordaremos metodos clasicos de series de tiempo y enfoques modernos basados en redes neuronales.",
      temas: [
        "Series de tiempo: ARIMA, Prophet y Exponential Smoothing",
        "Redes LSTM para pronostico de demanda",
        "Segmentacion ABC-XYZ de inventarios",
        "Calculo de stock de seguridad con modelos probabilisticos",
        "Implementacion en Python con casos reales del retail colombiano",
      ],
    },
    {
      id: 3,
      titulo: "Analitica clinica en el sector salud",
      imagen: "/datos_salud.png",
      descripcion: "Explora como los datos clinicos pueden mejorar la eficiencia operativa y apoyar decisiones medicas.",
      tag: "Salud",
      agotado: false,
      precio: 1299000,
      ponente: "Dra. Valeria Ospina",
      cargoponente: "Health Data Scientist - Clinica del Country",
      fecha: "5 de septiembre, 2026",
      hora: "8:00 AM - 12:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Microsoft Teams",
      duracion: "4 horas",
      cupos: 22,
      detalle: "Exploraremos el uso de analitica avanzada en contextos clinicos, con enfasis en la privacidad de los datos, el cumplimiento regulatorio y la generacion de insights accionables para equipos medicos y administrativos.",
      temas: [
        "Regulacion y manejo etico de datos clinicos en Colombia",
        "Modelos predictivos de readmision hospitalaria",
        "Optimizacion de agendas medicas con ML",
        "Dashboards clinicos en Tableau y Power BI",
        "Caso practico: analisis de urgencias en clinica de mediana complejidad",
      ],
    },
    {
      id: 4,
      titulo: "Business Intelligence para gerentes",
      imagen: "/BI.png",
      descripcion: "Domina las herramientas de BI mas usadas en el mercado y aprende a construir dashboards que impulsen decisiones.",
      tag: "Estrategia",
      agotado: false,
      precio: 1199000,
      ponente: "Juan Pablo Gomez",
      cargoponente: "BI Consultant - McKinsey & Company Colombia",
      fecha: "12 de septiembre, 2026",
      hora: "10:00 AM - 2:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 30,
      detalle: "Un webinar disenado para lideres y tomadores de decisiones que quieren aprovechar el poder de los datos sin necesidad de un perfil tecnico profundo. Aprenderas a definir metricas clave, interpretar dashboards y comunicar hallazgos estrategicamente.",
      temas: [
        "Definicion de KPIs alineados a objetivos de negocio",
        "Power BI: construccion de dashboards desde cero",
        "Storytelling con datos para audiencias ejecutivas",
        "Conexion y transformacion de multiples fuentes de datos",
        "Errores comunes en la interpretacion de metricas",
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
      cargoponente: "Head of Data - Rappi",
      fecha: "19 de septiembre, 2026",
      hora: "3:00 PM - 7:00 PM (COT)",
      modalidad: "Remoto",
      plataforma: "Zoom",
      duracion: "4 horas",
      cupos: 25,
      detalle: "Disenado para fundadores, CPOs y equipos de producto que necesitan tomar decisiones respaldadas por datos en contextos de alta incertidumbre y recursos limitados. Cubrimos desde la infraestructura minima viable hasta los primeros modelos analiticos.",
      temas: [
        "Stack de datos minimo viable para una startup",
        "Definicion de metricas North Star y metricas de activacion",
        "Pipelines de datos con herramientas low-cost",
        "Cultura de datos en equipos pequenos",
        "Caso practico: growth analytics en una fintech colombiana",
      ],
    },
    {
      id: 6,
      titulo: "Analitica predictiva en retail",
      imagen: "/predictiva.png",
      descripcion: "Implementa modelos de churn, recomendacion y pricing dinamico orientados al comercio minorista.",
      tag: "Finanzas",
      agotado: true,
      precio: 1799000,
      ponente: "Maria Fernanda Torres",
      cargoponente: "Principal Data Scientist - Falabella Colombia",
      fecha: "26 de septiembre, 2026",
      hora: "9:00 AM - 1:00 PM (COT)",
      modalidad: "Presencial",
      plataforma: "Medellin - Ruta N Centro de Innovacion",
      duracion: "4 horas",
      cupos: 0,
      detalle: "Uno de nuestros webinars mas demandados. Cubrimos tres casos de uso clave para el retail: prediccion de abandono de clientes, sistemas de recomendacion de productos y estrategias de pricing dinamico basado en modelos de elasticidad.",
      temas: [
        "Modelos de churn prediction con datos transaccionales",
        "Sistemas de recomendacion: filtrado colaborativo y basado en contenido",
        "Pricing dinamico y modelos de elasticidad de precio",
        "Segmentacion de clientes con clustering",
        "Implementacion y monitoreo en produccion",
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
        usuario={usuario}
        carrito={carrito}
        agregarAlCarrito={agregarAlCarrito}
        quitarDelCarrito={quitarDelCarrito}
      />
    );
  }

  return (
    <div>
      <section className="bg-gray-50 py-20 px-10 text-center">
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
          Formacion aplicada · Expertos del sector · Casos reales
        </span>
        <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
          Webinars especializados
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Sesiones intensivas con expertos del sector para resolver problemas reales con datos.
          Formacion practica, directamente aplicable a tu organizacion.
        </p>
      </section>

      <section className="bg-blue-600 py-8 px-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white">
            <p className="font-bold text-lg mb-1">Inscribe mas de un webinar y ahorra</p>
            <p className="text-blue-100 text-sm">
              2 webinars 10% de descuento · 3 o mas 20% de descuento en el total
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
          {ordenados.map((w) => {
            const estaEnCarrito = carrito.some((c) => c.id === w.id);
            return (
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
                  {estaEnCarrito && !w.agotado && (
                    <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      En carrito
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
                        onClick={() => {
                          if (!usuario) {
                            openModal("loginRequerido");
                            return;
                          }
                          if (estaEnCarrito) {
                            quitarDelCarrito(w.id);
                          } else {
                            agregarAlCarrito(w);
                          }
                        }}
                        className={`w-full py-2 rounded-lg text-sm font-semibold transition ${
                          estaEnCarrito
                            ? "bg-green-100 text-green-700 hover:bg-red-50 hover:text-red-600"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                      >
                        {estaEnCarrito ? "En carrito - Quitar" : "Agregar al carrito"}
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
            );
          })}
        </div>
      </section>

      <DescuentosSection openModal={openModal} />

      <section className="py-20 bg-blue-600 text-white text-center px-10">
        <h2 className="text-3xl font-bold mb-4">Tu equipo necesita formacion personalizada?</h2>
        <p className="max-w-2xl mx-auto mb-8 text-blue-100">
          Ofrecemos versiones corporativas de nuestros webinars adaptadas a los datos y retos especificos de tu organizacion.
        </p>
        <button
          onClick={() => openModal("paqueteGrupal")}
          className="flex flex-col items-center mx-auto bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition shadow-md text-center"
        >
          <span className="text-sm font-bold">Consultar formato corporativo</span>
          <span className="text-xs text-blue-400 mt-0.5">Adaptado a tu organizacion</span>
        </button>
      </section>
    </div>
  );
}