import { motion } from "framer-motion";

// O componente agora recebe a prop 'imageUrl'
export default function NewsCard({ title, text, imageUrl, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-green-50 border border-green-200 rounded-xl shadow hover:shadow-lg transition overflow-hidden" // Adicionado 'overflow-hidden' para bordas arredondadas da imagem
    >
      {/* Container da Imagem: Será exibido se houver uma imageUrl */}
      {imageUrl && (
        <div className="w-full h-36 overflow-hidden">
          <img
            src={imageUrl}
            alt={`Imagem relacionada a: ${title}`}
            className="w-full h-full object-cover transition duration-300 hover:scale-[1.03] transform"
            // Adicionado fallback caso a imagem falhe
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src="https://placehold.co/400x150/EEEEEE/AAAAAA?text=Erro+Imagem";
            }}
          />
        </div>
      )}
      
      {/* Conteúdo do Card */}
      <div className="p-4">
        <h2 className="text-xl font-semibold text-green-700 mb-2">{title}</h2>
        <p className="text-gray-700 text-sm">{text}</p>
      </div>
    </motion.div>
  );
}

// import { motion } from "framer-motion";

// export default function NewsCard({ title, text, delay = 0 }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, delay }}
//       viewport={{ once: true }}
//       className="bg-green-50 border border-green-200 rounded-xl p-4 shadow hover:shadow-lg transition"
//     >
//       <h2 className="text-xl font-semibold text-primary mb-2">{title}</h2>
//       <p className="text-gray-700 text-sm">{text}</p>
//     </motion.div>
//   );
// }


// export default function NewsCard({ title, text }) {
//   return (
//     <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow hover:shadow-lg transition">
//       <h2 className="text-xl font-semibold text-primary mb-2">{title}</h2>
//       <p className="text-gray-700 text-sm">{text}</p>
//     </div>
//   );
// }
