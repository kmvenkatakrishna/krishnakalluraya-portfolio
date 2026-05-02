import { Briefcase, Calendar } from 'lucide-react';

const WorkExperience = () => {
  const experiences = [
    {
      title: 'Web Developer',
      company: 'GPracta Technology Services Pvt. Ltd',
      period: '2021 - Present',
      duration: '3+ years',
      description: 'Developing and maintaining web applications using modern technologies. Building scalable solutions with React, Node.js, and cloud services. Collaborating with cross-functional teams to deliver high-quality software solutions.',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            My professional journey
          </p>

          <div className="max-w-6xl mx-auto">
            {experiences.map((experience, index) => (
              <div
                key={experience.company}
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Timeline line */}
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/20 md:transform md:-translate-x-1/2"></div>
                
                {/* Card */}
                <div className="md:w-3/4 md:mx-auto bg-card p-8 rounded-xl border border-border hover:border-primary transition-all duration-300 hover-glow shadow-lg hover:shadow-xl relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-4 top-8 w-8 h-8 bg-primary rounded-full border-4 border-background flex items-center justify-center md:left-auto md:-right-16">
                    <Briefcase className="w-4 h-4 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gradient mb-1">{experience.title}</h3>
                      <h4 className="text-lg font-semibold text-primary">{experience.company}</h4>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-foreground font-medium">{experience.period}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-secondary/10 px-3 py-1 rounded-full">
                        <Briefcase className="w-4 h-4 text-secondary" />
                        <span className="text-foreground font-medium">{experience.duration}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-base">{experience.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
