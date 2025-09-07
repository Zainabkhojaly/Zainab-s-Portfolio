import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Mail, Linkedin, MapPin, Download } from "lucide-react"

export default function Portfolio() {
  // Configuration object for easy editing of personal information
  const personalInfo = {
    name: "Zainab Khojaly",
    title:
      "Junior MERN Stack Developer | Junior React Developer | Junior React Native Developer | Junior Flutter Developer",
    location: "Egypt",
    email: "Zainab.m.khojaly@gmail.com",
    github: "https://github.com/Zainabkhojaly",
    linkedin: "https://www.linkedin.com/in/zainab-khojaly-27672322a",
    profileImage: "/zainab-personal-photo-v2.png",
    cvFile: "/zainab-khogali-cv.pdf", // Update with actual CV file path
  }

  const skills = [
    "React",
    "React Native",
    "Flutter",
    "Node.js",
    "Next.js",
    "MongoDB",
    "Tailwind CSS",
    "Bootstrap",
    "WordPress",
    "Elementor",
    "Web Security",
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
  ]

  const projects = [
    {
      id: 1,
      title: "Flucca Mobile App",
      description:
        "An Uber-like ride-hailing mobile application for boats developed using React Native with Node.js backend and MongoDB database, featuring a modern and user-friendly interface for seamless boat transportation booking.",
      image: "/flucca-app-professional-mockup-v2.png",
      github: "https://github.com/Zainabkhojaly/Flucca-mobile-app",
      technologies: ["React Native", "Node.js", "MongoDB"],
    },
    {
      id: 2,
      title: "Flucca Website",
      description:
        "A comprehensive web platform for boat ride-hailing services similar to Uber but for boats, developed with React frontend, Node.js backend, and MongoDB database for managing bookings and payments.",
      image: "/flucca-website-homepage.png",
      liveDemo: "https://fluccaaswan-production.up.railway.app/",
      technologies: ["React", "Node.js", "MongoDB"],
    },
    {
      id: 3,
      title: "Recipes Application",
      description:
        "An interactive recipe application developed with React using dummyjson API to display a variety of recipes with search and filtering capabilities.",
      image: "/recipes-app-professional-mockup.jpeg",
      github: "https://github.com/Zainabkhojaly/recipes---app",
      technologies: ["React", "API Integration", "CSS"],
    },
    {
      id: 4,
      title: "To-Do Application",
      description:
        "A daily task management application with a simple and effective interface, supporting adding, deleting, and editing tasks with local data storage.",
      image: "/todo-app-professional-mockup.png",
      github: "https://github.com/Zainabkhojaly/To-do--app",
      technologies: ["React", "Local Storage", "CSS"],
    },
    {
      id: 5,
      title: "Portfolio Applications",
      description:
        "A collection of personal projects and experimental applications available on GitHub, including various projects in React and React Native.",
      image: "/portfolio-website-design.png",
      github: "https://github.com/Zainabkhojaly",
      technologies: ["React", "React Native", "Various"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-purple-700/50 transition-all duration-300">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-primary font-[family-name:var(--font-playfair)] hover:text-white transition-colors duration-300">
              Zainab Khojaly
            </h1>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-105 relative group font-medium"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#projects"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-105 relative group font-medium"
              >
                Projects
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#skills"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-105 relative group font-medium"
              >
                Skills
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#contact"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-105 relative group font-medium"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/10"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-float-slow absolute top-20 left-10 w-4 h-4 bg-primary/20 rounded-full"></div>
          <div className="animate-float-medium absolute top-40 right-20 w-6 h-6 bg-secondary/20 rounded-full"></div>
          <div className="animate-float-fast absolute bottom-32 left-1/4 w-3 h-3 bg-primary/30 rounded-full"></div>
          <div className="animate-float-slow absolute bottom-20 right-1/3 w-5 h-5 bg-secondary/25 rounded-full"></div>
        </div>
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <div className="mb-8 animate-fade-in-up">
            <img
              src={personalInfo.profileImage || "/placeholder.svg"}
              alt="Zainab Khojaly"
              className="w-64 h-64 md:w-80 md:h-80 rounded-full mx-auto mb-8 object-cover border-4 border-primary/60 shadow-2xl shadow-primary/30 animate-pulse-glow hover:border-primary transition-all duration-700"
            />
          </div>
          <h1
            className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)] animate-fade-in-up tracking-tight animate-typewriter"
            style={{ animationDelay: "0.2s" }}
          >
            {personalInfo.name}
          </h1>
          <p
            className="text-lg md:text-xl text-gray-300 mb-8 animate-fade-in-up max-w-3xl mx-auto leading-relaxed animate-slide-in-left"
            style={{ animationDelay: "0.4s" }}
          >
            {personalInfo.title}
          </p>
          <div
            className="flex items-center justify-center gap-2 text-gray-400 mb-10 animate-fade-in-up text-lg animate-bounce-in"
            style={{ animationDelay: "0.6s" }}
          >
            <MapPin className="w-5 h-5 animate-pulse" />
            <span>{personalInfo.location}</span>
          </div>
          <div
            className="flex justify-center gap-6 animate-fade-in-up animate-scale-in"
            style={{ animationDelay: "0.8s" }}
          >
            <Button
              variant="outline"
              asChild
              className="hover:scale-110 transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gradient-to-r from-primary to-secondary border-primary text-white hover:from-primary/80 hover:to-secondary/80 px-8 py-3 text-lg animate-pulse-glow animate-shimmer"
            >
              <a href={personalInfo.cvFile} download="Zainab-Khogali-CV.pdf">
                <Download className="w-5 h-5 mr-2 animate-bounce-subtle" />
                Download CV
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              className="hover:scale-110 transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gradient-to-r from-primary to-secondary border-primary text-white hover:from-primary/80 hover:to-secondary/80 px-8 py-3 text-lg animate-pulse-glow animate-shimmer"
            >
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 px-4 bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-[family-name:var(--font-playfair)] animate-fade-in-up text-white">
            About Me
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-[1.02] animate-fade-in-up bg-gray-800/40 border-gray-700/50">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I am Zainab Khojaly, a Junior MERN Stack Developer specializing in React, React Native, and Flutter
                  development. I am a graduate of the Information Technology Institute (ITI), where I completed the
                  Software Development Fundamentals track followed by the Front End and Cross Mobile Platform track.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  My experience includes developing various applications such as the Flucca app similar to Uber, event
                  booking websites, in addition to a specialized website for booking in Nubia with selling cultural
                  products and services. I use the latest technologies and tools to ensure high quality and performance
                  for projects.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Based in Egypt, I believe in the importance of continuous learning and keeping up with the latest
                  developments in the world of technology, and I always strive to provide creative solutions that
                  combine advanced functionality with attractive design.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-[family-name:var(--font-playfair)] animate-fade-in-up text-white animate-glow-text">
            Technical Skills
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm py-2 px-4 hover:scale-110 hover:bg-primary hover:text-white transition-all duration-300 cursor-default animate-fade-in-up bg-gray-800/50 text-gray-300 border-gray-600/50 animate-skill-float animate-glow-border"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 px-4 bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-[family-name:var(--font-playfair)] animate-fade-in-up text-white animate-glow-text">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in-up group bg-gray-800/40 border-gray-700/50 animate-card-entrance"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 animate-image-reveal"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-overlay-slide"></div>
                </div>
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-playfair)] group-hover:text-primary transition-colors duration-300 text-white animate-text-glow">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-gray-400 animate-fade-in-delayed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className="text-xs hover:bg-primary hover:text-white transition-colors duration-300 border-gray-600 text-gray-400 animate-badge-pop"
                        style={{ animationDelay: `${techIndex * 0.1}s` }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.github && (
                      <Button
                        asChild
                        className="flex-1 hover:scale-110 transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 animate-bounce-subtle animate-button-glow"
                      >
                        <a
                          href={project.github.replace("zainabkhogali", "Zainabkhojaly")}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4 mr-2 animate-spin-slow" />
                          GitHub
                        </a>
                      </Button>
                    )}
                    {project.liveDemo && (
                      <Button
                        variant="outline"
                        asChild
                        className="flex-1 hover:scale-110 transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gradient-to-r from-secondary to-primary border-primary text-white hover:from-secondary/80 hover:to-primary/80 animate-pulse-glow"
                      >
                        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                          🚀 Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-[family-name:var(--font-playfair)] animate-fade-in-up text-white">
            Contact
          </h2>
          <div className="max-w-2xl mx-auto">
            <Card className="hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-[1.02] animate-fade-in-up bg-gray-800/40 border-gray-700/50">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <p className="text-lg text-gray-300 mb-6">
                    Welcome! If you have a project you'd like to discuss or want to collaborate with me, don't hesitate
                    to get in touch. I'm excited to hear your new ideas!
                  </p>
                  <Button
                    variant="outline"
                    asChild
                    className="hover:scale-110 transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gradient-to-r from-primary to-secondary border-primary text-white hover:from-primary/80 hover:to-secondary/80 mb-6 animate-pulse-glow"
                  >
                    <a href={personalInfo.cvFile} download="Zainab-Khogali-CV.pdf">
                      <Download className="w-4 h-4 mr-2" />
                      Download My CV
                    </a>
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3 p-4 bg-gray-800/30 rounded-lg hover:bg-primary/20 hover:scale-105 transition-all duration-300 group">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-white hover:text-primary transition-colors duration-300"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex justify-center gap-4 mt-8">
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="hover:scale-125 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gray-800/50 border-gray-600 text-white animate-bounce-subtle"
                  >
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="hover:scale-125 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gray-800/50 border-gray-600 text-white animate-bounce-subtle"
                  >
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="hover:scale-125 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-primary/50 bg-gray-800/50 border-gray-600 text-white animate-bounce-subtle"
                  >
                    <a href={`mailto:${personalInfo.email}`}>
                      <Mail className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-gray-700/50 bg-gray-900/40 backdrop-blur-sm">
        <div className="container mx-auto text-center">
          <p className="text-gray-400 animate-fade-in-up">© 2024 {personalInfo.name}. Built with React & Next.js</p>
        </div>
      </footer>
    </div>
  )
}
