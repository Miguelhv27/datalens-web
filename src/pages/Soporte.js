import { useState } from "react";

const faqs = [
  {
    pregunta: "Como accedo a la grabacion de un webinar que compre?",
    respuesta:
      "Una vez confirmado tu pago, recibes un correo con el enlace de acceso a la grabacion. Esta disponible durante el periodo indicado segun tu plan (30, 60 o 90 dias). Si no lo recibes en las primeras 2 horas, revisa tu carpeta de spam o escríbenos.",
  },
  {
    pregunta: "Puedo transferir mi inscripcion a otra persona?",
    respuesta:
      "Si, puedes transferir tu cupo hasta 48 horas antes de la sesion en vivo. Escribenos a soporte con el nombre y correo de la persona que tomara tu lugar y gestionamos el cambio sin costo adicional.",
  },
  {
    pregunta: "Que pasa si no puedo asistir a la sesion en vivo?",
    respuesta:
      "Todos nuestros webinars quedan grabados. Si compraste una inscripcion, tienes acceso a la grabacion independientemente de si asististe o no a la sesion en vivo, dentro del periodo de tu plan.",
  },
  {
    pregunta: "Como funciona el descuento por volumen?",
    respuesta:
      "El descuento se aplica automaticamente al cotizar un paquete de 2 o mas webinars. Para 2 webinars el descuento es del 10% sobre el total, y para 3 o mas es del 20%. Puedes cotizar directamente desde la pagina de webinars.",
  },
  {
    pregunta: "Los webinars presenciales tienen algun costo de desplazamiento incluido?",
    respuesta:
      "No, los webinars presenciales incluyen unicamente el acceso a la sesion y los materiales de apoyo. Los costos de desplazamiento y alojamiento corren por cuenta del participante.",
  },
  {
    pregunta: "Puedo solicitar una factura por mi compra?",
    respuesta:
      "Si. Una vez realizado el pago, escríbenos con tus datos de facturacion (razon social, NIT o cedula, direccion) y te enviamos la factura electronica en un plazo de 1 dia habil.",
  },
  {
    pregunta: "Que metodos de pago aceptan?",
    respuesta:
      "Aceptamos tarjetas de credito y debito, transferencia bancaria y pagos a traves de PSE. Para paquetes grupales o corporativos tambien podemos gestionar pago por consignacion previa cotizacion.",
  },
  {
    pregunta: "Como puedo acceder a una consultoria individual?",
    respuesta:
      "Puedes agendar una consultoria directamente desde el boton en la pagina de inicio o escribirnos al correo de contacto. Para quienes compraron 3 o mas webinars, la consultoria de 30 minutos esta incluida sin costo adicional.",
  },
];

export default function Soporte() {
  const [faqAbierta, setFaqAbierta] = useState(null);
  const [formEnviado, setFormEnviado] = useState(false);
  const [form, setForm] = useState({ nombre: "", correo: "", asunto: "", mensaje: "" });

  const toggleFaq = (i) => setFaqAbierta(faqAbierta === i ? null : i);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.nombre || !form.correo || !form.asunto || !form.mensaje) return;
    setFormEnviado(true);
  };

  return (
    <div>

      {/* HERO */}
      <section className="bg-gray-50 py-20 px-10 text-center">
        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
          Ayuda · Contacto · Preguntas frecuentes
        </span>
        <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
          Centro de soporte
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Estamos aqui para ayudarte. Encuentra respuestas a las preguntas mas comunes
          o escríbenos directamente y te respondemos en menos de 24 horas habiles.
        </p>
      </section>

      {/* CANALES DE CONTACTO */}
      <section className="py-16 px-10 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
            Canales de atencion
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Elige el canal que mejor se adapte a tu necesidad. Para casos urgentes
            relacionados con acceso a sesiones o pagos, recomendamos el correo directo.
          </p>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Correo electronico</h3>
              <p className="text-gray-500 text-sm mb-4">
                Para consultas generales, solicitudes de factura y gestion de inscripciones.
              </p>
              <p className="text-blue-600 font-semibold text-sm">soporte@datalens.co</p>
              <p className="text-gray-400 text-xs mt-1">Respuesta en menos de 24h habiles</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">WhatsApp empresarial</h3>
              <p className="text-gray-500 text-sm mb-4">
                Para consultas rapidas sobre disponibilidad de cupos y detalles de webinars.
              </p>
              <p className="text-blue-600 font-semibold text-sm">+57 300 000 0000</p>
              <p className="text-gray-400 text-xs mt-1">Lunes a viernes, 8am - 6pm COT</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Consultoria agendada</h3>
              <p className="text-gray-500 text-sm mb-4">
                Para discutir necesidades analiticas especificas de tu organizacion con nuestro equipo.
              </p>
              <p className="text-blue-600 font-semibold text-sm">Sesion de 30 minutos</p>
              <p className="text-gray-400 text-xs mt-1">Sin costo, previa agenda</p>
            </div>

          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO */}
      <section className="py-16 px-10 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
            Escríbenos
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Completa el formulario y un miembro de nuestro equipo te contactara
            en un plazo maximo de un dia habil.
          </p>

          {formEnviado ? (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl px-8 py-12 text-center">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Mensaje recibido</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Gracias por escribirnos, {form.nombre.split(" ")[0]}. Te responderemos
                al correo {form.correo} en menos de 24 horas habiles.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col gap-5">

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                    Nombre completo
                  </label>
                  <input
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                    Correo electronico
                  </label>
                  <input
                    name="correo"
                    value={form.correo}
                    onChange={handleChange}
                    placeholder="tu@correo.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                  Asunto
                </label>
                <select
                  name="asunto"
                  value={form.asunto}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 transition bg-white"
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="Acceso a grabacion">Acceso a grabacion</option>
                  <option value="Problema con pago">Problema con pago</option>
                  <option value="Solicitud de factura">Solicitud de factura</option>
                  <option value="Transferencia de inscripcion">Transferencia de inscripcion</option>
                  <option value="Paquete grupal o corporativo">Paquete grupal o corporativo</option>
                  <option value="Informacion sobre webinars">Informacion sobre webinars</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2 block">
                  Mensaje
                </label>
                <textarea
                  name="mensaje"
                  value={form.mensaje}
                  onChange={handleChange}
                  placeholder="Describenos tu consulta con el mayor detalle posible..."
                  rows={5}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-blue-400 transition resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition self-start"
              >
                Enviar mensaje
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="py-16 px-10 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Estas son las consultas que recibimos con mayor frecuencia. Si no encuentras
            lo que buscas, escríbenos directamente.
          </p>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left bg-white hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-800 text-sm pr-4">{faq.pregunta}</span>
                  <span className={`text-blue-600 transition-transform duration-200 flex-shrink-0 ${faqAbierta === i ? "rotate-45" : ""}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                {faqAbierta === i && (
                  <div className="px-6 pb-5 bg-white">
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.respuesta}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-blue-600 text-white text-center px-10">
        <h2 className="text-3xl font-bold mb-4">
          No encontraste lo que buscabas?
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-blue-100">
          Nuestro equipo esta disponible para ayudarte. Escribenos y te damos
          una respuesta personalizada en menos de 24 horas habiles.
        </p>
        <button
          onClick={() => { window.location.href = "mailto:soporte@datalens.co"; }}
          className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition"
        >
          Escribir al equipo de soporte
        </button>
      </section>
    </div>
  );
}