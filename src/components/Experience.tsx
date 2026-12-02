import {  Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
      {
      role: 'Software Developer',
      company: 'Heartin Tech',
      period: 'Mar 26 – Aug 27, 2025',
      logo: "/logo/heartin.png",
      achievements: [
        'Completed a one-month internship in UI/UX Design, gained awesome experience in competitive analysis, user persona, MoSCow analysis, Mascot analysis, wire framing.',
        'Designed and delivered 6 professional presentations regarding each process of developing an online educational website.',
        'Developed and presented a major project – an online educational platform – with intuitive navigation, responsive layouts, and user-friendly interface design using Figma.'
      ]
    },
    {
      role: 'UI/UX DESIGNING INTERN',
      company: 'Zidio Development',
      period: 'Jun 26 – Jul 27, 2025',
      logo: "/logo/zidio.jpg",
      achievements: [
        'Completed a one-month internship in UI/UX Design, gained awesome experience in competitive analysis, user persona, MoSCow analysis, Mascot analysis, wire framing.',
        'Designed and delivered 6 professional presentations regarding each process of developing an online educational website.',
        'Developed and presented a major project – an online educational platform – with intuitive navigation, responsive layouts, and user-friendly interface design using Figma.'
      ]
    },
    {
      role: 'PYTHON PROGRAMMER',
      company: 'Besant Technologies',
      period: 'Sep 29 – Oct 29, 2025',
      logo: "/logo/besant.jpg",
      achievements: [
        'Completed one-month internship in PYTHON course gained hands-on experience to develop python programs with logical thinking.',
        'Developed and delivered 5 assignments & 1 project regarding logical concepts using python and learned datatypes, arrays, list, set, dictionaries, stack, queue and more that improved technical knowledge.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Industry Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-start mb-2 md:mb-0">
                  <img 
  src={exp.logo} // Path to your image
  alt={`${exp.company} logo`}
  className="w-6 h-6 object-contain mr-3 mt-1 rounded-md"
/>
                  {/* <Briefcase className="text-purple-400 mr-3 mt-1" size={24} /> */}
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-purple-300 text-lg">{exp.company}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-400">
                  <Calendar className="mr-2" size={20} />
                  <span>{exp.period}</span>
                </div>
              </div>
              <ul className="space-y-2 ml-9">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="text-gray-300 flex items-start">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2"></span>
                    <span>{achievement}</span>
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
