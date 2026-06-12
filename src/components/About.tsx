import { Code2, Database, Server, Boxes } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import profileImage from '@/assets/profile.png';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const skills = [
    { icon: Code2, name: 'Frontend', tech: 'React, Redux, HTML/CSS, Tailwind' },
    { icon: Server, name: 'Backend', tech: 'Node.js, Express.js, REST APIs' },
    { icon: Database, name: 'Database', tech: 'MongoDB, Mongoose, PostgreSQL' },
    { icon: Boxes, name: 'Tools', tech: 'Git, Docker, AWS, Vercel' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const profileVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const skillCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2 className="text-4xl md:text-5xl font-bold mb-4" variants={itemVariants}>
              <span className="text-gradient">About Krishna Kalluraya</span>
            </motion.h2>
            <motion.p className="text-muted-foreground text-lg" variants={itemVariants}>
              Full-stack MERN developer focused on practical, scalable web applications
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div 
              className="space-y-6"
              variants={profileVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <div className="relative w-64 h-64 mx-auto md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-primary/50">
                <motion.img
                  src={profileImage}
                  alt="Krishna Kalluraya, full-stack MERN developer"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                  whileHover={{ opacity: 1 }}
                />
              </div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.p className="text-lg text-muted-foreground leading-relaxed" variants={itemVariants}>
                Krishna Kalluraya is a <span className="text-primary font-semibold">Full-Stack MERN Developer</span> who builds
                responsive web applications with React, Node.js, Express.js, MongoDB, TypeScript, and modern frontend tooling.
              </motion.p>
              <motion.p className="text-lg text-muted-foreground leading-relaxed" variants={itemVariants}>
                His work focuses on turning product ideas into reliable user interfaces, REST APIs, database-backed workflows,
                authentication flows, and deployable web experiences.
              </motion.p>
              <motion.div className="flex flex-wrap gap-3 pt-4" variants={itemVariants}>
                {['JavaScript', 'TypeScript', 'React', 'Node.js', 'MongoDB', 'Express'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    className="px-4 py-2 bg-muted text-foreground rounded-lg font-mono text-sm border border-primary/20 hover:border-primary transition-colors"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "hsl(var(--primary))",
                      color: "hsl(var(--primary-foreground))"
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={skillCardVariants}
                whileHover="hover"
                custom={index}
              >
                <Card className="p-6 bg-card border-border hover:border-primary transition-all duration-300 h-full">
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  >
                    <skill.icon className="w-12 h-12 text-primary mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                  <p className="text-muted-foreground text-sm">{skill.tech}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
