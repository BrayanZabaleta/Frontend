import {
  LayoutDashboard,
  Calculator,
  History,
  Scale,
  BarChart3,
  Info,
  Building2,
  X,
} from "lucide-react";

const Sidebar = ({ activePage, setActivePage, mobileOpen, setMobileOpen }) => {
  const menuItems = [
    { id: "Dashboard", name: "Panel principal", icon: LayoutDashboard },
    { id: "Nueva estimación", name: "Nueva estimación", icon: Calculator },
    { id: "Historial", name: "Historial", icon: History },
    { id: "Comparar precios", name: "Comparar precios", icon: Scale },
    { id: "Resultados", name: "Resultados", icon: BarChart3 },
    { id: "Proyecto", name: "Proyecto", icon: Info },
  ];

  const seleccionarPagina = (id) => {
    setActivePage(id);
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Fondo oscuro en móvil cuando el menú está abierto */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo unificado SmartRent AI */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200/80 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#123B5D] to-emerald-600 text-white shadow-sm">
              <Building2 size={21} />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-slate-800">
                SmartRent AI
              </h1>
              <p className="text-[11px] font-medium text-emerald-700">
                Valoración Inmobiliaria
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navegación principal */}
        <nav className="flex-1 space-y-1.5 p-4">
          <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menú principal
          </p>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => seleccionarPagina(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <IconComponent size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Pie del menú lateral */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="text-xs font-semibold text-slate-700">
              Universidad de Pamplona
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Ingeniería de Sistemas • Grupo 3
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;