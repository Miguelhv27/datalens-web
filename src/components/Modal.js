import { useState } from "react";
import { useNavigate } from "react-router-dom";

function calcularDescuento(cantidad) {
  if (cantidad >= 3) return 0.20;
  if (cantidad === 2) return 0.10;
  return 0;
}

function formatPrecio(precio) {
  return precio.toLocaleString("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 });
}

function generarNumeroPedido() {
  return "DL-" + Date.now().toString().slice(-8).toUpperCase();
}

const WEBINARS_CATALOGO = [
  { id: 1, titulo: "Deteccion de fraude en banca", precio: 1199000, tag: "Finanzas", fecha: "15 de agosto, 2026", agotado: false },
  { id: 2, titulo: "Optimizacion de inventarios con ML", precio: 1399000, tag: "Operaciones", fecha: "22 de agosto, 2026", agotado: true },
  { id: 3, titulo: "Analitica clinica en el sector salud", precio: 1299000, tag: "Salud", fecha: "5 de septiembre, 2026", agotado: false },
  { id: 4, titulo: "Business Intelligence para gerentes", precio: 1199000, tag: "Estrategia", fecha: "12 de septiembre, 2026", agotado: false },
  { id: 5, titulo: "Estrategia de datos para startups", precio: 1199000, tag: "Estrategia", fecha: "19 de septiembre, 2026", agotado: false },
  { id: 6, titulo: "Analitica predictiva en retail", precio: 1799000, tag: "Finanzas", fecha: "26 de septiembre, 2026", agotado: true },
];

export default function Modal({
  modalType,
  closeModal,
  openModal,
  usuario,
  login,
  logout,
  carrito,
  agregarAlCarrito,
  quitarDelCarrito,
  vaciarCarrito,
  pendingGrupalState,
  setPendingGrupalState,
  pedidoGrupal,
  setPedidoGrupal,
}) {
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [paso, setPaso] = useState("carrito");
  const [pasoGrupal, setPasoGrupal] = useState("resumen");
  const [metodoPago, setMetodoPago] = useState(null);
  const [calificacion, setCalificacion] = useState(0);
  const [comentario, setComentario] = useState("");
  const [calificacionEnviada, setCalificacionEnviada] = useState(false);
  const [numeroPedido] = useState(generarNumeroPedido);

  const [webinarsSeleccionados, setWebinarsSeleccionados] = useState(
    modalType === "paqueteGrupal" && pendingGrupalState ? pendingGrupalState.webinarsSeleccionados : []
  );
  const [personasGrupo, setPersonasGrupo] = useState(
    modalType === "paqueteGrupal" && pendingGrupalState ? pendingGrupalState.personasGrupo : 5
  );

  const navigate = useNavigate();

  if (!modalType) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    closeModal();
    setSubmitted(false);
    setFormData({});
    setPaso("carrito");
    setPasoGrupal("resumen");
    setMetodoPago(null);
    setCalificacion(0);
    setComentario("");
    setCalificacionEnviada(false);
    setWebinarsSeleccionados([]);
    setPersonasGrupo(5);
  };

  const toggleWebinarSeleccion = (webinar) => {
    setWebinarsSeleccionados((prev) => {
      const existe = prev.find((w) => w.id === webinar.id);
      if (existe) return prev.filter((w) => w.id !== webinar.id);
      return [...prev, webinar];
    });
  };

  // Calculos carrito individual
  const totalSinDescuento = carrito.reduce((acc, w) => acc + w.precio, 0);
  const porcentajeDescuento = calcularDescuento(carrito.length);
  const montoDescuento = totalSinDescuento * porcentajeDescuento;
  const totalConDescuento = totalSinDescuento - montoDescuento;

  // Calculos paquete individual
  const totalPaqueteIndividual = webinarsSeleccionados.reduce((acc, w) => acc + w.precio, 0);
  const descuentoPaqueteInd = calcularDescuento(webinarsSeleccionados.length);
  const montoPaqueteIndDescuento = totalPaqueteIndividual * descuentoPaqueteInd;
  const totalPaqueteIndFinal = totalPaqueteIndividual - montoPaqueteIndDescuento;

  // Calculos paquete grupal
  const descuentoGrupal = (personas) => {
    if (personas >= 21) return 0.35;
    if (personas >= 11) return 0.25;
    if (personas >= 5) return 0.15;
    return 0;
  };
  const pctGrupal = descuentoGrupal(personasGrupo);
  const subtotalPorPersona = webinarsSeleccionados.reduce((acc, w) => acc + w.precio, 0);
  const descuentoMontoUnitario = subtotalPorPersona * pctGrupal;
  const precioUnitarioConDescuento = subtotalPorPersona - descuentoMontoUnitario;
  const totalPaqueteGrupalFinal = precioUnitarioConDescuento * personasGrupo;

  // LOGIN
  if (modalType === "login") {
    const handleSubmit = (e) => {
      e.preventDefault();
      login({ nombre: formData.nombre || formData.email.split("@")[0], email: formData.email });
      setSubmitted(true);
      setTimeout(() => {
        handleClose();
        if (pendingGrupalState && setPendingGrupalState) {
          setTimeout(() => openModal("paqueteGrupal"), 100);
        }
      }, 1500);
    };
    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md mx-4">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <h2 className="font-bold text-lg text-gray-800">Iniciar sesion</h2>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">x</button>
          </div>
          {!submitted ? (
            <div className="p-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input name="email" type="email" placeholder="Correo electronico" value={formData.email || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <input name="password" type="password" placeholder="Contrasena" value={formData.password || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <button type="submit" className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-1">Entrar</button>
                <p className="text-center text-sm text-gray-500">
                  No tienes cuenta?{" "}
                  <button type="button" onClick={() => { handleClose(); setTimeout(() => openModal("registro"), 100); }} className="text-blue-600 hover:underline font-semibold">Crear cuenta</button>
                </p>
              </form>
            </div>
          ) : (
            <div className="text-center py-12 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-bold text-lg">Bienvenido!</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // REGISTRO
  if (modalType === "registro") {
    const handleSubmit = (e) => {
      e.preventDefault();
      login({ nombre: formData.nombre, email: formData.email });
      setSubmitted(true);
      setTimeout(() => {
        handleClose();
        if (pendingGrupalState && setPendingGrupalState) {
          setTimeout(() => openModal("paqueteGrupal"), 100);
        }
      }, 1500);
    };
    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md mx-4">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <h2 className="font-bold text-lg text-gray-800">Crear cuenta</h2>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">x</button>
          </div>
          {!submitted ? (
            <div className="p-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input name="nombre" type="text" placeholder="Nombre completo" value={formData.nombre || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <input name="email" type="email" placeholder="Correo electronico" value={formData.email || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <input name="password" type="password" placeholder="Contrasena" value={formData.password || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <input name="confirmar" type="password" placeholder="Confirmar contrasena" value={formData.confirmar || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                <button type="submit" className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-1">Crear cuenta</button>
                <p className="text-center text-sm text-gray-500">
                  Ya tienes cuenta?{" "}
                  <button type="button" onClick={() => { handleClose(); setTimeout(() => openModal("login"), 100); }} className="text-blue-600 hover:underline font-semibold">Iniciar sesion</button>
                </p>
              </form>
            </div>
          ) : (
            <div className="text-center py-12 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-bold text-lg">Cuenta creada!</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // LOGIN REQUERIDO
  if (modalType === "loginRequerido") {
    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-sm mx-4 p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="font-bold text-lg text-gray-800 mb-2">Debes iniciar sesion</h2>
          <p className="text-gray-500 text-sm mb-6">Para agregar webinars al carrito o realizar una compra, primero debes iniciar sesion o crear una cuenta.</p>
          <div className="flex flex-col gap-3">
            <button onClick={() => { handleClose(); setTimeout(() => openModal("login"), 100); }} className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">Iniciar sesion</button>
            <button onClick={() => { handleClose(); setTimeout(() => openModal("registro"), 100); }} className="border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition">Crear cuenta</button>
            <button onClick={handleClose} className="text-gray-400 text-sm hover:text-gray-600">Cancelar</button>
          </div>
        </div>
      </div>
    );
  }

  // CONSULTORIA
  if (modalType === "consultoria") {
    const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => { handleClose(); }, 2000);
    };
    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md mx-4">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-lg text-gray-800">Agendar consultoria</h2>
              <p className="text-sm text-gray-500 mt-1">Sesion gratuita de 30 minutos con nuestro equipo.</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold ml-4">x</button>
          </div>
          {!submitted ? (
            <div className="p-6">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {[
                  { name: "nombre", placeholder: "Nombre completo", type: "text" },
                  { name: "empresa", placeholder: "Empresa", type: "text" },
                  { name: "cargo", placeholder: "Cargo", type: "text" },
                  { name: "email", placeholder: "Correo electronico", type: "email" },
                ].map((campo) => (
                  <input key={campo.name} name={campo.name} type={campo.type} placeholder={campo.placeholder} value={formData[campo.name] || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                ))}
                <button type="submit" className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-1">Agendar sesion</button>
              </form>
            </div>
          ) : (
            <div className="text-center py-12 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-bold text-lg mb-1">Solicitud enviada!</p>
              <p className="text-gray-500 text-sm">Nos pondremos en contacto pronto.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // PAQUETE INDIVIDUAL
  if (modalType === "paqueteIndividual") {
    const handleAgregarAlCarrito = () => {
      if (!usuario) {
        handleClose();
        setTimeout(() => openModal("loginRequerido"), 100);
        return;
      }
      webinarsSeleccionados.forEach((w) => agregarAlCarrito(w));
      handleClose();
      setTimeout(() => openModal("carrito"), 100);
    };

    const handleSolicitarCotizacion = (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => { handleClose(); }, 2500);
    };

    const beneficiosPorCantidad = (n) => {
      if (n >= 3) return "Grabacion 90 dias + 30 min consultoria + certificado";
      if (n === 2) return "Grabacion 60 dias + sesion de preguntas por correo";
      return "Acceso en vivo + grabacion 30 dias + material PDF";
    };

    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-lg text-gray-800">Arma tu paquete individual</h2>
              <p className="text-sm text-gray-500 mt-0.5">Selecciona los webinars que quieres y ve tu descuento en tiempo real</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold ml-4 flex-shrink-0">x</button>
          </div>
          {!submitted ? (
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Selecciona los webinars</p>
              <div className="flex flex-col gap-2 mb-6">
                {WEBINARS_CATALOGO.map((w) => {
                  const seleccionado = webinarsSeleccionados.some((s) => s.id === w.id);
                  return (
                    <button key={w.id} onClick={() => !w.agotado && toggleWebinarSeleccion(w)} disabled={w.agotado}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition w-full ${w.agotado ? "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed" : seleccionado ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200 bg-white"}`}>
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition ${seleccionado ? "border-blue-600 bg-blue-600" : "border-gray-300"}`}>
                        {seleccionado && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold leading-snug ${seleccionado ? "text-blue-800" : "text-gray-800"}`}>{w.titulo}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{w.fecha} · <span className="text-blue-500">{w.tag}</span></p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className={`text-sm font-bold ${seleccionado ? "text-blue-700" : "text-gray-700"}`}>{formatPrecio(w.precio)}</p>
                        {w.agotado && <p className="text-xs text-red-400 mt-0.5">Agotado</p>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {webinarsSeleccionados.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Resumen de tu paquete</p>
                  {webinarsSeleccionados.map((w) => (
                    <div key={w.id} className="flex justify-between items-center py-1.5 text-sm">
                      <span className="text-gray-700 flex-1 pr-2">{w.titulo}</span>
                      <span className="text-gray-600 flex-shrink-0">{formatPrecio(w.precio)}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-3 pt-3 flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Subtotal</span>
                      <span>{formatPrecio(totalPaqueteIndividual)}</span>
                    </div>
                    {descuentoPaqueteInd > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Descuento ({(descuentoPaqueteInd * 100).toFixed(0)}%)</span>
                        <span>- {formatPrecio(montoPaqueteIndDescuento)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-bold text-gray-800 pt-1 border-t border-gray-200 mt-1">
                      <span>Total estimado</span>
                      <span className="text-blue-700">{formatPrecio(totalPaqueteIndFinal)}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      <span className="font-semibold text-gray-700">Beneficios incluidos: </span>
                      {beneficiosPorCantidad(webinarsSeleccionados.length)}
                    </p>
                  </div>
                  {webinarsSeleccionados.length === 1 && (
                    <div className="mt-2 bg-blue-50 rounded-xl p-3">
                      <p className="text-xs text-blue-700">Agrega 1 webinar mas para obtener un 10% de descuento sobre el total.</p>
                    </div>
                  )}
                  {webinarsSeleccionados.length === 2 && (
                    <div className="mt-2 bg-blue-50 rounded-xl p-3">
                      <p className="text-xs text-blue-700">Agrega 1 webinar mas para obtener un 20% de descuento sobre el total.</p>
                    </div>
                  )}
                  {webinarsSeleccionados.length >= 3 && (
                    <div className="mt-2 bg-green-50 rounded-xl p-3">
                      <p className="text-xs text-green-700 font-semibold">Estas aprovechando el maximo descuento disponible.</p>
                    </div>
                  )}
                </div>
              )}

              {webinarsSeleccionados.length === 0 && (
                <div className="bg-blue-50 rounded-xl p-4 mb-6 text-center">
                  <p className="text-xs text-blue-600">Selecciona al menos un webinar para ver el resumen y opciones de pago.</p>
                </div>
              )}

              <div className="flex flex-col gap-3 mb-6">
                <button onClick={handleAgregarAlCarrito} disabled={webinarsSeleccionados.length === 0}
                  className={`w-full py-3 rounded-xl font-semibold transition text-sm ${webinarsSeleccionados.length > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  {webinarsSeleccionados.length > 0 ? "Agregar al carrito y proceder al pago" : "Selecciona al menos un webinar"}
                </button>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-100" />
                  <p className="text-xs text-gray-400">o solicita cotizacion por correo</p>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>
              </div>

              <form onSubmit={handleSolicitarCotizacion} className="flex flex-col gap-3">
                <p className="text-xs text-gray-500">Dejanos tus datos y te enviamos una propuesta personalizada en menos de 24h.</p>
                {[
                  { name: "nombre", placeholder: "Nombre completo", type: "text" },
                  { name: "empresa", placeholder: "Empresa u organizacion", type: "text" },
                  { name: "cargo", placeholder: "Cargo", type: "text" },
                  { name: "email", placeholder: "Correo electronico", type: "email" },
                  { name: "telefono", placeholder: "Telefono de contacto", type: "tel" },
                ].map((campo) => (
                  <input key={campo.name} name={campo.name} type={campo.type} placeholder={campo.placeholder} value={formData[campo.name] || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                ))}
                <button type="submit" className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm">
                  Solicitar cotizacion por correo
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-16 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-bold text-lg mb-1">Solicitud recibida!</p>
              <p className="text-gray-500 text-sm">Te contactaremos en menos de 24 horas con tu cotizacion personalizada.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // PAQUETE GRUPAL
  if (modalType === "paqueteGrupal") {

    const handleProcederAlPago = () => {
      if (!usuario) {
        if (setPendingGrupalState) {
          setPendingGrupalState({ webinarsSeleccionados, personasGrupo });
        }
        handleClose();
        setTimeout(() => openModal("loginRequerido"), 100);
        return;
      }
      // Guardamos el pedido grupal en App para el flujo de pago
      setPedidoGrupal({
        webinars: webinarsSeleccionados,
        personas: personasGrupo,
        pctDescuento: pctGrupal,
        subtotalPorPersona,
        descuentoMontoUnitario,
        precioUnitarioConDescuento,
        total: totalPaqueteGrupalFinal,
      });
      if (setPendingGrupalState) setPendingGrupalState(null);
      handleClose();
      setTimeout(() => openModal("pagoGrupal"), 100);
    };

    const handleSolicitarCotizacion = (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => { handleClose(); }, 2500);
    };

    const etiquetaDescuento = (personas) => {
      if (personas >= 21) return { pct: "35%", rango: "21 o mas personas", extra: "Version corporativa personalizada + certificados" };
      if (personas >= 11) return { pct: "25%", rango: "11 - 20 personas", extra: "Grabacion grupal 90 dias + sesion Q&A exclusiva" };
      if (personas >= 5) return { pct: "15%", rango: "5 - 10 personas", extra: "Grabacion grupal 60 dias" };
      return { pct: "0%", rango: "Minimo 5 personas", extra: "" };
    };

    const infoDescuento = etiquetaDescuento(personasGrupo);

    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-lg text-gray-800">Arma tu paquete grupal</h2>
              <p className="text-sm text-gray-500 mt-0.5">Selecciona webinars, define el numero de personas y ve tu descuento</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold ml-4 flex-shrink-0">x</button>
          </div>

          {!submitted ? (
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Numero de personas</p>
              <div className="bg-gray-50 rounded-xl p-4 mb-2 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <button onClick={() => setPersonasGrupo((p) => Math.max(5, p - 1))} className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 font-bold hover:bg-gray-100 transition">-</button>
                    <span className="text-2xl font-bold text-gray-800 w-10 text-center">{personasGrupo}</span>
                    <button onClick={() => setPersonasGrupo((p) => p + 1)} className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 font-bold hover:bg-gray-100 transition">+</button>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-700">{infoDescuento.pct}</p>
                    <p className="text-xs text-gray-400">de descuento</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {[{ label: "5-10", val: 5 }, { label: "11-20", val: 11 }, { label: "21+", val: 21 }].map((b) => (
                    <button key={b.val} onClick={() => setPersonasGrupo(b.val)}
                      className={`flex-1 py-2 rounded-lg text-xs font-semibold transition border ${personasGrupo >= b.val && (b.val === 21 || personasGrupo < (b.val === 5 ? 11 : b.val === 11 ? 21 : 999)) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-500 border-gray-200 hover:border-blue-200"}`}>
                      {b.label} personas
                    </button>
                  ))}
                </div>
                {infoDescuento.extra && <p className="text-xs text-blue-600 mt-2 font-medium">{infoDescuento.extra}</p>}
              </div>

              <div className="flex flex-col gap-1 mb-6">
                {[
                  { rango: "5 - 10 personas", pct: "15%", activo: personasGrupo >= 5 && personasGrupo <= 10 },
                  { rango: "11 - 20 personas", pct: "25%", activo: personasGrupo >= 11 && personasGrupo <= 20 },
                  { rango: "21 o mas personas", pct: "35%", activo: personasGrupo >= 21 },
                ].map((nivel, i) => (
                  <div key={i} className={`flex justify-between items-center px-3 py-2 rounded-lg text-xs transition ${nivel.activo ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-400"}`}>
                    <span>{nivel.rango}</span>
                    <span className="font-bold">{nivel.pct}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Selecciona los webinars</p>
              <div className="flex flex-col gap-2 mb-6">
                {WEBINARS_CATALOGO.map((w) => {
                  const seleccionado = webinarsSeleccionados.some((s) => s.id === w.id);
                  return (
                    <button key={w.id} onClick={() => !w.agotado && toggleWebinarSeleccion(w)} disabled={w.agotado}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition w-full ${w.agotado ? "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed" : seleccionado ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200 bg-white"}`}>
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition ${seleccionado ? "border-blue-600 bg-blue-600" : "border-gray-300"}`}>
                        {seleccionado && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold leading-snug ${seleccionado ? "text-blue-800" : "text-gray-800"}`}>{w.titulo}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{w.fecha} · <span className="text-blue-500">{w.tag}</span></p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className={`text-sm font-bold ${seleccionado ? "text-blue-700" : "text-gray-700"}`}>{formatPrecio(w.precio)}</p>
                        <p className="text-xs text-gray-400">por persona</p>
                        {w.agotado && <p className="text-xs text-red-400">Agotado</p>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {webinarsSeleccionados.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Resumen del paquete grupal</p>
                  {webinarsSeleccionados.map((w) => (
                    <div key={w.id} className="flex justify-between items-center py-1.5 text-sm">
                      <span className="text-gray-700 flex-1 pr-2">{w.titulo}</span>
                      <span className="text-gray-500 flex-shrink-0 text-xs">x{personasGrupo} = {formatPrecio(w.precio * personasGrupo)}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-3 pt-3 flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Subtotal ({personasGrupo} personas)</span>
                      <span>{formatPrecio(subtotalPorPersona * personasGrupo)}</span>
                    </div>
                    {pctGrupal > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Descuento grupal ({(pctGrupal * 100).toFixed(0)}%)</span>
                        <span>- {formatPrecio(descuentoMontoUnitario * personasGrupo)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-bold text-gray-800 pt-1 border-t border-gray-200 mt-1">
                      <span>Total estimado</span>
                      <span className="text-blue-700">{formatPrecio(totalPaqueteGrupalFinal)}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{formatPrecio(precioUnitarioConDescuento)} por persona con descuento aplicado</p>
                  </div>
                </div>
              )}

              {webinarsSeleccionados.length === 0 && (
                <div className="bg-blue-50 rounded-xl p-4 mb-6 text-center">
                  <p className="text-xs text-blue-600">Selecciona al menos un webinar para ver el resumen del paquete grupal.</p>
                </div>
              )}

              <div className="flex flex-col gap-3 mb-6">
                <button onClick={handleProcederAlPago} disabled={webinarsSeleccionados.length === 0}
                  className={`w-full py-3 rounded-xl font-semibold transition text-sm ${webinarsSeleccionados.length > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  {webinarsSeleccionados.length > 0 ? "Proceder al pago" : "Selecciona al menos un webinar"}
                </button>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-100" />
                  <p className="text-xs text-gray-400">o solicita cotizacion formal</p>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 mb-4 border border-blue-100">
                <p className="text-xs font-semibold text-blue-700 mb-1">Formato corporativo personalizado</p>
                <p className="text-xs text-blue-600 leading-relaxed">Para grupos de 10 o mas personas podemos adaptar el contenido, los casos practicos y el material a los datos y retos especificos de tu organizacion. El ponente trabajara con informacion de tu sector.</p>
              </div>

              <form onSubmit={handleSolicitarCotizacion} className="flex flex-col gap-3">
                <p className="text-xs text-gray-500">Dejanos tus datos y te enviamos una propuesta corporativa detallada en menos de 24h.</p>
                {[
                  { name: "nombre", placeholder: "Nombre completo", type: "text" },
                  { name: "empresa", placeholder: "Empresa u organizacion", type: "text" },
                  { name: "cargo", placeholder: "Cargo", type: "text" },
                  { name: "email", placeholder: "Correo electronico", type: "email" },
                  { name: "telefono", placeholder: "Telefono de contacto", type: "tel" },
                ].map((campo) => (
                  <input key={campo.name} name={campo.name} type={campo.type} placeholder={campo.placeholder} value={formData[campo.name] || ""} onChange={handleChange} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" required />
                ))}
                <button type="submit" className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm">
                  Solicitar cotizacion corporativa
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-16 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-bold text-lg mb-1">Solicitud recibida!</p>
              <p className="text-gray-500 text-sm">Te contactaremos en menos de 24 horas con tu propuesta corporativa.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // PAGO GRUPAL — flujo independiente que usa pedidoGrupal de App
  if (modalType === "pagoGrupal") {
    const pg = pedidoGrupal;

    if (!pg) return null;

    if (pasoGrupal === "recibo") {
      const fechaCompra = new Date().toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
      const horaCompra = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });

      const handleIrInicio = () => {
        setPedidoGrupal(null);
        handleClose();
        navigate("/");
      };

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="bg-green-50 border-b border-green-100 p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-bold text-xl text-gray-800 mb-1">Compra grupal confirmada</h2>
              <p className="text-gray-500 text-sm">Recibiras los detalles de acceso en tu correo</p>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Recibo de compra grupal</p>
                  <p className="text-xs font-bold text-blue-600">{numeroPedido}</p>
                </div>
                <div className="flex flex-col gap-1 mb-4 text-xs text-gray-500">
                  <p>Fecha: {fechaCompra} a las {horaCompra}</p>
                  <p>Comprador: {usuario?.nombre} ({usuario?.email})</p>
                  <p>Participantes: {pg.personas} personas</p>
                  <p>Metodo de pago: {metodoPago === "tarjeta" ? "Tarjeta debito/credito" : metodoPago === "pse" ? "PSE - Pago en linea" : metodoPago === "nequi" ? "Nequi" : metodoPago === "daviplata" ? "Daviplata" : "Efecty"}</p>
                </div>
                <div className="border-t border-gray-200 pt-3 mb-3">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Webinars adquiridos:</p>
                  {pg.webinars.map((w) => (
                    <div key={w.id} className="flex justify-between items-center py-1.5">
                      <p className="text-sm text-gray-700 flex-1 pr-2">{w.titulo}</p>
                      <p className="text-xs text-gray-500 flex-shrink-0">x{pg.personas} = {formatPrecio(w.precio * pg.personas)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-3 flex flex-col gap-1">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal ({pg.personas} personas)</span>
                    <span>{formatPrecio(pg.subtotalPorPersona * pg.personas)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Descuento grupal ({(pg.pctDescuento * 100).toFixed(0)}%)</span>
                    <span>- {formatPrecio(pg.descuentoMontoUnitario * pg.personas)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-gray-800 mt-1 pt-2 border-t border-gray-200">
                    <span>Total pagado</span>
                    <span>{formatPrecio(pg.total)}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{formatPrecio(pg.precioUnitarioConDescuento)} por persona</p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 mb-6 text-xs text-blue-700">
                <p className="font-semibold mb-1">Informacion importante</p>
                <p>Recibiras un correo con los {pg.personas} accesos y el material de apoyo 48 horas antes de cada sesion. Guarda el numero de pedido {numeroPedido} para cualquier consulta.</p>
              </div>

              {!calificacionEnviada ? (
                <div className="border border-gray-100 rounded-2xl p-5">
                  <p className="font-semibold text-gray-800 mb-1 text-sm">Como fue tu experiencia de compra?</p>
                  <p className="text-xs text-gray-400 mb-4">Tu opinion nos ayuda a mejorar</p>
                  <div className="flex gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((estrella) => (
                      <button key={estrella} onClick={() => setCalificacion(estrella)} className="text-3xl transition-transform hover:scale-110 focus:outline-none">
                        <span className={estrella <= calificacion ? "text-yellow-400" : "text-gray-200"}>
                          {estrella <= calificacion ? "★" : "☆"}
                        </span>
                      </button>
                    ))}
                  </div>
                  <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Tienes alguna sugerencia o comentario? (opcional)" rows={3} className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-400 resize-none mb-3" />
                  <button onClick={() => setCalificacionEnviada(true)} disabled={calificacion === 0}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition ${calificacion > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                    Enviar calificacion
                  </button>
                </div>
              ) : (
                <div className="border border-green-100 bg-green-50 rounded-2xl p-4 text-center mb-4">
                  <p className="text-green-600 font-semibold text-sm">Gracias por tu calificacion!</p>
                  <p className="text-green-500 text-xs mt-1">Tu opinion es muy importante para nosotros.</p>
                </div>
              )}

              <button onClick={handleIrInicio} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-4">
                Ir al inicio
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Paso de pago grupal
    const metodos = [
      { id: "tarjeta", label: "Tarjeta debito / credito", desc: "Visa, Mastercard, Amex", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>) },
      { id: "pse", label: "PSE", desc: "Pago en linea desde tu banco", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>) },
      { id: "nequi", label: "Nequi", desc: "Paga desde tu app Nequi", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>) },
      { id: "daviplata", label: "Daviplata", desc: "Paga desde tu billetera Daviplata", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>) },
      { id: "efecty", label: "Efecty", desc: "Pago en puntos Efecty a nivel nacional", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>) },
    ];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-lg text-gray-800">Metodo de pago</h2>
              <p className="text-xs text-gray-400 mt-0.5">Total a pagar: {formatPrecio(pg.total)} · {pg.personas} personas</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">x</button>
          </div>
          <div className="p-6">
            <div className="flex flex-col gap-3 mb-6">
              {metodos.map((m) => (
                <button key={m.id} onClick={() => setMetodoPago(m.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition ${metodoPago === m.id ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200"}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${metodoPago === m.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"}`}>{m.icono}</div>
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${metodoPago === m.id ? "text-blue-700" : "text-gray-800"}`}>{m.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{m.desc}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${metodoPago === m.id ? "border-blue-600 bg-blue-600" : "border-gray-300"}`}>
                    {metodoPago === m.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>
              ))}
            </div>

            {metodoPago === "tarjeta" && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Datos de la tarjeta</p>
                <div className="flex flex-col gap-3">
                  <input type="text" placeholder="Numero de tarjeta" maxLength={19} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                  <input type="text" placeholder="Nombre en la tarjeta" className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/AA" maxLength={5} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                    <input type="text" placeholder="CVV" maxLength={4} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-xs text-blue-700 font-semibold mb-1">Proteccion de datos - Ley 1581 de 2012</p>
                  <p className="text-xs text-blue-600 leading-relaxed">Tus datos de tarjeta son procesados de forma segura bajo cifrado SSL/TLS. Datalens no almacena numeros de tarjeta ni codigos de seguridad. El tratamiento de datos personales se rige por la Ley de Proteccion de Datos Personales de Colombia (Ley 1581 de 2012) y el Decreto 1377 de 2013.</p>
                </div>
              </div>
            )}

            {metodoPago === "pse" && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Datos PSE</p>
                <div className="flex flex-col gap-3">
                  <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                    <option value="">Selecciona tu banco</option>
                    <option>Bancolombia</option>
                    <option>Banco de Bogota</option>
                    <option>Davivienda</option>
                    <option>BBVA Colombia</option>
                    <option>Banco Popular</option>
                    <option>Banco de Occidente</option>
                    <option>Colpatria</option>
                    <option>Itau</option>
                  </select>
                  <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                    <option value="">Tipo de cuenta</option>
                    <option>Ahorros</option>
                    <option>Corriente</option>
                  </select>
                  <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                    <option value="">Tipo de persona</option>
                    <option>Natural</option>
                    <option>Juridica</option>
                  </select>
                </div>
              </div>
            )}

            {(metodoPago === "nequi" || metodoPago === "daviplata") && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-center">
                <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Numero de celular</p>
                <input type="tel" placeholder="3XX XXX XXXX" maxLength={10} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 w-full text-center" />
                <p className="text-xs text-gray-400 mt-2">Recibiras una notificacion en tu app para confirmar el pago</p>
              </div>
            )}

            {metodoPago === "efecty" && (
              <div className="bg-yellow-50 rounded-2xl p-4 mb-6 border border-yellow-100">
                <p className="text-xs font-semibold text-yellow-700 mb-2">Como pagar con Efecty</p>
                <p className="text-xs text-yellow-600 leading-relaxed">Al confirmar, recibiras un codigo de pago por correo. Presenta ese codigo en cualquier punto Efecty a nivel nacional y realiza el pago. Tu inscripcion se activara dentro de las 2 horas siguientes a la confirmacion del pago.</p>
              </div>
            )}

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>Subtotal ({pg.personas} personas)</span>
                <span>{formatPrecio(pg.subtotalPorPersona * pg.personas)}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600 mb-1">
                <span>Descuento grupal ({(pg.pctDescuento * 100).toFixed(0)}%)</span>
                <span>- {formatPrecio(pg.descuentoMontoUnitario * pg.personas)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-800 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>{formatPrecio(pg.total)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">{formatPrecio(pg.precioUnitarioConDescuento)} por persona</p>
            </div>

            <p className="text-xs text-gray-400 text-center mb-4 leading-relaxed">
              Al confirmar el pago, aceptas los terminos y condiciones de Datalens y el tratamiento de tus datos personales conforme a la Ley 1581 de 2012.
            </p>

            <div className="flex gap-3">
              <button onClick={() => { handleClose(); setTimeout(() => openModal("paqueteGrupal"), 100); }} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition text-sm">Volver</button>
              <button onClick={() => { if (metodoPago) setPasoGrupal("recibo"); }} disabled={!metodoPago}
                className={`flex-1 py-3 rounded-xl font-semibold transition text-sm ${metodoPago ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                Confirmar pago
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CARRITO INDIVIDUAL
  if (modalType === "carrito") {

    if (paso === "recibo") {
      const fechaCompra = new Date().toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
      const horaCompra = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });

      const handleIrInicio = () => {
        vaciarCarrito();
        handleClose();
        navigate("/");
      };

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="bg-green-50 border-b border-green-100 p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-bold text-xl text-gray-800 mb-1">Compra confirmada</h2>
              <p className="text-gray-500 text-sm">Recibiras los detalles de acceso en tu correo</p>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Recibo de compra</p>
                  <p className="text-xs font-bold text-blue-600">{numeroPedido}</p>
                </div>
                <div className="flex flex-col gap-1 mb-4 text-xs text-gray-500">
                  <p>Fecha: {fechaCompra} a las {horaCompra}</p>
                  <p>Comprador: {usuario?.nombre} ({usuario?.email})</p>
                  <p>Metodo de pago: {metodoPago === "tarjeta" ? "Tarjeta debito/credito" : metodoPago === "pse" ? "PSE - Pago en linea" : metodoPago === "nequi" ? "Nequi" : metodoPago === "daviplata" ? "Daviplata" : "Efecty"}</p>
                </div>
                <div className="border-t border-gray-200 pt-3 mb-3">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Webinars adquiridos:</p>
                  {carrito.map((w) => (
                    <div key={w.id} className="flex justify-between items-center py-1.5">
                      <p className="text-sm text-gray-700 flex-1 pr-2">{w.titulo}</p>
                      <p className="text-sm font-medium text-gray-800 flex-shrink-0">{formatPrecio(w.precio)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-3 flex flex-col gap-1">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>{formatPrecio(totalSinDescuento)}</span>
                  </div>
                  {porcentajeDescuento > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Descuento ({(porcentajeDescuento * 100).toFixed(0)}%)</span>
                      <span>- {formatPrecio(montoDescuento)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-gray-800 mt-1 pt-2 border-t border-gray-200">
                    <span>Total pagado</span>
                    <span>{formatPrecio(totalConDescuento)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 mb-6 text-xs text-blue-700">
                <p className="font-semibold mb-1">Informacion importante</p>
                <p>Recibiras un correo de confirmacion con el enlace de acceso y el material de apoyo 48 horas antes de cada sesion. Guarda el numero de pedido {numeroPedido} para cualquier consulta.</p>
              </div>

              {!calificacionEnviada ? (
                <div className="border border-gray-100 rounded-2xl p-5">
                  <p className="font-semibold text-gray-800 mb-1 text-sm">Como fue tu experiencia de compra?</p>
                  <p className="text-xs text-gray-400 mb-4">Tu opinion nos ayuda a mejorar</p>
                  <div className="flex gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((estrella) => (
                      <button key={estrella} onClick={() => setCalificacion(estrella)} className="text-3xl transition-transform hover:scale-110 focus:outline-none">
                        <span className={estrella <= calificacion ? "text-yellow-400" : "text-gray-200"}>
                          {estrella <= calificacion ? "★" : "☆"}
                        </span>
                      </button>
                    ))}
                  </div>
                  <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Tienes alguna sugerencia o comentario? (opcional)" rows={3} className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-400 resize-none mb-3" />
                  <button onClick={() => setCalificacionEnviada(true)} disabled={calificacion === 0}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition ${calificacion > 0 ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                    Enviar calificacion
                  </button>
                </div>
              ) : (
                <div className="border border-green-100 bg-green-50 rounded-2xl p-4 text-center mb-4">
                  <p className="text-green-600 font-semibold text-sm">Gracias por tu calificacion!</p>
                  <p className="text-green-500 text-xs mt-1">Tu opinion es muy importante para nosotros.</p>
                </div>
              )}

              <button onClick={handleIrInicio} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-4">
                Ir al inicio
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (paso === "pago") {
      const metodos = [
        { id: "tarjeta", label: "Tarjeta debito / credito", desc: "Visa, Mastercard, Amex", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>) },
        { id: "pse", label: "PSE", desc: "Pago en linea desde tu banco", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>) },
        { id: "nequi", label: "Nequi", desc: "Paga desde tu app Nequi", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>) },
        { id: "daviplata", label: "Daviplata", desc: "Paga desde tu billetera Daviplata", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>) },
        { id: "efecty", label: "Efecty", desc: "Pago en puntos Efecty a nivel nacional", icono: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>) },
      ];

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <div>
                <h2 className="font-bold text-lg text-gray-800">Metodo de pago</h2>
                <p className="text-xs text-gray-400 mt-0.5">Total a pagar: {formatPrecio(totalConDescuento)}</p>
              </div>
              <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">x</button>
            </div>
            <div className="p-6">
              <div className="flex flex-col gap-3 mb-6">
                {metodos.map((m) => (
                  <button key={m.id} onClick={() => setMetodoPago(m.id)}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition ${metodoPago === m.id ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200"}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${metodoPago === m.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"}`}>{m.icono}</div>
                    <div className="flex-1">
                      <p className={`font-semibold text-sm ${metodoPago === m.id ? "text-blue-700" : "text-gray-800"}`}>{m.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{m.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${metodoPago === m.id ? "border-blue-600 bg-blue-600" : "border-gray-300"}`}>
                      {metodoPago === m.id && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </button>
                ))}
              </div>

              {metodoPago === "tarjeta" && (
                <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                  <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Datos de la tarjeta</p>
                  <div className="flex flex-col gap-3">
                    <input type="text" placeholder="Numero de tarjeta" maxLength={19} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                    <input type="text" placeholder="Nombre en la tarjeta" className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/AA" maxLength={5} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                      <input type="text" placeholder="CVV" maxLength={4} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-xs text-blue-700 font-semibold mb-1">Proteccion de datos - Ley 1581 de 2012</p>
                    <p className="text-xs text-blue-600 leading-relaxed">Tus datos de tarjeta son procesados de forma segura bajo cifrado SSL/TLS. Datalens no almacena numeros de tarjeta ni codigos de seguridad. El tratamiento de datos personales se rige por la Ley de Proteccion de Datos Personales de Colombia (Ley 1581 de 2012) y el Decreto 1377 de 2013.</p>
                  </div>
                </div>
              )}

              {metodoPago === "pse" && (
                <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                  <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Datos PSE</p>
                  <div className="flex flex-col gap-3">
                    <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                      <option value="">Selecciona tu banco</option>
                      <option>Bancolombia</option>
                      <option>Banco de Bogota</option>
                      <option>Davivienda</option>
                      <option>BBVA Colombia</option>
                      <option>Banco Popular</option>
                      <option>Banco de Occidente</option>
                      <option>Colpatria</option>
                      <option>Itau</option>
                    </select>
                    <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                      <option value="">Tipo de cuenta</option>
                      <option>Ahorros</option>
                      <option>Corriente</option>
                    </select>
                    <select className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-gray-600">
                      <option value="">Tipo de persona</option>
                      <option>Natural</option>
                      <option>Juridica</option>
                    </select>
                  </div>
                </div>
              )}

              {(metodoPago === "nequi" || metodoPago === "daviplata") && (
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-center">
                  <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Numero de celular</p>
                  <input type="tel" placeholder="3XX XXX XXXX" maxLength={10} className="border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 w-full text-center" />
                  <p className="text-xs text-gray-400 mt-2">Recibiras una notificacion en tu app para confirmar el pago</p>
                </div>
              )}

              {metodoPago === "efecty" && (
                <div className="bg-yellow-50 rounded-2xl p-4 mb-6 border border-yellow-100">
                  <p className="text-xs font-semibold text-yellow-700 mb-2">Como pagar con Efecty</p>
                  <p className="text-xs text-yellow-600 leading-relaxed">Al confirmar, recibiras un codigo de pago por correo. Presenta ese codigo en cualquier punto Efecty a nivel nacional y realiza el pago. Tu inscripcion se activara dentro de las 2 horas siguientes a la confirmacion del pago.</p>
                </div>
              )}

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>Subtotal ({carrito.length} webinar{carrito.length > 1 ? "s" : ""})</span>
                  <span>{formatPrecio(totalSinDescuento)}</span>
                </div>
                {porcentajeDescuento > 0 && (
                  <div className="flex justify-between text-sm text-green-600 mb-1">
                    <span>Descuento ({(porcentajeDescuento * 100).toFixed(0)}%)</span>
                    <span>- {formatPrecio(montoDescuento)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-gray-800 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>{formatPrecio(totalConDescuento)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center mb-4 leading-relaxed">
                Al confirmar el pago, aceptas los terminos y condiciones de Datalens y el tratamiento de tus datos personales conforme a la Ley 1581 de 2012.
              </p>

              <div className="flex gap-3">
                <button onClick={() => setPaso("carrito")} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition text-sm">Volver</button>
                <button onClick={() => { if (metodoPago) setPaso("recibo"); }} disabled={!metodoPago}
                  className={`flex-1 py-3 rounded-xl font-semibold transition text-sm ${metodoPago ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  Confirmar pago
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-lg text-gray-800">Tu carrito</h2>
              <p className="text-xs text-gray-400 mt-0.5">{carrito.length} {carrito.length === 1 ? "webinar seleccionado" : "webinars seleccionados"}</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">x</button>
          </div>
          <div className="p-6">
            {carrito.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-10H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-gray-400 font-medium mb-1">Tu carrito esta vacio</p>
                <p className="text-gray-300 text-sm">Agrega webinars desde el catalogo</p>
                <button onClick={handleClose} className="mt-6 text-blue-600 font-semibold text-sm hover:underline">Ver webinars</button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-3 mb-6">
                  {carrito.map((w) => (
                    <div key={w.id} className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 text-sm leading-snug mb-1">{w.titulo}</p>
                        <p className="text-xs text-gray-400">{w.fecha} · {w.modalidad}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <p className="font-bold text-blue-700 text-sm">{formatPrecio(w.precio)}</p>
                        <button onClick={() => quitarDelCarrito(w.id)} className="w-7 h-7 rounded-full bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-100 transition text-xs font-bold">x</button>
                      </div>
                    </div>
                  ))}
                </div>

                {porcentajeDescuento > 0 && (
                  <div className="bg-green-50 border border-green-100 rounded-xl p-3 mb-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-green-700 font-semibold text-sm">Descuento del {(porcentajeDescuento * 100).toFixed(0)}% aplicado</p>
                      <p className="text-green-600 text-xs">Estas ahorrando {formatPrecio(montoDescuento)}</p>
                    </div>
                  </div>
                )}

                {carrito.length === 1 && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
                    <p className="text-blue-700 text-xs font-medium">Agrega 1 webinar mas y obtendras un 10% de descuento sobre el total.</p>
                  </div>
                )}

                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                  <div className="flex justify-between text-sm text-gray-500 mb-1">
                    <span>Subtotal ({carrito.length} webinar{carrito.length > 1 ? "s" : ""})</span>
                    <span>{formatPrecio(totalSinDescuento)}</span>
                  </div>
                  {porcentajeDescuento > 0 && (
                    <div className="flex justify-between text-sm text-green-600 mb-1">
                      <span>Descuento</span>
                      <span>- {formatPrecio(montoDescuento)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-gray-800 pt-2 border-t border-gray-200 mt-2">
                    <span>Total</span>
                    <span>{formatPrecio(totalConDescuento)}</span>
                  </div>
                </div>

                <button onClick={() => setPaso("pago")} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
                  Proceder al pago
                </button>
                <button onClick={handleClose} className="w-full text-gray-400 py-2 rounded-xl text-sm hover:text-gray-600 transition mt-2">
                  Seguir explorando webinars
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}