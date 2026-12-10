import Navbar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Portfolio from "./components/portfolio";
import Experience from "./components/experience";
import Contact from "./components/contact";
import Footer from "./components/footer";

function App() {
  return (
    <div className="relative min-h-screen bg-[#060913] text-slate-100">
      {/* Ambient Dark Background Layers */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-60" />
      <div className="fixed -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="fixed top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none" />
      <div className="fixed -bottom-40 left-1/3 w-[460px] h-[460px] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Home />
          <About />
          <Portfolio />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
