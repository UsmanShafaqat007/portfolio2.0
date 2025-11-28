import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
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

  const experiences = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovation Labs',
      location: 'San Francisco, CA',
      period: '2022 - Present',
      description: 'Leading development of cutting-edge web applications using modern technologies. Architecting scalable solutions and mentoring junior developers.',
      highlights: [
        'Built microservices architecture serving 1M+ users',
        'Reduced load times by 60% through optimization',
        'Led team of 5 developers on flagship product',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Inc',
      location: 'Austin, TX',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client-facing applications. Collaborated with cross-functional teams to deliver high-quality solutions.',
      highlights: [
        'Implemented CI/CD pipeline reducing deployment time by 80%',
        'Developed real-time collaboration features',
        'Integrated third-party APIs and payment systems',
      ],
    },
    {
      role: 'Junior Developer',
      company: 'StartUp Ventures',
      location: 'Remote',
      period: '2019 - 2020',
      description: 'Started my professional journey building MVPs and learning industry best practices. Gained expertise in modern web development frameworks.',
      highlights: [
        'Contributed to 10+ successful product launches',
        'Mastered React, Node.js, and cloud technologies',
        'Built responsive interfaces for mobile and desktop',
      ],
    },
  ];

  return (
    <section id="experience" ref={sectionRef} className="min-h-screen py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Experience
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              A timeline of growth, learning, and impact across diverse projects and teams.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 delay-${index * 200}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-950 shadow-lg shadow-cyan-400/50" />

                  <div className="ml-8 md:ml-20">
                    <div className="group relative p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500 hover:-translate-y-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 text-cyan-400 font-medium mb-2">
                            <Briefcase size={18} />
                            <span>{exp.company}</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 text-sm text-slate-400">
                          <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-300 mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="space-y-3">
                        {exp.highlights.map((highlight, hIndex) => (
                          <div key={hIndex} className="flex items-start gap-3">
                            <div className="mt-1.5 w-1.5 h-1.5 bg-cyan-400 rounded-full flex-shrink-0" />
                            <span className="text-slate-400">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
