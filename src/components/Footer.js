export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-10 py-10">

      <div className="grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="font-bold mb-2">Datalens</h3>
          <p>Consultoría en analítica y datos.</p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Legal</h3>
          <p>Términos y condiciones</p>
          <p>Política de privacidad</p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Contactos</h3>
          <p>MiguelHernandez@datalens.com</p>
          <p>DiegoAvella@datalens.com</p>
          <p>JuanFajardo@datalens.com</p>
          <p>Bogotá, Colombia</p>
        </div>

      </div>

    </footer>
  );
}