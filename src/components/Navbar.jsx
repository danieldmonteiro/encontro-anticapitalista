import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: "Notícias", target: "noticias" },
    { label: "Programação", target: "programacao" },
    { label: "Objetivos", target: "objetivos" },
    { label: "Vídeos", target: "videos" },
    { label: "Contato", target: "contato" },
  ];

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <nav className="bg-primary text-white shadow-md sticky top-0 z-50">
      {/* Desktop */}
      <div className="hidden md:flex justify-center gap-8 py-4 font-semibold text-lg">
        {items.map((item) => (
          <span
            key={item.label}
            onClick={() => scrollTo(item.target)}
            className="hover:text-green-200 cursor-pointer transition-colors"
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Mobile */}
      <div className="md:hidden flex justify-between items-center px-4 py-3">
        <h1 className="font-bold text-lg">Encontro</h1>
        <button onClick={() => setOpen(!open)} aria-label="Abrir menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-4 bg-primary pb-4 md:hidden font-medium"
          >
            {items.map((item) => (
              <li
                key={item.label}
                onClick={() => scrollTo(item.target)}
                className="hover:text-green-200 cursor-pointer transition-colors"
              >
                {item.label}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const items = ["Notícias", "Programação", "Objetivos", "Vídeos", "Contato"];
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-primary text-white shadow-md relative">
//       {/* Versão desktop */}
//       <div className="hidden md:flex justify-center gap-8 py-4 font-semibold text-lg">
//         {items.map((item) => (
//           <span
//             key={item}
//             className="hover:text-green-200 cursor-pointer transition-colors"
//           >
//             {item}
//           </span>
//         ))}
//       </div>

//       {/* Versão mobile */}
//       <div className="md:hidden flex justify-between items-center px-4 py-3">
//         <h1 className="font-bold text-lg">Encontro</h1>
//         <button onClick={() => setOpen(!open)} aria-label="Abrir menu">
//           {open ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       <AnimatePresence>
//         {open && (
//           <motion.ul
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             className="flex flex-col items-center gap-4 bg-primary pb-4 md:hidden font-medium"
//           >
//             {items.map((item) => (
//               <li
//                 key={item}
//                 onClick={() => setOpen(false)}
//                 className="hover:text-green-200 cursor-pointer transition-colors"
//               >
//                 {item}
//               </li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }


// export default function Navbar() {
//   const items = ["Notícias", "Programação", "Objetivos", "Vídeos", "Contato"];

//   return (
//     <nav className="bg-primary text-white shadow-md">
//       <ul className="flex flex-wrap justify-center gap-6 py-3 font-semibold text-lg">
//         {items.map((item) => (
//           <li
//             key={item}
//             className="hover:text-green-200 cursor-pointer transition-colors"
//           >
//             {item}
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }
