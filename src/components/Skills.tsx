import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML / CSS / Tailwind', level: 95 },
        { name: 'JavaScript', level: 85 },
        { name: 'React', level: 95 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 90 },
        { name: 'REST APIs', level: 95 },
      ],
    },
    {
      category: 'Database',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'Mongoose ODM', level: 85 },
        { name: 'PostgreSQL', level: 80 },
      ],
    },
    {
      category: 'Tools & Others',
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'AWS / Cloud Services', level: 80 },
        { name: 'Docker', level: 75 },

      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30 min-h-screen flex flex-col justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            My technical expertise and proficiency
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.category}
                className="space-y-6 animate-fade-in"
                style={{ animationDelay: `${categoryIndex * 0.1}s` }}
              >
                <h3 className="text-2xl font-bold text-primary mb-6 font-mono">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className="text-muted-foreground font-mono text-sm">{skill.level}%</span>
                      </div>
                      <Progress
                        value={skill.level}
                        className="h-2 bg-muted"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
