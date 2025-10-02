import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Sales Analytics Dashboard',
    description: 'Interactive Power BI dashboard analyzing 5 years of sales data with predictive insights and KPI tracking.',
    category: 'Data Analysis',
    tags: ['Power BI', 'Excel', 'DAX'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured WordPress e-commerce site with custom Elementor designs and WooCommerce integration.',
    category: 'Web Development',
    tags: ['WordPress', 'Elementor', 'WooCommerce'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Python Data Automation',
    description: 'Automated data processing pipeline reducing manual work by 80% using Python, Pandas, and scheduling.',
    category: 'Automation',
    tags: ['Python', 'Pandas', 'Automation'],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Business Intelligence Suite',
    description: 'Comprehensive BI solution combining Excel, Power BI, and Python for real-time business insights.',
    category: 'Data Analysis',
    tags: ['Excel', 'Power BI', 'Python'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Corporate Website',
    description: 'Modern responsive corporate website with custom WordPress theme and advanced SEO optimization.',
    category: 'Web Development',
    tags: ['WordPress', 'PHP', 'SEO'],
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Financial Reports System',
    description: 'Automated financial reporting system generating monthly reports with visualizations and insights.',
    category: 'Data Analysis',
    tags: ['Excel', 'VBA', 'Automation'],
    gradient: 'from-yellow-500 to-amber-500',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden bg-card/30">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
            A showcase of my recent work in data analysis and web development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
                {/* Gradient header */}
                <div className={`h-2 w-full bg-gradient-to-r ${project.gradient} rounded-t-2xl absolute top-0 left-0`} />

                {/* Category badge */}
                <div className="mt-4 mb-4">
                  <span className="inline-block px-3 py-1 bg-muted rounded-full text-xs font-mono text-muted-foreground">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-card/50 rounded text-xs text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-border/50">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 glass border-primary/30 hover:border-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 glass border-accent/30 hover:border-accent transition-colors"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    <a href="https://github.com/hamzaaa70?tab=repositories">Code</a>
                  </Button>
                </div>

                {/* Hover glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 pointer-events-none`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
