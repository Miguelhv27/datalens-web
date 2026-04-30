export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">

      <div className="max-w-5xl mx-auto px-10 py-14 grid md:grid-cols-3 gap-10">

        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight">Datalens</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Consultoria especializada en analitica avanzada y estrategia de datos para organizaciones en Colombia y Latinoamerica.
          </p>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Bogota, Colombia
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">Legal</h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <button className="text-gray-300 text-sm hover:text-white transition text-left">Terminos y condiciones</button>
            </li>
            <li>
              <button className="text-gray-300 text-sm hover:text-white transition text-left">Politica de privacidad</button>
            </li>
            <li>
              <button className="text-gray-300 text-sm hover:text-white transition text-left">Tratamiento de datos personales</button>
            </li>
            <li>
              <button className="text-gray-300 text-sm hover:text-white transition text-left">Ley 1581 de 2012</button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">Equipo</h3>
          <ul className="flex flex-col gap-3">
            {[
              { nombre: "Miguel Hernandez", email: "MiguelHernandez@datalens.com" },
              { nombre: "Diego Avella", email: "DiegoAvella@datalens.com" },
              { nombre: "Juan Fajardo", email: "JuanFajardo@datalens.com" },
            ].map((p) => (
              <li key={p.email}>
                <p className="text-white text-sm font-medium">{p.nombre}</p>
                <a href={`mailto:${p.email}`} className="text-gray-400 text-xs hover:text-blue-400 transition">{p.email}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Datalens. Todos los derechos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Bogota, Colombia &middot; NIT: 000.000.000-0
          </p>
        </div>
      </div>

    </footer>
  );
}