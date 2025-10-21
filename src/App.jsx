import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Objetivos from "./pages/Objetivos";
import Contato from "./pages/Contato";
import headerImage from "./assets/header.jpg";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen scroll-smooth">
      {/* Cabeçalho */}
      <div className="w-full h-56 md:h-80 overflow-hidden">
        <img
          src={headerImage}
          alt="Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios"
          className="w-full h-full object-cover"
        />
      </div>

      <Navbar />

      {/* Conteúdo principal */}
      <main className="flex-grow">
        <section id="noticias">
          <Home />
        </section>

        <section id="objetivos" className="bg-white">
          <Objetivos />
        </section>

        <section id="contato" className="bg-green-100">
          <Contato />
        </section>
      </main>

      <Footer />
    </div>
  );
}


// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import headerImage from "./assets/header.jpg";

// export default function App() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Imagem superior */}
//       <div className="w-full h-56 md:h-80 overflow-hidden">
//         <img
//           src={headerImage}
//           alt="Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Menu */}
//       <Navbar />

//       {/* Conteúdo principal */}
//       <main className="flex-grow">
//         <Home />
//       </main>

//       {/* Rodapé */}
//       <Footer />
//     </div>
//   );
// }
