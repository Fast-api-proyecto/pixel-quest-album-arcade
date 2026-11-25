import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

const API = "https://faast-api.onrender.com/videojuegos";

type Juego = {
  id: number;
  titulo: string;
  plataforma: string;
  horas: number;
  puntuacion: number;
  imagen_url: string | null;
  precio: number;
};
type Entrada = Omit<Juego, "id">;

const vacio: Entrada = { titulo: "", plataforma: "", horas: 0, puntuacion: 0, imagen_url: "", precio: 0 };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GameDex — Catálogo de videojuegos" },
      { name: "description", content: "Explora, agrega, edita y borra videojuegos de tu catálogo GameDex." },
      { property: "og:title", content: "GameDex — Catálogo de videojuegos" },
      { property: "og:description", content: "Explora, agrega, edita y borra videojuegos de tu catálogo GameDex." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

async function pedir<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } });
  if (!r.ok) throw new Error(r.status === 404 ? "No encontrado (404)" : `Error ${r.status}`);
  return r.json() as Promise<T>;
}

function Index() {
  const [juegos, setJuegos] = useState<Juego[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Entrada>(vacio);
  const [editId, setEditId] = useState<number | null>(null);
  const [guardando, setGuardando] = useState(false);

  const cargar = async () => {
    setCargando(true);
    setError(null);
    try {
      setJuegos(await pedir<Juego[]>(API));
    } catch (e) {
      setError(`No se pudieron cargar los juegos: ${(e as Error).message}`);
    } finally {
      setCargando(false);
    }
  };
  useEffect(() => { void cargar(); }, []);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setError(null);
    const body = JSON.stringify({ ...form, imagen_url: form.imagen_url || null });
    try {
      if (editId) {
        const j = await pedir<Juego>(`${API}/${editId}`, { method: "PUT", body });
        setJuegos((l) => l.map((x) => (x.id === editId ? j : x)));
      } else {
        const j = await pedir<Juego>(API, { method: "POST", body });
        setJuegos((l) => [...l, j]);
      }
      setForm(vacio);
      setEditId(null);
    } catch (e) {
      setError(`No se pudo guardar: ${(e as Error).message}`);
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (j: Juego) => {
    if (!confirm(`¿Seguro que quieres borrar "${j.titulo}"?`)) return;
    setError(null);
    try {
      await pedir(`${API}/${j.id}`, { method: "DELETE" });
      setJuegos((l) => l.filter((x) => x.id !== j.id));
    } catch (e) {
      setError(`No se pudo borrar: ${(e as Error).message}`);
    }
  };

  const editar = (j: Juego) => {
    setEditId(j.id);
    setForm({ titulo: j.titulo, plataforma: j.plataforma, horas: j.horas, puntuacion: j.puntuacion, imagen_url: j.imagen_url ?? "", precio: j.precio });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const set = <K extends keyof Entrada>(k: K, v: Entrada[K]) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <main className="min-h-screen grid-bg px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <p className="font-pixel text-xs text-accent">▶ PRESS START</p>
          <h1 className="mt-3 font-pixel text-3xl text-primary glow sm:text-5xl">GAMEDEX</h1>
          <p className="mt-3 text-muted-foreground">Tu catálogo de videojuegos</p>
        </header>

        <form onSubmit={enviar} className="panel mb-10 grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
          <h2 className="font-pixel text-sm text-accent sm:col-span-2 lg:col-span-3">
            {editId ? `EDITAR JUEGO #${editId}` : "NUEVO JUEGO"}
          </h2>
          <Campo label="Título"><input required maxLength={160} className="input" value={form.titulo} onChange={(e) => set("titulo", e.target.value)} /></Campo>
          <Campo label="Plataforma"><input maxLength={80} className="input" value={form.plataforma} onChange={(e) => set("plataforma", e.target.value)} /></Campo>
          <Campo label="Horas"><input type="number" min={0} className="input" value={form.horas} onChange={(e) => set("horas", Number(e.target.value))} /></Campo>
          <Campo label="Puntuación (0-10)"><input type="number" min={0} max={10} step={0.1} className="input" value={form.puntuacion} onChange={(e) => set("puntuacion", Number(e.target.value))} /></Campo>
          <Campo label="Precio (€)"><input type="number" min={0} step={0.01} className="input" value={form.precio} onChange={(e) => set("precio", Number(e.target.value))} /></Campo>
          <Campo label="URL de la portada"><input type="url" className="input" value={form.imagen_url ?? ""} onChange={(e) => set("imagen_url", e.target.value)} /></Campo>
          <div className="flex gap-3 sm:col-span-2 lg:col-span-3">
            <button disabled={guardando} className="btn-primary">{guardando ? "Guardando..." : editId ? "Guardar cambios" : "Agregar juego"}</button>
            {editId && <button type="button" className="btn-ghost" onClick={() => { setEditId(null); setForm(vacio); }}>Cancelar</button>}
          </div>
        </form>

        {error && (
          <div role="alert" className="mb-6 rounded-lg border border-destructive bg-destructive/15 p-4 text-destructive-foreground">
            {error} <button className="ml-2 underline" onClick={cargar}>Reintentar</button>
          </div>
        )}

        {cargando ? (
          <div className="py-20 text-center">
            <p className="font-pixel text-sm text-primary blink">Cargando álbumes...</p>
            <p className="mt-3 text-sm text-muted-foreground">El servidor puede tardar hasta un minuto en despertar.</p>
          </div>
        ) : !error && juegos.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No hay juegos todavía. ¡Agrega el primero!</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {juegos.map((j) => (
              <article key={j.id} className="panel card-hover flex flex-col overflow-hidden">
                {j.imagen_url && <img src={j.imagen_url} alt={j.titulo} loading="lazy" className="h-56 w-full object-cover" />}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl font-bold text-foreground">{j.titulo}</h3>
                  <p className="mt-1 text-sm text-accent">{j.plataforma}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                    <Dato k="Nota" v={`★ ${j.puntuacion}`} />
                    <Dato k="Horas" v={`${j.horas} h`} />
                    <Dato k="Precio" v={`${j.precio.toFixed(2)} €`} />
                  </dl>
                  <div className="mt-auto flex gap-2 pt-5">
                    <button className="btn-ghost flex-1" onClick={() => editar(j)}>Editar</button>
                    <button className="btn-danger flex-1" onClick={() => borrar(j)}>Borrar</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-1 text-sm text-muted-foreground">{label}{children}</label>;
}
function Dato({ k, v }: { k: string; v: string }) {
  return <div className="rounded-md bg-secondary p-2"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-semibold text-foreground">{v}</dd></div>;
}
