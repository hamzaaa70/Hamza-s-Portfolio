import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BarChart3, Code2, Database, FileSpreadsheet, Palette, PieChart } from 'lucide-react';

const skills = [
  {
    name: 'Excel',
    icon: FileSpreadsheet,
    description: 'Advanced formulas, pivot tables, data analysis',
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: 'Power BI',
    icon: BarChart3,
    description: 'Interactive dashboards, DAX, data modeling',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    name: 'Python',
    icon: Code2,
    description: 'Pandas, NumPy, data automation, scripting',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'WordPress',
    icon: Database,
    description: 'Custom themes, plugins, full site development',
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Figma',
    icon: Palette,
    description: 'UI/UX design, prototyping, collaboration',
    color: 'from-red-500 to-rose-500',
  },
  {
    name: 'Canva',
    icon: PieChart,
    description: 'Graphics design, branding, social media',
    color: 'from-indigo-500 to-violet-500',
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
            Proficient in modern tools and technologies for data analysis and web development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="glass rounded-2xl p-8 h-full flex flex-col items-start space-y-4 relative overflow-hidden">
                {/* Icon background glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2 group-hover:gradient-text transition-all">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {skill.description}
                  </p>
                </div>

                {/* Hover border effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
