import profileImage from '@/assets/profile-image.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block">
              <div className="w-80 h-80 mx-auto lg:mx-0 rounded-3xl overflow-hidden card-glow">
                <img 
                  src={profileImage}
                  alt="Keerthiga - Software Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-glow/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">
                About <span className="text-gradient">Me</span>
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-8"></div>
            </div>

            <p className="text-lg text-foreground-muted leading-relaxed">
              I'm a recent Computer Science graduate with a strong interest in software development 
              and data analysis. As a fresher, I'm passionate about using Python to build efficient 
              solutions and explore data-driven insights.
            </p>

            <p className="text-lg text-foreground-muted leading-relaxed">
              During my academic journey, I worked on projects involving basic machine learning and 
              web development, which strengthened my skills in programming, logic building, and data 
              handling.
            </p>

            <p className="text-lg text-foreground-muted leading-relaxed">
              I'm eager to begin my professional journey in a dynamic and learning-focused environment 
              where I can grow and contribute meaningfully to innovative projects.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="card-glass text-center p-4">
                <div className="text-2xl font-bold text-primary">2+</div>
                <div className="text-foreground-muted">Years of Learning</div>
              </div>
              <div className="card-glass text-center p-4">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-foreground-muted">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;