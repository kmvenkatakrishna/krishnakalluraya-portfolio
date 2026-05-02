import Hero from '@/components/Hero';
import About from '@/components/About';
import WorkExperience from '@/components/WorkExperience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WorkExperience />
      <Projects />
      <Skills />
      {/* <Blog /> */}
      <Contact />
    </>
  );
};

export default Home;
