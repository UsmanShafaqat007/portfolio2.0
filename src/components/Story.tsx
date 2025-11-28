import { useEffect, useRef, useState } from 'react';
import { Heart, Lightbulb, Rocket } from 'lucide-react';

const Story = () => {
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

  const milestones = [
    {
      icon: <Heart className="text-rose-400" size={24} />,
      title: 'The Spark',
      description: 'It all started with curiosity. A fascination with how things work, how ideas become reality, and how technology can transform lives.',
    },
    {
      icon: <Lightbulb className="text-yellow-400" size={24} />,
      title: 'The Journey',
      description: 'From late-night coding sessions to breakthrough moments, every challenge became a lesson, every project a stepping stone.',
    },
    {
      icon: <Rocket className="text-cyan-400" size={24} />,
      title: 'The Mission',
      description: 'Today, I build experiences that matter. Creating solutions that blend innovation with purpose, always pushing boundaries.',
    },
  ];

  return (
    <section id="story" ref={sectionRef} className="min-h-screen py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500 rounded-full filter blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              My Story
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Every developer has a unique path. Here's how mine began and where it's taking me.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`group transition-all duration-700 delay-${index * 200}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative h-full p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500 group-hover:-translate-y-2">
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {milestone.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-4 mt-8 text-slate-200 group-hover:text-cyan-400 transition-colors">
                    {milestone.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative p-10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-3xl" />
            <div className="relative">
              <h3 className="text-3xl font-bold mb-6 text-slate-200">What Drives Me</h3>
              <p className="text-lg text-slate-300 leading-relaxed mb-4">
                I believe technology should be human-first. Every project I undertake is driven by a desire to solve real problems
                and create meaningful impact. Whether it's building scalable applications or exploring the frontiers of AI,
                I'm passionate about pushing the boundaries of what's possible.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My journey has taught me that the best solutions come from understanding people, embracing challenges,
                and never stopping to learn. I'm not just building for today—I'm creating for tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
