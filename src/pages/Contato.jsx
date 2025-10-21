import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";

// Defina a URL do seu endpoint Formspree
const FORMSPREE_URL = "https://formspree.io/f/xanpzeyw";

// Componente principal
export default function Contato() {
  const { register, handleSubmit, reset } = useForm();
  const [isSending, setIsSending] = useState(false);
  const [messageStatus, setMessageStatus] = useState({ type: '', text: '' });
  
  // Substituímos alert() por uma função de feedback na UI
  const showMessage = (type, text) => {
    setMessageStatus({ type, text });
    setTimeout(() => setMessageStatus({ type: '', text: '' }), 5000); // Limpa após 5 segundos
  };

  const onSubmit = async (data) => {
    setIsSending(true);
    setMessageStatus({ type: '', text: '' }); // Limpa o status anterior

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // O Formspree aceita os dados do formulário como JSON
        body: JSON.stringify(data),
      });

      if (response.ok) {
        showMessage('success', "Sua mensagem foi enviada com sucesso! Entraremos em contato em breve.");
        reset();
      } else {
        // Se a resposta não for OK, tentamos pegar a mensagem de erro do Formspree
        const result = await response.json();
        const errorMessage = result.error || "Houve um erro ao enviar a mensagem. Tente novamente.";
        showMessage('error', errorMessage);
      }
    } catch (error) {
      console.error("Erro de rede ao enviar o formulário:", error);
      showMessage('error', "Não foi possível conectar-se ao servidor. Verifique sua conexão de internet.");
    } finally {
      setIsSending(false);
    }
  };

  const statusClasses = {
    success: "bg-green-100 border-green-500 text-green-700",
    error: "bg-red-100 border-red-500 text-red-700"
  };

  return (
    // O React Hook Form e o Framer Motion requerem que este componente seja executado em um ambiente React.
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <section className="max-w-3xl w-full mx-auto p-4 md:p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          // CLASSE ALTERADA AQUI: de text-gray-800 para text-green-700
          className="text-4xl font-extrabold text-green-700 text-center mb-10"
        >
          Fale Conosco
        </motion.h1>

        {/* Feedback de Status da Mensagem */}
        {messageStatus.text && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`border-l-4 p-4 mb-4 font-medium rounded ${statusClasses[messageStatus.type]}`}
          >
            {messageStatus.text}
          </motion.div>
        )}

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white border border-gray-200 rounded-xl shadow-2xl p-6 md:p-10 flex flex-col gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <input
            {...register("nome", { required: true })}
            placeholder="Seu nome"
            disabled={isSending}
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-100 transition duration-150 shadow-sm disabled:bg-gray-100"
          />
          <input
            {...register("email", { required: true })}
            placeholder="Seu e-mail"
            type="email"
            disabled={isSending}
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-100 transition duration-150 shadow-sm disabled:bg-gray-100"
          />
          <textarea
            {...register("mensagem", { required: true })}
            placeholder="Sua mensagem"
            rows={6}
            disabled={isSending}
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-100 transition duration-150 shadow-sm disabled:bg-gray-100 resize-none"
          ></textarea>

          <button
            type="submit"
            disabled={isSending}
            className={`
              text-white font-bold py-3 px-6 rounded-xl transition duration-300 shadow-md 
              ${isSending 
                ? 'bg-gray-500 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-700 active:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-200'
              }
            `}
          >
            {isSending ? 'Enviando...' : 'Enviar Mensagem'}
          </button>
        </motion.form>
      </section>
    </div>
  );
}


// import { useForm } from "react-hook-form";
// import { motion } from "framer-motion";

// export default function Contato() {
//   const { register, handleSubmit, reset } = useForm();

//   const onSubmit = (data) => {
//     alert(`Mensagem enviada!\n\nNome: ${data.nome}\nE-mail: ${data.email}`);
//     reset();
//   };

//   return (
//     <section className="max-w-3xl mx-auto px-4 py-12">
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-3xl font-bold text-primary text-center mb-8"
//       >
//         Fale Conosco
//       </motion.h1>

//       <motion.form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-green-50 border border-green-200 rounded-xl shadow p-6 flex flex-col gap-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2 }}
//       >
//         <input
//           {...register("nome", { required: true })}
//           placeholder="Seu nome"
//           className="p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
//         />
//         <input
//           {...register("email", { required: true })}
//           placeholder="Seu e-mail"
//           type="email"
//           className="p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
//         />
//         <textarea
//           {...register("mensagem", { required: true })}
//           placeholder="Sua mensagem"
//           rows={5}
//           className="p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
//         ></textarea>

//         <button
//           type="submit"
//           className="bg-primary text-white font-semibold py-3 rounded hover:bg-green-700 transition"
//         >
//           Enviar
//         </button>
//       </motion.form>
//     </section>
//   );
// }
