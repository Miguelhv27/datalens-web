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
      titulo: "Registro al webinar",
      boton: "Registrarme",
      mensaje: "¡Registro exitoso! Nos pondremos en contacto pronto.",
      campos: [
        { name: "nombre",  placeholder: "Nombre completo",      type: "text"     },
        { name: "empresa", placeholder: "Empresa",              type: "text"     },
        { name: "cargo",   placeholder: "Cargo",                type: "text"     },
        { name: "email",   placeholder: "Correo electrónico",   type: "email"    },
      ],
    },
    consultoria: {
      titulo: "Agendar consultoría",
      boton: "Agendar sesión",
      mensaje: "¡Solicitud enviada! Nos pondremos en contacto pronto.",
      campos: [
        { name: "nombre",  placeholder: "Nombre completo",      type: "text"     },
        { name: "empresa", placeholder: "Empresa",              type: "text"     },
        { name: "cargo",   placeholder: "Cargo",                type: "text"     },
        { name: "email",   placeholder: "Correo electrónico",   type: "email"    },
      ],
    },
    login: {
      titulo: "Iniciar sesión",
      boton: "Entrar",
      mensaje: "¡Bienvenido de nuevo!",
      campos: [
        { name: "email",      placeholder: "Correo electrónico",  type: "email"    },
        { name: "password",   placeholder: "Contraseña",          type: "password" },
      ],
    },
    registro: {
      titulo: "Crear cuenta",
      boton: "Crear cuenta",
      mensaje: "¡Cuenta creada! Bienvenido a Datalens.",
      campos: [
        { name: "nombre",     placeholder: "Nombre completo",     type: "text"     },
        { name: "email",      placeholder: "Correo electrónico",  type: "email"    },
        { name: "password",   placeholder: "Contraseña",          type: "password" },
        { name: "confirmar",  placeholder: "Confirmar contraseña",type: "password" },
      ],
    },
  };

  const { titulo, boton, campos, mensaje } = config[modalType];

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white p-8 rounded-lg w-full max-w-md mx-4"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-lg text-gray-800">{titulo}</h2>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* FORMULARIO o CONFIRMACIÓN */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {campos.map((campo) => (
              <input
                key={campo.name}
                name={campo.name}
                type={campo.type}
                placeholder={campo.placeholder}
                value={formData[campo.name] || ""}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                required
              />
            ))}

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
            >
              {boton}
            </button>

            {/* LINK cruzado entre login y registro — futuro */}
            {modalType === "login" && (
              <p className="text-center text-sm text-gray-500">
                ¿No tienes cuenta?{" "}
                <button
                  type="button"
                  onClick={() => {
                    closeModal();
                    setTimeout(() => openModal?.("registro"), 100);
                  }}
                  className="text-blue-600 hover:underline"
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
                  onClick={() => {
                    closeModal();
                    setTimeout(() => openModal?.("login"), 100);
                  }}
                  className="text-blue-600 hover:underline"
                >
                  Iniciar sesión
                </button>
              </p>
            )}
          </form>
        ) : (
          <div className="text-center py-8">
            <p className="text-green-600 font-semibold text-lg">¡Listo!</p>
            <p className="text-gray-500 mt-2 text-sm">{mensaje}</p>
          </div>
        )}
      </div>
    </div>
  );
}