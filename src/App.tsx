import { useState, useEffect } from 'react'

const Portfolio = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const skills = [
    { name: 'HTML', level: 85 },
    { name: 'CSS', level: 80 },
    { name: 'JavaScript', level: 75 },
    { name: 'React', level: 70 },
    { name: 'Node.js', level: 60 },
    { name: 'Express.js', level: 60 },
    { name: 'MongoDB', level: 55 },
    { name: 'Supabase', level: 60}, 
    { name: 'Git & GitHub', level: 70 },
    { name: 'Figma', level: 65 },
    { name: 'Vite', level: 60 },
    { name: 'Vercel', level: 70 },
  ]

  const projects = [
    {
      name: 'SalonMate',
      description: 'A full-stack salon booking application where customers can browse salons, book appointments, and manage bookings. Barbers can accept/reject bookings and manage their services.',
      tech: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vite'],
      live: 'https://salonbooking-omega.vercel.app',
      github: 'https://github.com/gtharun0402-hash/salonbooking',
      figma: 'https://www.figma.com/design/aPO6UCVw48IzpTv6JRV6Rd/salon?node-id=0-1&t=ny32HvZHtHqkWmqs-1',
    },
    {
      name: 'Meganar Employee Panel',
      description: 'Frontend built during a group internship project at Meganar Technologies. Developed the employee management panel covering attendance, leave requests, salary view, and profile management.',
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      live: 'https://meganar-employee-panel.vercel.app/',
      github: 'https://github.com/gtharun0402-hash/Meganar-Employee-Panel',
      figma: '',
    },
  ]

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-white">Tharun<span className="text-indigo-400">.</span></span>
          <div className="flex gap-8">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center space-y-6 max-w-3xl">
          <div className="w-24 h-24 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center mx-auto text-4xl font-bold text-indigo-400">
            T
          </div>
          <div className="space-y-2">
            <p className="text-indigo-400 text-sm tracking-widest uppercase">Hello, I'm</p>
            <h1 className="text-6xl font-bold text-white">Tharun G</h1>
            <p className="text-2xl text-gray-400">Full Stack Developer & UI/UX Designer</p>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
            I build modern, full-stack web applications with clean UI and real backend integrations.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a href="#projects" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-sm font-medium transition-all">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3 border border-white/20 hover:border-white/50 text-white rounded-full text-sm font-medium transition-all">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">About <span className="text-indigo-400">Me</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>I'm a Full Stack Developer & UI/UX Designer passionate about building clean, functional web applications that solve real-world problems.</p>
              <p>I recently built <span className="text-indigo-400 font-medium">SalonMate</span> — a full-stack salon booking platform with authentication, real-time database, and deployment on Vercel.</p>
              <p>I enjoy turning UI/UX designs into working code, connecting frontends to real backends, and shipping products that work.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Projects', value: '2+' },
                { label: 'Tech Stack', value: '9+' },
                { label: 'Deployed Apps', value: '2' },
                { label: 'GitHub Repos', value: '2+' },
              ].map((stat) => (
                <div key={stat.label} className="border border-white/10 rounded-2xl p-6 text-center">
                  <p className="text-3xl font-bold text-indigo-400">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Tech <span className="text-indigo-400">Stack</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">My <span className="text-indigo-400">Projects</span></h2>
          <div className="space-y-8">
            {projects.map((project) => (
              <div key={project.name} className="border border-white/10 rounded-3xl p-8 hover:border-indigo-400/50 transition-all duration-300 bg-white/[0.02]">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                  <div className="flex gap-3 flex-wrap">
                    {project.figma && (
                      <a href={project.figma} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-4 py-1.5 rounded-full transition-all">
                        Figma
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white border border-white/20 px-4 py-1.5 rounded-full transition-all">
                      GitHub
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-1.5 rounded-full transition-all">
                      Live Demo
                    </a>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">Get In <span className="text-indigo-400">Touch</span></h2>
          <p className="text-gray-400 leading-relaxed">
            I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, feel free to reach out!
          </p>
          <a href="mailto:g.tharun0402@gmail.com" className="inline-block px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-base font-medium transition-all">
            Say Hello 👋
          </a>
          <div className="flex justify-center gap-6 pt-4">
            <a href="https://github.com/gtharun0402-hash" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-sm">
              GitHub →
            </a>
            <a href="mailto:g.tharun0402@gmail.com" className="text-gray-500 hover:text-white transition-colors text-sm">
              Email →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm border-t border-white/5">
        Built by Tharun G — 2026
      </footer>
    </div>
  )
}

export default Portfolio
