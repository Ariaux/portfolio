export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-700 font-sans">
      {/* Hero */}
      <header className="bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Hi, I'm Yilun Li.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-3">
            M.Sc. Information Systems Management @ TU Berlin
          </p>
          <p className="text-slate-400 max-w-xl leading-relaxed">
            I am a master's student in Information Systems Management at
            Technische Universität Berlin, based in Berlin. My work focuses on
            data analysis, backend development, and machine learning projects.
            I am especially interested in AI-driven software systems, web
            services, and digital business applications.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
              Contact Me
            </a>
            <a href="/Yilun_Li_CV_1p.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">
              View CV
            </a>
            <a href="https://github.com/Ariaux" className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/yilun-li-0b4b02361" className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">About Me</h2>
        <p className="leading-relaxed text-gray-600">
          I am a master's student in Information Systems Management at
          Technische Universität Berlin, with experience in backend
          development, data analysis, and machine learning projects. My
          interests lie in AI-driven software systems, web services, and
          data-based business applications.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-slate-50 py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8">Projects</h2>
          <div className="grid gap-6">
            <ProjectCard
              title="Neural Machine Translation"
              tech="Python, PyTorch, NLP, BLEU, Europarl"
              description="Built an English–Spanish neural machine translation pipeline using PyTorch, including preprocessing, tokenization, vocabulary construction, seq2seq training, and BLEU-based evaluation."
            />
            <ProjectCard
              title="B2B/B2C E-Commerce System"
              tech="Java, MySQL, Backend Development"
              description="Developed an e-commerce system covering product, user, order, and transaction management workflows."
            />
            <ProjectCard
              title="GIS Data Processing"
              tech="Python, Data Cleaning, Visualization, GIS Data"
              description="Cleaned and structured geographic datasets and created visualizations for agriculture and forestry planning reports."
            />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-slate-900 mb-8">Skills</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <SkillGroup
            title="Programming"
            items={["Python", "Java", "SQL"]}
          />
          <SkillGroup
            title="Data & ML"
            items={["pandas", "NumPy", "scikit-learn", "PyTorch", "matplotlib"]}
          />
          <SkillGroup
            title="Backend & Databases"
            items={["MySQL", "Schema Design", "Query Optimization"]}
          />
          <SkillGroup
            title="Tools"
            items={["Git", "Docker", "MATLAB", "VS Code", "Jupyter Notebook"]}
          />
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-slate-50 py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8">Experience</h2>
          <div className="space-y-6">
            <ExperienceItem
              title="Software Engineer Intern"
              company="Yanbian Yanda Zhidian Technology Co., Ltd."
            />
            <ExperienceItem
              title="GIS Data Processing Intern"
              company="Jilin Haoyuan Agriculture and Forestry Planning & Design Co."
            />
            <ExperienceItem
              title="Data Analysis Intern"
              company="Shanghai Delan Educational Technology Co., Ltd."
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-slate-900 mb-8">Contact</h2>
        <div className="space-y-3 text-gray-600">
          <p>
            <span className="font-medium text-slate-700">Email:</span>{" "}
            <a href="mailto:yilun.li@campus.tu-berlin.de" className="text-emerald-600 hover:underline">
              yilun.li@campus.tu-berlin.de
            </a>
          </p>
          <p>
            <span className="font-medium text-slate-700">GitHub:</span>{" "}
            <a href="https://github.com/Ariaux" className="text-emerald-600 hover:underline">
              github.com/Ariaux
            </a>
          </p>
          <p>
            <span className="font-medium text-slate-700">LinkedIn:</span>{" "}
            <a href="https://linkedin.com/in/yilun-li-0b4b02361" className="text-emerald-600 hover:underline">
              linkedin.com/in/yilun-li-0b4b02361
            </a>
          </p>
          <p>
            <span className="font-medium text-slate-700">Location:</span>{" "}
            Berlin, Germany
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-gray-400">
        <div className="max-w-3xl mx-auto px-6">
          &copy; {new Date().getFullYear()} Yilun Li. Built with React + Tailwind CSS.
        </div>
      </footer>
    </div>
  )
}

function ProjectCard({ title, tech, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-emerald-600 font-medium mb-3">{tech}</p>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

function SkillGroup({ title, items }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function ExperienceItem({ title, company }) {
  return (
    <div className="border-l-2 border-emerald-400 pl-4">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="text-gray-500 text-sm">{company}</p>
    </div>
  )
}
