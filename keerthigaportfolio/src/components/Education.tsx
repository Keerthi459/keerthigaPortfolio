import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "M.Sc. in Computer Science",
      institution: "Sri Krishna Arts and Science College",
      period: "2024–2026",
      status: "In Progress",
      description: "Pursuing advanced studies in Computer Science with specialization in software development, data analysis, and modern web technologies."
    },
    {
      degree: "B.Sc. in Information Technology",
      institution: "Lady Doak College",
      period: "2020–2024",
      status: "Completed",
      description: "Comprehensive foundation in IT fundamentals, programming languages, database management, and software engineering principles."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "SBK Girls Higher Secondary School",
      period: "2019–2021",
      status: "Completed",
      description: "Science stream with Mathematics and Computer Science subjects."
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "SBK Girls Higher Secondary School",
      period: "2018–2019",
      status: "Completed",
      description: "Foundation education with excellent academic performance."
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            My academic journey in computer science and technology
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="card-glow p-8 group hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <span className={`px-4 py-2 text-sm font-medium rounded-full ${
                    edu.status === 'In Progress' 
                      ? 'bg-primary/20 text-primary border border-primary/30' 
                      : 'bg-green-500/20 text-green-400 border border-green-500/30'
                  }`}>
                    {edu.status}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {edu.degree}
                </h3>
                
                <p className="text-primary font-semibold mb-3 text-lg">
                  {edu.institution}
                </p>
                
                <div className="flex items-center gap-2 text-foreground-muted mb-4">
                  <Calendar className="h-5 w-5" />
                  <span className="font-medium">{edu.period}</span>
                </div>
                
                <p className="text-foreground-muted leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;