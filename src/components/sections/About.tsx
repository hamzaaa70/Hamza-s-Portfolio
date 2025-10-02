import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import profileImage from '@/assets/hamza.avif';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="glass rounded-2xl p-2 overflow-hidden">
              <motion.img
                src={profileImage}
                alt="Hamza - Data Analyst & WordPress Developer"
                className="w-full rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            </div>
            
            {/* Decorative border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-2xl -z-10 opacity-50 blur-lg group-hover:opacity-100 transition-opacity" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-bold">
              Passionate about <span className="gradient-text">Data & Design</span>
            </h3>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a dedicated <strong className="text-foreground">Data Analyst</strong> and{' '}
              <strong className="text-foreground">WordPress Developer</strong> with expertise in
              transforming complex data into actionable insights and creating beautiful,
              functional websites.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              With proficiency in <strong className="text-primary">Excel</strong>,{' '}
              <strong className="text-accent">Power BI</strong>,{' '}
              <strong className="text-secondary">Python</strong>, and{' '}
              <strong className="text-primary">WordPress/Elementor</strong>, I deliver
              data-driven solutions and stunning web experiences that help businesses grow.
            </p>

            <div className="glass rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="text-foreground">5+ Years Experience</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <p className="text-foreground">50+ Projects Completed</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <p className="text-foreground">100% Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
