import { Link, useLocation } from "react-router-dom";

export default function Navbar({ openModal, usuario, logout, carrito }) {
  const location = useLocation();

  const linkStyle = (path) =>
    `transition ${
      location.pathname === path
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-10 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo512.png" alt="Datalens logo" className="h-8 w-auto" />
        <span className="text-xl font-bold text-blue-600">Datalens</span>
      </Link>

      <div className="flex gap-8 items-center">
        <Link to="/" className={linkStyle("/")}>Inicio</Link>
        <Link to="/webinars" className={linkStyle("/webinars")}>Webinars</Link>
        <Link to="/casos" className={linkStyle("/casos")}>Casos de uso</Link>
        <Link to="/soporte" className={linkStyle("/soporte")}>Soporte</Link>

        {usuario ? (
          <>
            <button
              onClick={() => openModal("carrito")}
              className="relative border border-blue-200 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-10H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Carrito
              {carrito.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {carrito.length}
                </span>
              )}
            </button>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                {usuario.nombre ? usuario.nombre[0].toUpperCase() : "U"}
              </div>
              <span className="text-sm text-gray-700 font-medium">
                {usuario.nombre ? usuario.nombre.split(" ")[0] : "Usuario"}
              </span>
              <button
                onClick={logout}
                className="text-sm text-gray-400 hover:text-red-500 transition"
              >
                Salir
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => openModal("registro")}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 transition"
            >
              Crear cuenta
            </button>
            <button
              onClick={() => openModal("login")}
              className="border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
            >
              Iniciar sesion
            </button>
          </>
        )}
      </div>
    </nav>
  );
}