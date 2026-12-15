import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, MessageCircle, LoaderCircle, Sparkles } from "lucide-react";

const API_URL = "https://backend-cum3.onrender.com";
const MENSAJE_INICIAL = {
  role: "assistant",
  content: "¡Hola! Soy el asistente de SmartRent AI. Puedo ayudarte a conocer la plataforma, entender la estimación de arrendamiento y resolver tus dudas. ¿Qué te gustaría saber?",
};

export default function ChatBot() {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([MENSAJE_INICIAL]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const finalRef = useRef(null);

  useEffect(() => {
    finalRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes, cargando, abierto]);

  const enviarMensaje = async (event) => {
    event?.preventDefault();
    const texto = mensaje.trim();
    if (!texto || cargando) return;

    const historialPrevio = mensajes.slice(-10).map(({ role, content }) => ({ role, content }));
    setMensajes((actuales) => [...actuales, { role: "user", content: texto }]);
    setMensaje("");
    setCargando(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensaje: texto, historial: historialPrevio }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.detail || `Error del servidor (${response.status}).`);
      }
      setMensajes((actuales) => [...actuales, { role: "assistant", content: data.respuesta || "No recibí una respuesta. Intenta nuevamente." }]);
    } catch (err) {
      setError(err.message || "No fue posible conectar con el asistente.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] font-sans">
      {abierto && (
        <section className="mb-4 flex h-[min(620px,calc(100dvh-110px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <header className="flex items-center justify-between bg-[#123B5D] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600"><Bot size={22} /></div>
              <div>
                <p className="font-semibold">SmartRent AI</p>
                <p className="text-xs text-emerald-100">Asistente virtual</p>
              </div>
            </div>
            <button onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="rounded-lg p-2 transition hover:bg-white/10"><X size={20} /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs text-slate-500"><Sparkles size={14} className="text-emerald-600" /> Asistente con inteligencia artificial</div>
            {mensajes.map((item, index) => (
              <div key={`${index}-${item.role}`} className={`flex ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${item.role === "user" ? "rounded-br-md bg-emerald-600 text-white" : "rounded-bl-md border border-slate-200 bg-white text-slate-700"}`}>
                  {item.content}
                </div>
              </div>
            ))}
            {cargando && <div className="flex justify-start"><div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-500"><LoaderCircle size={16} className="animate-spin" /> Escribiendo...</div></div>}
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
            <div ref={finalRef} />
          </div>

          <form onSubmit={enviarMensaje} className="flex items-end gap-2 border-t border-slate-200 bg-white p-3">
            <textarea
              value={mensaje}
              onChange={(event) => setMensaje(event.target.value)}
              onKeyDown={(event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    enviarMensaje(event);
  }
}}
              placeholder="Escribe tu pregunta..."
              rows={1}
              maxLength={2000}
              className="max-h-24 min-h-11 flex-1 resize-none rounded-xl border border-slate-200 px-3 py-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            <button type="submit" disabled={!mensaje.trim() || cargando} aria-label="Enviar mensaje" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"><Send size={18} /></button>
          </form>
          <p className="bg-white px-3 pb-2 text-center text-[10px] text-slate-400">Las respuestas de IA pueden contener errores.</p>
        </section>
      )}

      <div className="flex justify-end">
        <button onClick={() => setAbierto((actual) => !actual)} aria-label={abierto ? "Cerrar asistente" : "Abrir asistente"} className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 transition hover:scale-105 hover:bg-emerald-700">
          {abierto ? <X size={25} /> : <MessageCircle size={26} />}
        </button>
      </div>
    </div>
  );
}
