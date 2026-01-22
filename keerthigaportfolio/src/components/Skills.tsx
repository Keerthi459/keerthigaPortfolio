import { Code, Database, Monitor, FileText } from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      name: "Python",
      icon: Code,
      description: "Programming, Data Analysis, Machine Learning"
    },
    {
      name: "MySQL",
      icon: Database,
      description: "Database Design, Queries, Data Management"
    },
    {
      name: "Web Development",
      icon: Monitor,
      description: "Frontend & Backend Development, Responsive Design"
    }
  ];

  const additionalSkills = [
    "HTML & CSS", "Jupyter Notebook", "GitHub", "Problem-solving", 
    "Team collaboration", "Web Development", "Machine Learning", "Canva"
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        {/* Skills Categories Layout */}
        <div className="space-y-16">
          
          {/* Core Technologies */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">
              Core <span className="text-gradient">Technologies</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="card-glow p-6 text-center group hover:scale-110 transition-all duration-300">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                      <skill.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-2">{skill.name}</h4>
                  <p className="text-foreground-muted text-sm">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Technologies */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">
              Additional <span className="text-gradient">Technologies</span>
            </h3>
            
            <div className="flex flex-wrap justify-center gap-3">
              {additionalSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-background-secondary border border-border rounded-lg text-foreground-muted hover:text-foreground hover:border-primary/50 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Currently Learning */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">
              Currently <span className="text-gradient">Learning</span>
            </h3>
            
            <div className="flex flex-wrap justify-center gap-4">
              {["ML Models", "AI tools", "React.js"].map((skill, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-primary/10 border border-primary/30 rounded-2xl group hover:bg-primary/20 transition-all duration-300 cursor-default"
                >
                  <span className="text-primary font-semibold text-lg">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;