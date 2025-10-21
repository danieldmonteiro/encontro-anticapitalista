import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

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

export default function Videos() {
  
  // Função de placeholder para o clique. 
  // O ideal seria usar uma função que chamasse a ferramenta youtube:play aqui.
  const handlePlay = (videoTitle) => {
    console.log(`Tentando reproduzir o vídeo: ${videoTitle}`);
    // Em uma aplicação real, você usaria o youtube:play tool ou um player embarcado
    alert(`Ação de "Assistir Agora" disparada. Vídeo: ${videoTitle}. (Verifique o console para a URL original)`);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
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
            <div className="relative w-full h-48 group cursor-pointer" onClick={() => handlePlay(video.title)}>
              {/* Para obter a miniatura, usamos um formato padrão do YouTube: */}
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
                onClick={() => handlePlay(video.title)}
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
