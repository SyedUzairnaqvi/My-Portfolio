"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="relative min-h-screen text-white bg-gradient-to-b from-black via-blue-950 to-black overflow-hidden">
      {/* BACKGROUND GLOW */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-[150px] opacity-30 rounded-full pointer-events-none" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-500 blur-[120px] opacity-20 rounded-full pointer-events-none" />
      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">

        {/* IMAGE */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.6)]">
            <img
              src="/profile.jpg"
              alt="Uzair"
              className="w-full h-full object-cover object-top scale-125"
            />
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="text-6xl font-bold tracking-widest"
        >
          HI, I'M
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          className="text-5xl font-bold mt-4 text-blue-400"
        >
          UZAIR
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.6 }}
          className="mt-4 text-gray-400"
        >
          AI & NLP Developer
        </motion.p>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto py-20 px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-12 text-center tracking-widest"
        >
          PROJECTS
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">

          {[
            {
              title: "AI Customer Insight Analyzer",
              desc: "NLP-based chatbot with sentiment & urgency detection."
            },
            {
              title: "Netflix Recommendation Engine",
              desc: "Collaborative filtering-based system."
            },
            {
              title: "AI Chatbot",
              desc: "LLM-powered conversational assistant."
            },
            {
              title: "Data Analysis Dashboard",
              desc: "Interactive ML-based dashboard."
            }
          ].map((proj, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 25px rgba(59,130,246,0.5)"
              }}
              className="bg-[#111] p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-xl font-bold">{proj.title}</h3>
              <p className="text-gray-400 mt-2">{proj.desc}</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ABOUT */}
<section className="max-w-5xl mx-auto py-20 px-6 text-center">

  <motion.h2
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    className="text-4xl font-bold mb-8 tracking-widest"
  >
    ABOUT ME
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto"
          >
            I am a Data Science postgraduate student at IIIT Hyderabad with a strong passion for building intelligent systems using Artificial Intelligence and Machine Learning. 
            <br /><br />
            I enjoy working on real-world problems, especially in Natural Language Processing, recommendation systems, and AI-driven applications. My goal is to create impactful solutions that combine technology with practical use cases.
            <br /><br />
            I am continuously learning and exploring advanced AI concepts while developing projects that reflect real industry scenarios.
          </motion.p>

        </section>

      {/* CONTACT */}
<section className="max-w-5xl mx-auto py-20 px-6 text-center">

  <motion.h2
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    className="text-4xl font-bold mb-8 tracking-widest"
  >
    CONTACT
  </motion.h2>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col md:flex-row justify-center items-center gap-6"
  >

    {/* GitHub */}
    <a
      href="https://github.com/SyedUzairnaqvi"
      target="_blank"
      rel="noopener noreferrer"
      className="px-6 py-3 border border-gray-700 rounded-xl hover:border-blue-500 hover:scale-105 transition"
    >
      GitHub
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/syed-uzair-439382244/"
      target="_blank"
      rel="noopener noreferrer"
      className="px-6 py-3 border border-gray-700 rounded-xl hover:border-blue-500 hover:scale-105 transition"
    >
      LinkedIn
    </a>

    {/* Email */}
    <a
      href="mailto:uzairnaqvi100@gmail.com"
      className="px-6 py-3 border border-gray-700 rounded-xl hover:border-blue-500 hover:scale-105 transition"
    >
      Email
    </a>

    {/* Phone */}
    <a
      href="tel:+919908434912"
      className="px-6 py-3 border border-gray-700 rounded-xl hover:border-blue-500 hover:scale-105 transition"
    >
      Call Me
    </a>

  </motion.div>

</section>

      {/* SKILLS */}
      <section className="max-w-4xl mx-auto py-20 text-center px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl font-semibold mb-6"
        >
          SKILLS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300"
        >
          Python, SQL, Machine Learning, NLP, Streamlit,
          Transformers, PyTorch, Pandas, NumPy
        </motion.p>

      </section>

    </div>
  );
}