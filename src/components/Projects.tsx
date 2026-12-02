import { FolderGit2, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Face Anti-Spoofing Attendance System',
      category: 'Deep Learning',
      period: 'Nov 14 – Dec 11, 2023',
      description: [
        'Achieved 97% accuracy to detect fraudulent face recognition attempts.',
        'Built a real-time system to detect spoofing attacks such as photos, videos or masks.',
        'Integrated into an automated attendance system for more secure and contactless check-ins.'
      ]
    },
    {
      title: 'Online Educational Platform',
      category: 'UI/UX Design',
      period: 'Jun 26 – Jul 27, 2025',
      link: true,
      description: [
        'Designed and developed a responsive online educational platform for Zidio Development.',
        'Incorporated features like hero section, course search, and mentor profile for enhanced user experience.',
        'Created all wireframes and prototypes using Figma tool.'
      ]
    },
    {
      title: 'STORM',
      category: 'NLP Project',
      period: '2024',
      description: [
        'Synthesis of Topic Outlines through Retrieval and Multi-perspective Question Asking.',
        'Generated topic outlines using NLP-based intelligent retrieval and question generation.',
        'Enhanced content structuring and learning effectiveness using Python and NLP libraries.'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-900/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          What I've Built
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex items-start justify-between mb-4">
                <FolderGit2 className="text-purple-400" size={28} />
                {project.link && (
                  <ExternalLink className="text-gray-400 hover:text-purple-400 cursor-pointer" size={20} />
                )}
              </div>
              <div className="mb-2">
                <span className="text-sm text-purple-300 font-semibold">{project.category}</span>
                <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{project.period}</p>
              </div>
              <ul className="space-y-2 mt-4">
                {project.description.map((desc, idx) => (
                  <li key={idx} className="text-gray-300 text-sm flex items-start">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2 mt-1.5"></span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
