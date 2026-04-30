import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Casos from "./pages/Casos";
import Webinars from "./pages/Webinars";
import Soporte from "./pages/Soporte";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Modal from "./components/Modal";

function App() {
  const [modalType, setModalType] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [pendingGrupalState, setPendingGrupalState] = useState(null);
  const [pedidoGrupal, setPedidoGrupal] = useState(null);

  const openModal = (type) => setModalType(type);
  const closeModal = () => setModalType(null);

  const login = (datos) => setUsuario(datos);
  const logout = () => {
    setUsuario(null);
    setCarrito([]);
  };

  const agregarAlCarrito = (webinar) => {
    setCarrito((prev) => {
      const existe = prev.find((w) => w.id === webinar.id);
      if (existe) return prev;
      return [...prev, webinar];
    });
  };

  const quitarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((w) => w.id !== id));
  };

  const vaciarCarrito = () => setCarrito([]);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar
          openModal={openModal}
          usuario={usuario}
          logout={logout}
          carrito={carrito}
        />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  openModal={openModal}
                  modalType={modalType}
                  closeModal={closeModal}
                />
              }
            />
            <Route path="/casos" element={<Casos />} />
            <Route
              path="/webinars"
              element={
                <Webinars
                  openModal={openModal}
                  usuario={usuario}
                  carrito={carrito}
                  agregarAlCarrito={agregarAlCarrito}
                  quitarDelCarrito={quitarDelCarrito}
                />
              }
            />
            <Route path="/soporte" element={<Soporte />} />
          </Routes>
        </main>

        <Footer />

        <Modal
          modalType={modalType}
          closeModal={closeModal}
          openModal={openModal}
          usuario={usuario}
          login={login}
          logout={logout}
          carrito={carrito}
          agregarAlCarrito={agregarAlCarrito}
          quitarDelCarrito={quitarDelCarrito}
          vaciarCarrito={vaciarCarrito}
          pendingGrupalState={pendingGrupalState}
          setPendingGrupalState={setPendingGrupalState}
          pedidoGrupal={pedidoGrupal}
          setPedidoGrupal={setPedidoGrupal}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;