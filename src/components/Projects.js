import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Students Cafeteria Management System',
      description: 'A comprehensive web-based system for managing university cafeteria operations, including menu management, order processing, and student meal tracking',
      image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=250&fit=crop',
      technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
      liveLink: '#',
      githubLink: '#',
      category: 'Full Stack'
    },
    {
      id: 2,
      title: 'Fertilizer Distribution Management System',
      description: 'A management system for tracking and distributing fertilizers to farmers, including inventory management and distribution scheduling',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=250&fit=crop',
      technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
      liveLink: '#',
      githubLink: '#',
      category: 'Web Development'
    },
    {
      id: 3,
      title: 'Task Management System',
      description: 'A productivity application for organizing tasks, setting deadlines, tracking progress, and managing team collaboration',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
      technologies: ['JavaScript', 'HTML', 'CSS', 'PHP', 'MySQL'],
      liveLink: '#',
      githubLink: '#',
      category: 'Web Application'
    },
    {
      id: 4,
      title: 'Interactive Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing my projects and skills using React and TailwindCSS',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=250&fit=crop',
      technologies: ['React', 'JavaScript', 'TailwindCSS', 'HTML'],
      liveLink: '#',
      githubLink: '#',
      category: 'Frontend'
    },
    {
      id: 5,
      title: 'University Project Portal',
      description: 'A web portal for students to submit and manage their academic projects and assignments',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop',
      technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
      liveLink: '#',
      githubLink: '#',
      category: 'Academic'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-700 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Here are my main projects including Students Cafeteria Management System, Fertilizer Distribution Management System, and Task Management System
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-xs px-3 py-1 rounded-full font-medium shadow-md">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={project.liveLink}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-2 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-800 transition duration-300 font-medium text-sm shadow-md"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    className="flex-1 border-2 border-gray-300 text-gray-700 text-center py-2 px-4 rounded-lg hover:border-blue-600 hover:text-blue-700 transition duration-300 font-medium text-sm"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/danielkabe"
            className="inline-flex items-center bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-3 rounded-full hover:from-gray-900 hover:to-black transition duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;