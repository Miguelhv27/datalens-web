import { useState } from "react";

export default function Modal({ modalType, closeModal, openModal }) {
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!modalType) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Acción [${modalType}]:`, formData);
    setSubmitted(true);
    setTimeout(() => {
      closeModal();
      setSubmitted(false);
      setFormData({});
    }, 2000);
  };

  const config = {
    webinar: {
      titulo: "Inscripción al webinar",
      boton: "Confirmar inscripción",
      mensaje: "¡Inscripción exitosa! Te enviaremos los detalles por correo.",
      descripcion: "Completa tus datos para reservar tu cupo. Recibirás el enlace de acceso y el material de apoyo antes del evento.",
      campos: [
        { name: "nombre",   placeholder: "Nombre completo",     type: "text"  },
        { name: "empresa",  placeholder: "Empresa u organización", type: "text"  },
        { name: "cargo",    placeholder: "Cargo",               type: "text"  },
        { name: "email",    placeholder: "Correo electrónico",  type: "email" },
        { name: "telefono", placeholder: "Teléfono de contacto", type: "tel"  },
      ],
      extra: null,
    },
    paqueteIndividual: {
      titulo: "Inscripción individual — Paquete múltiple",
      boton: "Solicitar cotización",
      mensaje: "¡Solicitud recibida! Te contactaremos en menos de 24 horas con tu cotización.",
      descripcion: null,
      campos: [
        { name: "nombre",   placeholder: "Nombre completo",     type: "text"  },
        { name: "empresa",  placeholder: "Empresa u organización", type: "text"  },
        { name: "cargo",    placeholder: "Cargo",               type: "text"  },
        { name: "email",    placeholder: "Correo electrónico",  type: "email" },
        { name: "telefono", placeholder: "Teléfono de contacto", type: "tel"  },
        { name: "webinars", placeholder: "¿Qué webinars te interesan?", type: "text" },
      ],
      extra: "individual",
    },
    paqueteGrupal: {
      titulo: "Cotización — Paquete grupal",
      boton: "Solicitar cotización",
      mensaje: "¡Solicitud recibida! Te contactaremos en menos de 24 horas con tu propuesta.",
      descripcion: null,
      campos: [
        { name: "nombre",    placeholder: "Nombre completo",        type: "text"  },
        { name: "empresa",   placeholder: "Empresa u organización", type: "text"  },
        { name: "cargo",     placeholder: "Cargo",                  type: "text"  },
        { name: "email",     placeholder: "Correo electrónico",     type: "email" },
        { name: "telefono",  placeholder: "Teléfono de contacto",   type: "tel"   },
        { name: "personas",  placeholder: "Número de personas",     type: "number"},
        { name: "webinars",  placeholder: "¿Qué webinars les interesan?", type: "text" },
      ],
      extra: "grupal",
    },
    consultoria: {
      titulo: "Agendar consultoría",
      boton: "Agendar sesión",
      mensaje: "¡Solicitud enviada! Nos pondremos en contacto pronto.",
      descripcion: "Agenda una sesión gratuita de 30 minutos con nuestro equipo para explorar cómo podemos ayudar a tu organización.",
      campos: [
        { name: "nombre",  placeholder: "Nombre completo",      type: "text"  },
        { name: "empresa", placeholder: "Empresa",              type: "text"  },
        { name: "cargo",   placeholder: "Cargo",                type: "text"  },
        { name: "email",   placeholder: "Correo electrónico",   type: "email" },
      ],
      extra: null,
    },
    login: {
      titulo: "Iniciar sesión",
      boton: "Entrar",
      mensaje: "¡Bienvenido de nuevo!",
      descripcion: null,
      campos: [
        { name: "email",    placeholder: "Correo electrónico", type: "email"    },
        { name: "password", placeholder: "Contraseña",         type: "password" },
      ],
      extra: null,
    },
    registro: {
      titulo: "Crear cuenta",
      boton: "Crear cuenta",
      mensaje: "¡Cuenta creada! Bienvenido a Datalens.",
      descripcion: null,
      campos: [
        { name: "nombre",    placeholder: "Nombre completo",      type: "text"     },
        { name: "email",     placeholder: "Correo electrónico",   type: "email"    },
        { name: "password",  placeholder: "Contraseña",           type: "password" },
        { name: "confirmar", placeholder: "Confirmar contraseña", type: "password" },
      ],
      extra: null,
    },
  };

  const { titulo, boton, campos, mensaje, descripcion, extra } = config[modalType];

  const paqueteIndividualInfo = [
    { cantidad: "1 webinar", descuento: "0%", beneficios: "Acceso en vivo + grabación 30 días + material PDF" },
    { cantidad: "2 webinars", descuento: "10%", beneficios: "Grabación 60 días + sesión de preguntas por correo" },
    { cantidad: "3 o más",    descuento: "20%", beneficios: "Grabación 90 días + 30 min consultoría + certificado" },
  ];

  const paqueteGrupalInfo = [
    { rango: "5 – 10 personas",  descuento: "15%", extra: "Grabación grupal 60 días" },
    { rango: "11 – 20 personas", descuento: "25%", extra: "Grabación grupal 90 días + sesión Q&A exclusiva" },
    { rango: "21 o más",         descuento: "35%", extra: "Versión corporativa personalizada + certificados" },
  ];

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
      >
        {/* HEADER */}
        <div className="flex justify-between items-start p-6 border-b border-gray-100">
          <div>
            <h2 className="font-bold text-lg text-gray-800">{titulo}</h2>
            {descripcion && (
              <p className="text-sm text-gray-500 mt-1 max-w-sm">{descripcion}</p>
            )}
          </div>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold ml-4 flex-shrink-0"
          >
            ✕
          </button>
        </div>

        {!submitted ? (
          <div className="p-6">

            {/* INFO PAQUETE INDIVIDUAL */}
            {extra === "individual" && (
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
                  Descuentos por volumen
                </p>
                <div className="flex flex-col gap-2 mb-4">
                  {paqueteIndividualInfo.map((p, i) => (
                    <div
                      key={i}
                      className={`rounded-xl px-4 py-3 border flex items-center justify-between gap-4 ${
                        i === 1
                          ? "bg-blue-50 border-blue-200"
                          : "bg-gray-50 border-gray-100"
                      }`}
                    >
                      <div>
                        <p className={`text-sm font-bold ${i === 1 ? "text-blue-700" : "text-gray-800"}`}>
                          {p.cantidad}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{p.beneficios}</p>
                      </div>
                      <span className={`text-lg font-bold flex-shrink-0 ${i === 1 ? "text-blue-600" : "text-gray-700"}`}>
                        {p.descuento}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mb-2">
                  Cuéntanos qué webinars te interesan y te enviaremos una cotización personalizada.
                </p>
                <div className="border-t border-gray-100 pt-4" />
              </div>
            )}

            {/* INFO PAQUETE GRUPAL */}
            {extra === "grupal" && (
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
                  Descuentos corporativos
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  Mínimo 5 personas por grupo. Los descuentos aplican sobre el precio total del paquete.
                </p>
                <div className="flex flex-col gap-2 mb-4">
                  {paqueteGrupalInfo.map((p, i) => (
                    <div
                      key={i}
                      className={`rounded-xl px-4 py-3 border flex items-center justify-between gap-4 ${
                        i === 1
                          ? "bg-blue-50 border-blue-200"
                          : "bg-gray-50 border-gray-100"
                      }`}
                    >
                      <div>
                        <p className={`text-sm font-bold ${i === 1 ? "text-blue-700" : "text-gray-800"}`}>
                          {p.rango}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{p.extra}</p>
                      </div>
                      <span className={`text-lg font-bold flex-shrink-0 ${i === 1 ? "text-blue-600" : "text-gray-700"}`}>
                        {p.descuento}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4" />
              </div>
            )}

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {campos.map((campo) => (
                <input
                  key={campo.name}
                  name={campo.name}
                  type={campo.type}
                  placeholder={campo.placeholder}
                  value={formData[campo.name] || ""}
                  onChange={handleChange}
                  min={campo.name === "personas" ? 5 : undefined}
                  className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition"
                  required
                />
              ))}

              {campo => campo?.name === "personas" && (
                <p className="text-xs text-gray-400 -mt-1">Mínimo 5 personas para paquete grupal</p>
              )}

              <button
                type="submit"
                className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-1"
              >
                {boton}
              </button>

              {modalType === "login" && (
                <p className="text-center text-sm text-gray-500">
                  ¿No tienes cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => { closeModal(); setTimeout(() => openModal?.("registro"), 100); }}
                    className="text-blue-600 hover:underline font-semibold"
                  >
                    Crear cuenta
                  </button>
                </p>
              )}

              {modalType === "registro" && (
                <p className="text-center text-sm text-gray-500">
                  ¿Ya tienes cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => { closeModal(); setTimeout(() => openModal?.("login"), 100); }}
                    className="text-blue-600 hover:underline font-semibold"
                  >
                    Iniciar sesión
                  </button>
                </p>
              )}
            </form>
          </div>
        ) : (
          <div className="text-center py-12 px-6">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-green-600 font-bold text-lg mb-1">¡Listo!</p>
            <p className="text-gray-500 text-sm">{mensaje}</p>
          </div>
        )}
      </div>
    </div>
  );
}