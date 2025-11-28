import { useEffect, useRef, useState } from 'react';
import { Code2, Database, Palette, Workflow } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const skillCategories = [
    {
      icon: <Code2 className="text-cyan-400" size={28} />,
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Redux', 'Vite'],
    },
    {
      icon: <Database className="text-blue-400" size={28} />,
      title: 'Backend',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST APIs'],
    },
    {
      icon: <Workflow className="text-purple-400" size={28} />,
      title: 'DevOps & Tools',
      skills: ['Docker', 'AWS', 'CI/CD', 'Git', 'Kubernetes', 'Nginx', 'Linux'],
    },
    {
      icon: <Palette className="text-rose-400" size={28} />,
      title: 'AI & ML',
      skills: ['TensorFlow', 'OpenAI API', 'LangChain', 'Python ML', 'Vector DBs', 'NLP'],
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="min-h-screen py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Skills & Tech Stack
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              A comprehensive toolkit honed through years of building and learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className={`group transition-all duration-700 delay-${index * 100}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500 group-hover:-translate-y-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-slate-800/50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-4 py-2 bg-slate-800/50 text-slate-300 border border-slate-700/50 rounded-lg text-sm font-medium hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-400 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative p-10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-6 text-slate-200">Continuous Learning</h3>
              <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Technology evolves rapidly, and so do I. Currently exploring Web3, advanced AI architectures,
                and cloud-native development. Always excited to dive into new frameworks, languages, and paradigms
                that push the boundaries of what's possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
