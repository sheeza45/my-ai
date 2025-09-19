"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white font-sans">
      {/* Navbar */}
      <nav className="bg-gray-800 shadow-md fixed w-full top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">Global AI Hub</h1>
          <ul className="flex space-x-6 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Industries</li>
            <li className="hover:text-white cursor-pointer">Future</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 text-center px-6">
        <h2 className="text-5xl font-extrabold text-blue-400">
          Artificial Intelligence Across the Globe
        </h2>
        <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
          AI is not just a technology — it is a revolution. From Silicon Valley
          to Shanghai, from Europe to the Middle East, AI is transforming how
          nations build their economies and societies.
        </p>

        {/* Hero Image */}
        <div className="mt-10 flex justify-center">
          <Image
            src="/ai.jpg"
            alt="AI Global"
            width={700}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>

        <button className="mt-8 px-8 py-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition">
          Explore Global AI
        </button>
      </header>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-yellow-400 text-center">
          What is AI?
        </h3>
        <p className="mt-6 text-lg text-gray-300 leading-relaxed text-center">
          Artificial Intelligence (AI) is the ability of machines to mimic
          human-like intelligence. It plays a key role in{" "}
          <span className="text-blue-400">global healthcare, education,
          transportation, defense, and communication</span>. The AI revolution
          is now a global competition.
        </p>
      </section>

      {/* Industries Section */}
      <section className="bg-gray-800 py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-green-400">
          AI Impact Across Industries
        </h3>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-300">
              Finance & Banking
            </h4>
            <p className="mt-3 text-gray-400">
              AI detects fraud, improves trading, and enhances customer
              experience in global banks like JPMorgan, HSBC, and others.
            </p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-300">
              Healthcare
            </h4>
            <p className="mt-3 text-gray-400">
              AI-powered tools like IBM Watson assist doctors in diagnosing
              diseases, predicting patient outcomes, and personalizing
              treatments.
            </p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-blue-300">
              Transportation
            </h4>
            <p className="mt-3 text-gray-400">
              Tesla, Waymo, and Baidu are leading the self-driving revolution,
              making transportation safer and smarter worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Global Leaders in AI */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center text-purple-400">
          Global Leaders in AI
        </h3>
        <p className="mt-6 text-lg text-gray-300 text-center">
          From tech giants to startups, AI innovation is happening everywhere.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-900 p-4 rounded-lg shadow">
            <h4 className="text-blue-400 font-semibold">USA</h4>
            <p className="text-gray-400">Google, OpenAI, Microsoft</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg shadow">
            <h4 className="text-blue-400 font-semibold">China</h4>
            <p className="text-gray-400">Baidu, Alibaba, Tencent</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg shadow">
            <h4 className="text-blue-400 font-semibold">Europe</h4>
            <p className="text-gray-400">DeepMind (UK), SAP (Germany)</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg shadow">
            <h4 className="text-blue-400 font-semibold">Middle East</h4>
            <p className="text-gray-400">AI universities in UAE, Saudi Arabia</p>
          </div>
        </div>
      </section>

      {/* Future Section */}
      <section className="bg-gray-800 py-20 px-6 text-center">
        <h3 className="text-3xl font-bold text-pink-400">
          The Future of AI Worldwide
        </h3>
        <p className="mt-6 text-lg text-gray-300 max-w-4xl mx-auto">
          The global AI market is projected to reach{" "}
          <span className="text-yellow-400">$1.8 trillion</span> by 2030. AI
          will create millions of new jobs, enhance education, fight climate
          change, and even explore outer space. Countries are now in an AI arms
          race to lead the future.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
        <p>
          © 2025 Global AI Hub | Created by{" "}
          <span className="text-blue-400 font-semibold">Sheeza Fatima</span>
        </p>
      </footer>
    </div>
  );
}
