import { Award, Calendar } from 'lucide-react';

export default function Certificates() {
  const certificates = [
    {
      title: 'AI | DL | NLP - OpenAI GPT model',
      issuer: 'Infosys',
      date: 'Sep, 2023',
      description: 'Mastered AI, Deep learning, NLP concepts, and implemented OpenAI GPT-based solution.'
    },
    {
      title: 'Microsoft Office 365 Productivity Suite',
      issuer: 'Microsoft',
      date: 'Apr, 2023',
      description: 'Mastered in Word, Excel, PowerPoint beginner level and advanced level.'
    },
    {
      title: 'Python Development Course',
      issuer: 'Besant Technologies',
      date: 'Oct, 2025',
      description: 'Gained expertise in advanced Python, OOPs concept, file handling, and web scraping.'
    }
  ];

  return (
    <section id="certificates" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex items-center mb-4 text-purple-400">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-purple-300 font-semibold mb-2">{cert.issuer}</p>
              <div className="flex items-center text-gray-400 text-sm mb-3">
                <Calendar className="mr-2" size={16} />
                <span>{cert.date}</span>
              </div>
              <p className="text-gray-300 text-sm">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
