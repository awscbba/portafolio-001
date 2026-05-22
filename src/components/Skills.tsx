import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers } from 'lucide-react';
import { skills } from '../data/portfolio';
import type { Skill } from '../types';

type Category = 'all' | Skill['category'];

const categoryLabels: Record<Category, string> = {
  all: 'Todas',
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'Herramientas',
  other: 'Otros',
};

const categoryColors: Record<Skill['category'], string> = {
  frontend: 'from-violet-500 to-fuchsia-500',
  backend: 'from-cyan-500 to-blue-500',
  tools: 'from-amber-500 to-orange-500',
  other: 'from-green-500 to-emerald-500',
};

const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-200 font-medium text-sm">{skill.name}</span>
        <span className="text-gray-400 text-xs font-mono">{skill.level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.05 + 0.2, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category]}`}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories: Category[] = ['all', 'frontend', 'backend', 'tools'];
  const filtered = activeCategory === 'all' ? skills : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-gray-900 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3">
            <Layers size={14} />
            Habilidades
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Mi stack tecnológico
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Tecnologías y herramientas con las que trabajo día a día para construir productos de calidad.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg shadow-violet-500/20'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6"
        >
          {filtered.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-10 border-t border-white/5"
        >
          <p className="text-center text-gray-500 text-sm mb-6 uppercase tracking-widest">
            También trabajo con
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'GraphQL', 'MongoDB', 'Prisma', 'Jest', 'Cypress',
              'Storybook', 'Vercel', 'GitHub Actions', 'Linux', 'Nginx',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm hover:text-white hover:border-white/20 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
