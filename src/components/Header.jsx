import { Sparkles, Menu } from "lucide-react";

const TITULOS_PAGINA = {
  Dashboard: {
    titulo: "Panel principal",
    subtitulo: "Resumen general y acceso rápido a valoraciones",
  },
  "Nueva estimación": {
    titulo: "Nueva estimación",
    subtitulo: "Calcula el canon mensual con Machine Learning e IA Generativa",
  },
  Historial: {
    titulo: "Historial de consultas",
    subtitulo: "Registro de valoraciones realizadas en esta sesión",
  },
  "Comparar precios": {
    titulo: "Comparación de precios",
    subtitulo: "Análisis comparativo por zonas y características",
  },
  Resultados: {
    titulo: "Informe de valoración",
    subtitulo: "Detalle técnico de la predicción y análisis comercial",
  },
  Proyecto: {
    titulo: "Acerca del proyecto",
    subtitulo: "Arquitectura, variables y equipo de desarrollo — Grupo 3",
  },
};

function Header({ activePage = "Dashboard", onToggleMenu }) {
  const info = TITULOS_PAGINA[activePage] || TITULOS_PAGINA.Dashboard;

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur-md lg:px-8">
      <div className="flex items-center gap-3">
        {onToggleMenu && (
          <button
            type="button"
            onClick={onToggleMenu}
            aria-label="Abrir menú"
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          >
            <Menu size={20} />
          </button>
        )}

        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
            {info.titulo}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            {info.subtitulo}
          </p>
        </div>
      </div>

      {/* Indicador limpio de estado del sistema */}
      <div className="flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
        </span>
        <Sparkles size={14} className="text-emerald-600" />
        <span>KNN + Gemini activos</span>
      </div>
    </header>
  );
}

export default Header;