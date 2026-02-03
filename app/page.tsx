import React from 'react';
import { Github, Linkedin, Mail, Terminal, Cpu, Server, Smartphone, BookOpen, Database, Globe } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* HEADER / NAV */}
      <header className="fixed w-full top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-mono font-bold text-xl tracking-tighter">RV.</div>
          <div className="flex gap-4 text-sm font-medium text-zinc-400">
            <a href="#work" className="hover:text-white transition">Work</a>
            <a href="#projects" className="hover:text-white transition">Builds</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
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
            <span className="block text-zinc-500">Building scalable systems.</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed mb-8">
            Software Engineer specializing in Backend Architecture and AI Pipelines. 
            Currently optimizing high-throughput hybrid AI systems at <span className="text-white font-semibold">Sonata Software</span>.
            <br />
            <span className="italic text-indigo-400">Global AI Hackathon Winner.</span>
          </p>
          <div className="flex gap-4">
            <a href="mailto:ryanvarghese12@gmail.com" className="bg-white text-black px-6 py-3 rounded font-semibold hover:bg-zinc-200 transition">
              Get in Touch
            </a>
            <a href="https://linkedin.com/in/ryan-varghesel" target="_blank" rel="noopener noreferrer" className="border border-zinc-700 px-6 py-3 rounded font-semibold hover:border-zinc-500 transition flex items-center gap-2">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="work" className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">Experience</h2>
          
          <div className="border-l border-zinc-800 pl-8 space-y-12">
            {/* Sonata */}
            <div className="relative">
              <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-indigo-500 border-4 border-zinc-950"></div>
              <h3 className="text-2xl font-bold text-white mb-1">Software Engineer</h3>
              <p className="text-indigo-400 font-mono text-sm mb-4">Sonata Software | Aug 2025 - Present</p>
              <ul className="space-y-3 text-zinc-400">
                <li>• Engineered a hybrid AI pipeline using Azure Opinion Mining & GPT-4, reducing token costs by 40%.</li>
                <li>• Designed high-throughput backend systems with ASP.NET Core and Azure Cosmos DB.</li>
                <li>• Automated CI/CD via GitHub Actions, cutting deployment time by 40%.</li>
              </ul>
            </div>

            {/* UF Intern */}
            <div className="relative">
              <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-zinc-700 border-4 border-zinc-950"></div>
              <h3 className="text-2xl font-bold text-white mb-1">Software Engineer Intern</h3>
              <p className="text-zinc-500 font-mono text-sm mb-4">University of Florida | May 2024 - May 2025</p>
              <ul className="space-y-3 text-zinc-400">
                <li>• Built an enterprise RAG chatbot utilizing vector retrieval to reduce hallucinations.</li>
                <li>• Optimized NLP inference pipelines, slashing latency by 30%.</li>
                <li>• Conducted A/B testing on models, driving a 15% increase in user satisfaction.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS GRID */}
        <section id="projects" className="mb-24">
          <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">Selected Builds</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Project 1 */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <Terminal className="text-indigo-500" />
                <span className="text-xs font-mono text-zinc-500">Global Winner</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">Feynman.AI</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Multimodal accessibility pipeline using Whisper and GPT-4 to synthesize complex video content into interactive notes.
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
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">Cloud Microservices</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Fault-tolerant architecture on AWS EKS with automated Jenkins pipelines and Prometheus monitoring.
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
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">AI Exercise Coach</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Real-time exercise form scrutiny using MoveNet pose estimation and YOLO, achieving 90% accuracy.
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">OpenCV</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">PyTorch</span>
              </div>
            </div>

            {/* Project 4 - Flashcard Generator */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <BookOpen className="text-zinc-400" />
                <span className="text-xs font-mono text-zinc-500">IEEE Paper</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">Auto Flashcard Gen</h3>
              <p className="text-zinc-400 text-sm mb-4">
                NLP system using T5 & DistilBART LLMs to generate text-accurate study materials from 1500+ words in &lt;1 min.
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">NLP</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">TensorFlow</span>
              </div>
            </div>

            {/* Project 5 - Canteen App */}
            <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition group">
              <div className="flex justify-between items-start mb-4">
                <Smartphone className="text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition">SFIT Canteen App</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Full-stack mobile app digitization that reduced cafeteria queue wait times by 75% via contactless ordering.
              </p>
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className="bg-zinc-800 px-2 py-1 rounded">Flutter</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">Firebase</span>
              </div>
            </div>

          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="mb-24">
           <h2 className="text-sm font-mono text-zinc-500 mb-8 uppercase tracking-widest">Technical Arsenal</h2>
           
           <div className="space-y-8">
             
             {/* Languages */}
             <div>
               <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                 <Terminal size={18} className="text-indigo-500" /> Languages
               </h3>
               <div className="flex flex-wrap gap-2">
                 {['Python', 'C#', 'Java', 'Go', 'C++', 'SQL', 'TypeScript', 'JavaScript'].map((skill) => (
                   <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-sm text-zinc-300 hover:border-zinc-600 transition">
                     {skill}
                   </span>
                 ))}
               </div>
             </div>

             {/* Cloud & Backend */}
             <div>
               <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                 <Globe size={18} className="text-indigo-500" /> Cloud & Backend
               </h3>
               <div className="flex flex-wrap gap-2">
                 {['.NET 8', 'ASP.NET Core', 'Spring Boot', 'Node.js', 'Azure App Services', 'AWS EKS'].map((skill) => (
                   <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-sm text-zinc-300 hover:border-zinc-600 transition">
                     {skill}
                   </span>
                 ))}
               </div>
             </div>

             {/* Databases */}
             <div>
               <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                 <Database size={18} className="text-indigo-500" /> Databases
               </h3>
               <div className="flex flex-wrap gap-2">
                 {['Azure Cosmos DB', 'PostgreSQL', 'MongoDB', 'Redis', 'Pinecone (Vector DB)'].map((skill) => (
                   <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-sm text-zinc-300 hover:border-zinc-600 transition">
                     {skill}
                   </span>
                 ))}
               </div>
             </div>

             {/* DevOps & AI */}
             <div>
               <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                 <Server size={18} className="text-indigo-500" /> DevOps & AI
               </h3>
               <div className="flex flex-wrap gap-2">
                 {['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'OpenAI GPT-4', 'Whisper', 'RAG Pipelines', 'LangChain'].map((skill) => (
                   <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-sm text-zinc-300 hover:border-zinc-600 transition">
                     {skill}
                   </span>
                 ))}
               </div>
             </div>

           </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-center">
        <p className="text-zinc-600 mb-4">Based in San Francisco, CA</p>
        <p className="text-zinc-700 text-sm">© 2026 Ryan Varghese. Built with Next.js & Tailwind.</p>
      </footer>
    </div>
  );
};

export default Portfolio;