import React from "react";
import { Github, Linkedin, Mail, Terminal, Cpu, Server } from "lucide-react";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* HEADER / NAV */}
      <header className="fixed w-full top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-mono font-bold text-xl tracking-tighter">
            RV.
          </div>
          <div className="flex gap-4 text-sm font-medium text-zinc-400">
            <a href="#work" className="hover:text-white transition">
              Work
            </a>
            <a href="#projects" className="hover:text-white transition">
              Builds
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        {/* HERO SECTION */}
        <section className="mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-block px-3 py-1 mb-6 text-xs font-mono font-semibold text-indigo-400 bg-indigo-950/30 rounded-full border border-indigo-900">
            Available for SDE Roles
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Ryan Varghese.
            <span className="block text-zinc-500">
              Building scalable systems.
            </span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed mb-8">
            Software Engineer specializing in Backend Architecture and AI
            Pipelines. [cite_start]Currently optimizing high-throughput hybrid
            AI systems at{" "}
            <span className="text-white font-semibold">Sonata Software</span>
            [cite: 9].
            <br />
            [cite_start]
            <span className="italic text-indigo-400">
              Global AI Hackathon Winner.
            </span>{" "}
            [cite: 24]
          </p>
          <div className="flex gap-4">
            <a
              href="mailto:ryanvarghese12@gmail.com"
              className="bg-white text-black px-6 py-3 rounded font-semibold hover:bg-zinc-200 transition"
            >
              Get in Touch
            </a>
            <a
              href="https://linkedin.com/in/ryan-varghesel"
              className="border border-zinc-700 px-6 py-3 rounded font-semibold hover:border-zinc-500 transition flex items-center gap-2"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="work" className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">
            Experience
          </h2>

          <div className="border-l border-zinc-800 pl-8 space-y-12">
            {/* Sonata */}
            <div className="relative">
              <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-indigo-500 border-4 border-zinc-950"></div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Software Engineer
              </h3>
              <p className="text-indigo-400 font-mono text-sm mb-4">
                Sonata Software | Aug 2025 - Present
              </p>
              <ul className="space-y-3 text-zinc-400">
                [cite_start]
                <li>
                  • Engineered a hybrid AI pipeline using Azure Opinion Mining &
                  GPT-4, reducing token costs by 40%[cite: 13].
                </li>
                [cite_start]
                <li>
                  • Designed high-throughput backend systems with ASP.NET Core
                  and Azure Cosmos DB[cite: 14].
                </li>
                [cite_start]
                <li>
                  • Automated CI/CD via GitHub Actions, cutting deployment time
                  by 40%[cite: 15].
                </li>
              </ul>
            </div>

            {/* UF Intern */}
            <div className="relative">
              <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-zinc-700 border-4 border-zinc-950"></div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Software Engineer Intern
              </h3>
              <p className="text-zinc-500 font-mono text-sm mb-4">
                University of Florida | May 2024 - May 2025
              </p>
              <ul className="space-y-3 text-zinc-400">
                [cite_start]
                <li>
                  • Built an enterprise RAG chatbot utilizing vector retrieval
                  to reduce hallucinations[cite: 20].
                </li>
                [cite_start]
                <li>
                  • Optimized NLP inference pipelines, slashing latency by
                  30%[cite: 21].
                </li>
                [cite_start]
                <li>
                  • Conducted A/B testing on models, driving a 15% increase in
                  user satisfaction[cite: 22].
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS GRID */}
        <section id="projects" className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">
            Selected Builds
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <Terminal className="text-indigo-500" />
                <span className="text-xs font-mono text-zinc-500">
                  Global Winner
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">
                Feynman.AI
              </h3>
              <p className="text-zinc-400 text-sm mb-4">
                [cite_start]Multimodal accessibility pipeline using Whisper and
                GPT-4 to synthesize complex video content into interactive
                notes[cite: 25].
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">Python</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">OpenAI</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <Server className="text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">
                Cloud Microservices
              </h3>
              <p className="text-zinc-400 text-sm mb-4">
                [cite_start]Fault-tolerant architecture on AWS EKS with
                automated Jenkins pipelines and Prometheus monitoring[cite: 28,
                29].
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">AWS</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">K8s</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">Java</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <Cpu className="text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">
                AI Exercise Coach
              </h3>
              <p className="text-zinc-400 text-sm mb-4">
                [cite_start]Real-time exercise form scrutiny using MoveNet pose
                estimation and YOLO, achieving 90% accuracy[cite: 33].
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">OpenCV</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">PyTorch</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS MARQUEE STYLE */}
        <section className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">
            Technical Arsenal
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              ".NET 8",
              "Java",
              "Python",
              "Go",
              "Azure Cosmos DB",
              "AWS EKS",
              "Docker",
              "Kubernetes",
              "RAG Pipelines",
              "GraphQL",
            ].map((skill) => (
              <div
                key={skill}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-sm text-zinc-300"
              >
                {skill}
              </div>
            ))}
          </div>
          [cite_start]
          <p className="mt-4 text-xs text-zinc-600 font-mono">
            Source: Resume Skills Section [cite: 4-7]
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-center">
        [cite_start]
        <p className="text-zinc-600 mb-4">
          Based in San Francisco, CA [cite: 2]
        </p>
        <p className="text-zinc-700 text-sm">
          © 2026 Ryan Varghese. Built with React & Tailwind.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
