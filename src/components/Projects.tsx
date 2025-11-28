import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Sparkles, Zap } from 'lucide-react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'major' | 'ai'>('major');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const majorProjects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack marketplace with real-time inventory, payment processing, and analytics dashboard.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
    {
      title: 'Social Media Analytics',
      description: 'SaaS platform providing deep insights and automation for social media management.',
      tech: ['Next.js', 'TypeScript', 'MongoDB', 'Redis'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
    {
      title: 'Project Management Tool',
      description: 'Collaborative workspace with real-time updates, task tracking, and team communication.',
      tech: ['Vue.js', 'Express', 'Socket.io', 'AWS'],
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
  ];

  const aiProjects = [
    {
      title: 'AI Content Generator',
      description: 'Advanced content generation tool using GPT-4 for creating marketing copy and blog posts.',
      tech: ['React', 'OpenAI API', 'Python', 'FastAPI'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
    {
      title: 'Image Recognition System',
      description: 'Computer vision application for object detection and classification in real-time.',
      tech: ['TensorFlow', 'Python', 'React', 'WebRTC'],
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
    {
      title: 'Chatbot Framework',
      description: 'Intelligent conversational AI with natural language understanding and context awareness.',
      tech: ['LangChain', 'Vector DB', 'Node.js', 'React'],
      image: 'https://images.pexels.com/photos/8438982/pexels-photo-8438982.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: '#',
      live: '#',
    },
  ];

  const currentProjects = activeTab === 'major' ? majorProjects : aiProjects;

  return (
    <section id="projects" ref={sectionRef} className="min-h-screen py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
              A showcase of innovative solutions and creative implementations.
            </p>

            <div className="inline-flex items-center gap-2 p-2 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-full">
              <button
                onClick={() => setActiveTab('major')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'major'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                <Zap size={18} />
                Major Projects
              </button>
              <button
                onClick={() => setActiveTab('ai')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'ai'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                <Sparkles size={18} />
                AI Projects
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentProjects.map((project, index) => (
              <div
                key={index}
                className="group relative transition-all duration-700"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <Github size={18} />
                        Code
                      </a>
                      <a
                        href={project.live}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
