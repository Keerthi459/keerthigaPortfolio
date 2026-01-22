import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import webAppImage from '@/assets/project-web-app.jpg';
import mlImage from '@/assets/project-ml.jpg';
import eventManagementImage from '@/assets/project-event-management.jpg';

const Projects = () => {
  const projects = [
    {
      title: "Event Management System",
      description: "A modern web application for event management built with React. Features include event creation, registration, dashboard analytics, and responsive design with CSS styling.",
      image: eventManagementImage,
      technologies: ["React", "JavaScript", "CSS", "HTML", "Responsive Design"],
      liveUrl: "https://github.com/Keerthi459/Event-Management-Web-Application",
      githubUrl: "https://github.com/Keerthi459/Event-Management-Web-Application",
      featured: true
    },
    {
      title: "Web Application for Old Age Home",
      description: "A full-stack PHP & MySQL-based website to manage services and communication for an NGO. Features include service listings, image gallery, admin dashboard, and contact form.",
      image: webAppImage,
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      liveUrl: "https://github.com/Keerthi459/Old-Age-Home-Web-Application",
      githubUrl: "https://github.com/Keerthi459/Old-Age-Home-Web-Application",
      featured: true
    },
    {
      title: "SMS Spam Detection",
      description: "A Python-based ML project using Naive Bayes algorithm and Jupyter Notebook to classify spam messages based on NLP techniques.",
      image: mlImage,
      technologies: ["Python", "Jupyter Notebook", "Naive Bayes", "NLP", "Machine Learning"],
      liveUrl: "https://github.com/Keerthi459/Sms-Spam-Detection-",
      githubUrl: "https://github.com/Keerthi459/Sms-Spam-Detection-",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Recent <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in web development and machine learning
          </p>
        </div>

        <div className="grid-projects">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-glow group hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-full">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-foreground-muted mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="btn-hero flex-1"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="btn-outline"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-foreground-muted mb-6">
            Want to see more of my work?
          </p>
          <Button 
            className="btn-hero"
            onClick={() => window.open('https://github.com/Keerthi459', '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;