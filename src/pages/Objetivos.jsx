import { motion } from "framer-motion";
import { Users, Megaphone, Globe, Shield, Factory, Recycle } from "lucide-react";

export default function Objetivos() {
  // Dados dos objetivos
  const objetivos = [
    {
      icon: <Factory className="text-green-600 w-10 h-10" />,
      title: "Denunciar o capitalismo",
      desc: "Denunciar o caráter insustentável do capitalismo, a impossibilidade de um capitalismo verde e sequer da redução do ritmo de destruição sem a superação deste modo de produção.",
    },
    {
      icon: <Recycle className="text-green-600 w-10 h-10" />,
      title: "Denunciar as instituições",
      desc: "Denunciar as instituições capitalistas, empresas, Estados e organismos internacionais (ONU, COPs, G20 etc.) e suas falsas soluções. ",
    },
    {
      icon: <Megaphone className="text-green-600 w-10 h-10" />,
      title: "Denunciar o negacionismo",
      desc: "Denunciar o negacionismo e o caráter destrutivo da política ambiental do Estado brasileiro, incluindo o governo Lula.",
    },
    {
      icon: <Users className="text-green-600 w-10 h-10" />,
      title: "Promover o debate",
      desc: "Promover o debate sobre o significado da ruptura com o capitalismo, bem como do programa, das táticas e das estratégias necessárias para este objetivo.",
    },
    {
      icon: <Globe className="text-green-600 w-10 h-10" />,
      title: "Colaborar para a articulação",
      desc: "Colaborar para a articulação das lutas ambientais concretas travadas pelos trabalhadores e o povo.",
    },
    {
      icon: <Shield className="text-green-600 w-10 h-10" />,
      title: "Contribuir com as lutas",
      desc: "Contribuir no desenvolvimento das lutas contra o imperialismo e a denúncia de todos genocídios em curso, em particular o apoio à luta do povo palestino contra o estado colonialista e racista de Israel.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        // Título em verde forte para consistência
        className="text-3xl font-bold text-green-700 text-center mb-10"
      >
        Nossos Objetivos
      </motion.h1>

      {/* Container Flex: 
        - flex flex-wrap: Permite que os itens quebrem a linha.
        - justify-center: Centraliza os itens na linha em que não houver preenchimento total (como os 2 restantes).
        - gap-8: Mantém o espaçamento entre os cards.
      */}
      <div className="flex flex-wrap justify-center gap-8">
        {objetivos.map((obj, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className={`
              // Define a largura para 4 por linha em telas grandes (lg):
              // w-full (mobile: 1 por linha)
              // sm:w-[calc(50%-1rem)] (tablet: 2 por linha)
              // lg:w-[calc(25%-1.5rem)] (desktop: 4 por linha, ajustando o espaçamento para o gap-8)
              w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] max-w-xs 
              bg-green-50 border border-green-200 p-6 rounded-2xl text-center shadow hover:shadow-xl transition-shadow duration-300
            `}
          >
            <div className="flex justify-center mb-3">{obj.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{obj.title}</h2>
            <p className="text-gray-700 text-sm">{obj.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// import { motion } from "framer-motion";
// import { Leaf, Users, Megaphone, HeartHandshake } from "lucide-react";

// export default function Objetivos() {
//   const objetivos = [
//     {
//       icon: <Leaf className="text-primary w-10 h-10" />,
//       title: "Denunciar o capitalismo",
//       desc: "Denunciar o caráter insustentável do capitalismo, a impossibilidade de um capitalismo verde e sequer da redução do ritmo de destruição sem a superação deste modo de produção.",
//     },
//     {
//       icon: <Users className="text-primary w-10 h-10" />,
//       title: "Denunciar as instituições",
//       desc: "Denunciar as instituições capitalistas, empresas, Estados e organismos internacionais (ONU, COPs, G20 etc.) e suas falsas soluções. ",
//     },
//     {
//       icon: <Megaphone className="text-primary w-10 h-10" />,
//       title: "Denunciar o negacionismo",
//       desc: "Denunciar o negacionismo e o caráter destrutivo da política ambiental do Estado brasileiro, incluindo o governo Lula.",
//     },
//     {
//       icon: <HeartHandshake className="text-primary w-10 h-10" />,
//       title: "Promover o debate",
//       desc: "Promover o debate sobre o significado da ruptura com o capitalismo, bem como do programa, das táticas e das estratégias necessárias para este objetivo.",
//     },
//     {
//       icon: <HeartHandshake className="text-primary w-10 h-10" />,
//       title: "Colaborar para a articulação",
//       desc: "Colaborar para a articulação das lutas ambientais concretas travadas pelos trabalhadores e o povo.",
//     },
//     {
//       icon: <HeartHandshake className="text-primary w-10 h-10" />,
//       title: "Contribuir no desenvolvimento das lutas",
//       desc: "Contribuir no desenvolvimento das lutas contra o imperialismo e a denúncia de todos genocídios em curso, em particular o apoio à luta do povo palestino contra o estado colonialista e racista de Israel.",
//     },
//   ];

//   return (
//     <section className="max-w-6xl mx-auto px-4 py-12">
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-3xl font-bold text-primary text-center mb-10"
//       >
//         Nossos Objetivos
//       </motion.h1>

//       <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
//         {objetivos.map((obj, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: i * 0.2, duration: 0.6 }}
//             viewport={{ once: true }}
//             className="bg-green-50 border border-green-200 p-6 rounded-2xl text-center shadow hover:shadow-lg"
//           >
//             <div className="flex justify-center mb-3">{obj.icon}</div>
//             <h2 className="text-xl font-semibold mb-2">{obj.title}</h2>
//             <p className="text-gray-700 text-sm">{obj.desc}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }
