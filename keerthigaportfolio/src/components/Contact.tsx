import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon."
      });
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };
  const contactInfo = [{
    icon: Mail,
    label: "Email",
    value: "keerthiga020@gmail.com",
    href: "mailto:keerthiga020@gmail.com"
  }, {
    icon: Phone,
    label: "Phone",
    value: "+91 6379917494",
    href: "tel:+916379917494"
  }, {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://linkedin.com"
  }, {
    icon: Github,
    label: "GitHub",
    value: "View my projects",
    href: "https://github.com"
  }];
  return <section id="contact" className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            I'm always open to discussing new opportunities and interesting projects. 
            Let's connect and explore how we can work together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="card-glow p-8">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Let's Connect</h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => <a key={index} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex items-center gap-4 p-4 rounded-lg bg-background-accent hover:bg-background border border-border hover:border-primary/50 transition-all duration-300 group">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-foreground-muted text-sm">{item.value}</p>
                    </div>
                  </a>)}
              </div>
            </div>

            {/* Location Info */}
            <div className="card-glow p-6 text-center">
              <div className="p-3 bg-primary/10 rounded-lg inline-block mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-bold text-foreground mb-2">Location</h4>
              <p className="text-foreground-muted">Virdhunagar Dt
Tamil Nadu, India</p>
              <p className="text-sm text-foreground-muted mt-1">Open to remote opportunities</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-glow p-8">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input id="name" name="name" type="text" required value={formData.name} onChange={handleInputChange} className="bg-background-accent border-border focus:border-primary" placeholder="Enter your full name" />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="bg-background-accent border-border focus:border-primary" placeholder="Enter your email address" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea id="message" name="message" required value={formData.message} onChange={handleInputChange} className="bg-background-accent border-border focus:border-primary min-h-[120px]" placeholder="Tell me about your project or opportunity..." />
              </div>

              <Button type="submit" disabled={isSubmitting} className="btn-hero w-full">
                {isSubmitting ? "Sending..." : <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </>}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;