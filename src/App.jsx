import About from "./components/About";
import Projects from "./components/Projects";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <header className="flex justify-between items-center p-6 bg-slate-950 flex-wrap">
        <h1 className="text-sky-400 text-xl font-bold">Remédios</h1>
        <nav className="flex gap-4">
          <a href="#sobre">Sobre mim</a>
          <a href="#projetos">Meus Projetos</a>
        </nav>
      </header>

      <main>
        <About />
        <Projects />
      </main>

      <footer className="text-center p-4 bg-slate-950 mt-6">
        <p>© 2026 - Remédios</p>
      </footer>
    </div>
  );
}