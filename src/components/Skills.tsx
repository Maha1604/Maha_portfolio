import { Code, Database, Palette, GitBranch, Lightbulb } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: <Code size={28} />,
      title: 'Frontend',
      skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript','Flutter',]
    },
    {
      icon: <Database size={28} />,
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'MySQL', 'SQLite', 'Python','DART','MongoDB', 'RESTful API', 'Postman']
    },
    {
      icon: <Code size={28} />,
      title: 'Libraries/Tools',
      skills: ['Numpy', 'Pandas', 'Matplotlib']
    },
    {
      icon: <Palette size={28} />,
      title: 'UI Tools',
      skills: ['Figma', 'Adobe XD']
    },
    {
      icon: <GitBranch size={28} />,
      title: 'Version Control',
      skills: ['Git', 'GitHub']
    },
    {
      icon: <Lightbulb size={28} />,
      title: 'Soft Skills',
      skills: ['Communication', 'Analytical Thinking', 'Team Collaboration', 'Multitasking']
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-slate-900/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Tech Stack
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4 text-purple-400">
                {category.icon}
                <h3 className="text-xl font-bold ml-3 text-white">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                    {skill}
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
