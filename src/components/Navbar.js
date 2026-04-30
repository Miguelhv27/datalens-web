import { Link, useLocation } from "react-router-dom";

export default function Navbar({ openModal }) {
  const location = useLocation();

  const linkStyle = (path) =>
    `transition ${
      location.pathname === path
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-10 py-4 flex justify-between items-center">

      {/* LOGO */}
      <Link to="/" className="flex items-center gap-2">
        <img
          src="/logo512.png"
          alt="Datalens logo"
          className="h-8 w-auto"
        />
        <span className="text-xl font-bold text-blue-600">
          Datalens
        </span>
      </Link>

      {/* LINKS */}
      <div className="flex gap-8 items-center">

        <Link to="/" className={linkStyle("/")}>
          Inicio
        </Link>

        <Link to="/webinars" className={linkStyle("/webinars")}>
          Webinars
        </Link>

        <Link to="/casos" className={linkStyle("/casos")}>
          Casos de uso
        </Link>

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
          Iniciar sesión
        </button>

      </div>
    </nav>
  );
}