import { motion } from "framer-motion";
import { PlayCircle, Target } from "lucide-react"; // MODIFICADO: Adicionado Target para o placeholder de Objetivos

// Componente NewsCard integrado (para evitar erros de importação entre arquivos)
function NewsCard({ title, text, imageUrl, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-green-50 border border-green-200 rounded-xl shadow hover:shadow-lg transition overflow-hidden"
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

// Componente Videos integrado
function Videos() {
  
  // Dados de exemplo de vídeos (Substitua pelos seus vídeos!)
  const videos = [
    {
    title: "Guerra e genocídio",
    channel: "Ecologia e marxismo",
    // Use o ID do vídeo para a miniatura (Ex: Dt0uE3s-qN0)
    videoId: "EwVqJVbPJK0", 
    url: "https://youtu.be/EwVqJVbPJK0?si=vvv8EyC05EfNu0kM",
    description: "Uma análise aprofundada sobre as contradições do capitalismo e as falsas soluções ambientais.",
  },
  {
    title: "O colapso ambiental",
    channel: "Ecologia e marxismo",
    videoId: "5Km8Okc1HWo", 
    url: "https://www.youtube.com/watch?v=5Km8Okc1HWo",
    description: "Uma análise aprofundada sobre as contradições do capitalismo e as falsas soluções ambientais.",
  },
  {
    title: "A luta pela sobrevivência",
    channel: "Ecologia e marxismo",
    videoId: "5Km8Okc1HWo", 
    url: "https://www.youtube.com/watch?v=5Km8Okc1HWo",
    description: "Uma análise aprofundada sobre as contradições do capitalismo e as falsas soluções ambientais.",
  },
  ];

  // Função para abrir o vídeo do YouTube em uma nova aba
  const handlePlay = (videoUrl) => {
    window.open(videoUrl, '_blank');
  };

  return (
    <section id="videos" className="max-w-6xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-green-800 text-center mb-10"
      >
        Vídeos em Destaque
      </motion.h1>

      <div className="grid gap-8 md:grid-cols-3">
        {videos.map((video, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white border border-green-200 rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden"
          >
            {/* Área da Miniatura com Efeito de Overlay */}
            <div 
              className="relative w-full h-48 group cursor-pointer" 
              onClick={() => handlePlay(video.url)}
            >
              <img
                src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                alt={`Miniatura do vídeo: ${video.title}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/480x270/EEEEEE/AAAAAA?text=Video+Indisponível"; }}
              />
              {/* Overlay de Play */}
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="w-16 h-16 text-white opacity-80" fill="white" />
              </div>
            </div>

            {/* Conteúdo do Card */}
            <div className="p-5">
              <p className="text-xs text-green-600 font-medium mb-1">{video.channel}</p>
              <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{video.title}</h2>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">{video.description}</p>
              
              <button
                onClick={() => handlePlay(video.url)}
                className="flex items-center justify-center w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition"
              >
                <PlayCircle className="w-5 h-5 mr-2" />
                Assistir Agora
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


export default function Home() {
  // ATENÇÃO: Os caminhos de arquivo locais abaixo NÃO FUNCIONAM no ambiente web. 
  // Substitua por URLs públicas de imagens.

  // URL da Imagem Principal (Substitua por sua imagem real de 900x450)
  const mainImageUrl = "src/assets/pexels-vincent-ma-janssen-2561628.jpg";

  // Adicionando a propriedade 'imageUrl' às notícias secundárias
  const outrasNoticias = [
    {
      title: "Atividades culturais e rodas de conversa",
      text: "O encontro contará com apresentações artísticas e espaços de debate sobre justiça climática e antirracismo.",
      imageUrl: "src/assets/pexels-life-matters-3043471-4614160.jpg",
    },
    {
      title: "Presença de movimentos sociais",
      text: "Diversas organizações populares e indígenas participarão, fortalecendo a luta por territórios e vida digna.",
      imageUrl: "src/assets/pexels-life-matters-3043471-4614149.jpg",
    },
    {
      title: "Ações diretas pelo clima",
      text: "Serão apresentadas propostas de mobilização coletiva contra políticas ambientais destrutivas.",
      imageUrl: "src/assets/pexels-kelly-4552859.jpg",
    },
  ];

  return ( 
    <>
      {/* Seção de Notícias */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        {/* Notícia principal animada */}
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 bg-white rounded-xl shadow-xl overflow-hidden"
        >
          {/* Imagem Principal */}
          <div className="w-full h-auto max-h-96 overflow-hidden">
              <img
                  src={mainImageUrl}
                  alt="Imagem de destaque do Encontro"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src="https://placehold.co/900x450/EEEEEE/AAAAAA?text=Erro+Imagem+Principal";
                  }}
              />
          </div>

          {/* Conteúdo Principal */}
          <div className="p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl font-extrabold text-green-800 mb-4">
              Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
              O Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios reúne
              ativistas, coletivos, cientistas e comunidades de todo o país em busca
              de alternativas ao sistema que destrói a vida. O evento será um espaço
              de articulação política e troca de experiências voltadas à construção
              de um futuro justo, ecológico e solidário.
              </p>
          </div>
        </motion.article>

        {/* Outras notícias */}
        <div className="grid gap-6 md:grid-cols-3">
          {outrasNoticias.map((n, idx) => (
            <NewsCard 
              key={idx} 
              title={n.title} 
              text={n.text} 
              imageUrl={n.imageUrl} 
              delay={idx * 0.2} 
            />
          ))}
        </div>
      </section>

      {/* Nova Seção de Vídeos */}
      <Videos /> 
    </>
  );
}


// import NewsCard from "../components/NewsCard";
// import { motion } from "framer-motion";

// export default function Home() {
//   // URL da Imagem Principal (Substitua por sua imagem real de 900x450)
//   const mainImageUrl = "src/assets/pexels-vincent-ma-janssen-2561628.jpg";

//   // Adicionando a propriedade 'imageUrl' às notícias secundárias
//   const outrasNoticias = [
//     {
//       title: "Atividades culturais e rodas de conversa",
//       text: "O encontro contará com apresentações artísticas e espaços de debate sobre justiça climática e antirracismo.",
//       imageUrl: "src/assets/pexels-life-matters-3043471-4614160.jpg", // Exemplo de URL
//     },
//     {
//       title: "Presença de movimentos sociais",
//       text: "Diversas organizações populares e indígenas participarão, fortalecendo a luta por territórios e vida digna.",
//       imageUrl: "src/assets/pexels-life-matters-3043471-4614149.jpg", // Exemplo de URL
//     },
//     {
//       title: "Ações diretas pelo clima",
//       text: "Serão apresentadas propostas de mobilização coletiva contra políticas ambientais destrutivas.",
//       imageUrl: "src/assets/pexels-kelly-4552859.jpg", // Exemplo de URL
//     },
//   ];

//   return (
//     <section className="max-w-5xl mx-auto px-4 py-8">
//       {/* Notícia principal animada */}
//       <motion.article
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//         className="mb-12 bg-white rounded-xl shadow-xl overflow-hidden"
//       >
//         {/* Imagem Principal */}
//         <div className="w-full h-auto max-h-96 overflow-hidden">
//             <img
//                 src={mainImageUrl}
//                 alt="Imagem de destaque do Encontro"
//                 className="w-full h-full object-cover"
//                 onError={(e) => {
//                     e.target.onerror = null; 
//                     e.target.src="src/assets/pexels-vincent-ma-janssen-2561628.jpg";
//                 }}
//             />
//         </div>

//         {/* Conteúdo Principal */}
//         <div className="p-6 md:p-8">
//             <h1 className="text-3xl md:text-4xl font-extrabold text-green-800 mb-4">
//             Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios
//             </h1>
//             <p className="text-lg text-gray-700 leading-relaxed">
//             O Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios reúne
//             ativistas, coletivos, cientistas e comunidades de todo o país em busca
//             de alternativas ao sistema que destrói a vida. O evento será um espaço
//             de articulação política e troca de experiências voltadas à construção
//             de um futuro justo, ecológico e solidário.
//             </p>
//         </div>
//       </motion.article>

//       {/* Outras notícias */}
//       {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">Outras Destaques</h2> */}
//       <div className="grid gap-6 md:grid-cols-3">
//         {outrasNoticias.map((n, idx) => (
//           <NewsCard 
//             key={idx} 
//             title={n.title} 
//             text={n.text} 
//             imageUrl={n.imageUrl} // Passando a URL da imagem para o componente
//             delay={idx * 0.2} 
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

// import NewsCard from "../components/NewsCard";
// import { motion } from "framer-motion";

// export default function Home() {
//   const outrasNoticias = [
//     {
//       title: "Atividades culturais e rodas de conversa",
//       text: "O encontro contará com apresentações artísticas e espaços de debate sobre justiça climática e antirracismo.",
//     },
//     {
//       title: "Presença de movimentos sociais",
//       text: "Diversas organizações populares e indígenas participarão, fortalecendo a luta por territórios e vida digna.",
//     },
//     {
//       title: "Ações diretas pelo clima",
//       text: "Serão apresentadas propostas de mobilização coletiva contra políticas ambientais destrutivas.",
//     },
//   ];

//   return (
//     <section className="max-w-5xl mx-auto px-4 py-8">
//       {/* Notícia principal animada */}
//       <motion.article
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//         className="mb-10"
//       >
//         <h1 className="text-3xl font-bold text-primary mb-4">
//           Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios
//         </h1>
//         <p className="text-lg text-gray-700">
//           O Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios reúne
//           ativistas, coletivos, cientistas e comunidades de todo o país em busca
//           de alternativas ao sistema que destrói a vida. O evento será um espaço
//           de articulação política e troca de experiências voltadas à construção
//           de um futuro justo, ecológico e solidário.
//         </p>
//       </motion.article>

//       {/* Outras notícias */}
//       <div className="grid gap-6 md:grid-cols-3">
//         {outrasNoticias.map((n, idx) => (
//           <NewsCard key={idx} title={n.title} text={n.text} delay={idx * 0.2} />
//         ))}
//       </div>
//     </section>
//   );
// }


// import NewsCard from "../components/NewsCard";

// export default function Home() {
//   const outrasNoticias = [
//     {
//       title: "Atividades culturais e rodas de conversa",
//       text: "O encontro contará com apresentações artísticas e espaços de debate sobre justiça climática e antirracismo.",
//     },
//     {
//       title: "Presença de movimentos sociais",
//       text: "Diversas organizações populares e indígenas participarão, fortalecendo a luta por territórios e vida digna.",
//     },
//     {
//       title: "Ações diretas pelo clima",
//       text: "Serão apresentadas propostas de mobilização coletiva contra políticas ambientais destrutivas.",
//     },
//   ];

//   return (
//     <section className="max-w-5xl mx-auto px-4 py-8">
//       {/* Notícia principal */}
//       <article className="mb-10">
//         <h1 className="text-3xl font-bold text-primary mb-4">
//           Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios
//         </h1>
//         <p className="text-lg text-gray-700">
//           O Encontro Anticapitalista pelo Clima e pelo Fim dos Genocídios reúne
//           ativistas, coletivos, cientistas e comunidades de todo o país em busca
//           de alternativas ao sistema que destrói a vida. O evento será um espaço
//           de articulação política e troca de experiências voltadas à construção
//           de um futuro justo, ecológico e solidário.
//         </p>
//       </article>

//       {/* Outras notícias */}
//       <div className="grid gap-6 md:grid-cols-3">
//         {outrasNoticias.map((n, idx) => (
//           <NewsCard key={idx} title={n.title} text={n.text} />
//         ))}
//       </div>
//     </section>
//   );
// }
