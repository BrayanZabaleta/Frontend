import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Estimacion from "./pages/Estimacion";
import Historial from "./pages/Historial";
import CompararPrecios from "./pages/CompararPrecios";
import Resultados from "./pages/Resultados";
import Proyecto from "./pages/Proyecto";
import ChatBot from "./components/ChatBot";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="flex-1 min-w-0">
        <Header
          activePage={activePage}
          onToggleMenu={() => setMobileOpen((prev) => !prev)}
        />

        <div className="mx-auto max-w-7xl">
          {activePage === "Dashboard" && (
            <Dashboard setActivePage={setActivePage} />
          )}

          {activePage === "Nueva estimación" && (
            <Estimacion setActivePage={setActivePage} />
          )}

          {activePage === "Historial" && (
            <Historial setActivePage={setActivePage} />
          )}

          {activePage === "Comparar precios" && (
            <CompararPrecios setActivePage={setActivePage} />
          )}

          {activePage === "Resultados" && (
            <Resultados setActivePage={setActivePage} />
          )}

          {activePage === "Proyecto" && (
            <Proyecto setActivePage={setActivePage} />
          )}
        </div>
      </main>
      <ChatBot />
    </div>
  );
}

export default App;