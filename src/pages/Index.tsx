import { Helmet } from 'react-helmet-async';
import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/components/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Hamza - Data Analyst & WordPress Developer Portfolio</title>
        <meta 
          name="description" 
          content="Professional Data Analyst & WordPress Developer specializing in Excel, Power BI, Python, and WordPress/Elementor. Transforming data into insights and creating stunning web experiences." 
        />
        <meta 
          name="keywords" 
          content="Data Analyst, WordPress Developer, Excel Expert, Power BI, Python, Elementor, Web Development, Data Visualization, Business Intelligence" 
        />
        <link rel="canonical" href="https://hamza-portfolio.lovable.app" />
      </Helmet>

      <CustomCursor />
      <Navigation />
      
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default Index;
