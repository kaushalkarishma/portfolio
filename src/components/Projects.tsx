import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'VeriDocX – Secure Document Verification Platform',
      description:
        'Built a microservices-based secure document vault with JWT authentication, versioning, and role-based access control.',
      features: [
        'Document integrity verification using SHA-256 hashing',
        'Detects document tampering',
        'Tracks verification history',
        'Modern React dashboard for uploading and managing documents',
      ],
      techStack: [
        'React',
        'Java',
        'Spring Boot',
        'JWT',
        'MySQL',
        'Docker',
        'Microservices',
        'SHA-256',
        'Git',
      ],
      github: 'https://github.com/kaushalkarishma',
    },
    {
      title: 'AI Email Writer Application',
      description:
        'AI-powered email writing platform that generates emails based on tone and context using Google Gemini AI.',
      features: [
        'Dynamic email generation',
        'Tone customization',
        'Smooth frontend–backend communication',
        'REST API architecture',
      ],
      techStack: [
        'Java',
        'Spring Boot',
        'Spring Web',
        'WebFlux',
        'React.js',
        'Axios',
        'JSON',
        'HTML',
        'CSS',
        'JavaScript',
      ],
      github: 'https://github.com/kaushalkarishma',
    },
    {
      title: 'ShreyaLoansAndFinance – Business Website',
      description:
        'Developed and deployed a production business website for a finance company to improve their online presence and provide customer service information.',
      features: [
        'Responsive design',
        'Business service showcase',
        'Contact information section',
        'Deployed with custom domain',
      ],
      techStack: ['React', 'HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/kaushalkarishma',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-gray-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Some of the projects I've worked on
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white dark:bg-gray-900 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors group"
                      aria-label="View on GitHub"
                    >
                      <Github className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                    </a>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Key Features:
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                      >
                        <span className="text-blue-600 dark:text-blue-400 mt-1.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/kaushalkarishma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
