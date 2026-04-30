import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Casos from "./pages/Casos";
import Webinars from "./pages/Webinars";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Modal from "./components/Modal";

function App() {
  const [modalType, setModalType] = useState(null);

  const openModal = (type) => setModalType(type);
  const closeModal = () => setModalType(null);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">

        <Navbar openModal={openModal} />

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
            <Route path="/webinars" element={<Webinars openModal={openModal} />} />
          </Routes>
        </main>

        <Footer />

        {/* MODAL GLOBAL */}
        <Modal modalType={modalType} closeModal={closeModal} openModal={openModal} />

      </div>
    </BrowserRouter>
  );
}

export default App;