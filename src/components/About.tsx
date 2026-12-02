import { GraduationCap, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Who I Am
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center mb-4">
              <Target className="text-purple-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-purple-300">Career Vision</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              MCA graduate with hands-on experience in full-stack web and mobile application development. Completed a Software Developer Internship with practical experience in MERN stack, React.js, Node.js, Express.js, MongoDB, Python, FastAPI, Flutter, and Dart. Developed responsive web applications, RESTful APIs, database-driven systems, and cross-platform mobile applications while gaining experience in debugging, testing, API integration, and team-based software development. Seeking opportunities as a Software Developer, Full Stack Developer, Frontend Developer, or Mobile Application Developer.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center mb-4">
              <GraduationCap className="text-purple-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-purple-300">Academic Jouney</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-semibold text-white">Master of Computer Applications</h4>
                <p className="text-purple-300">C. Abdul Hakeem College of Engineering and Technology</p>
                <p className="text-gray-400">CGPA: 9.5 | Aug 2024 – Jul 2026</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white">Bachelor of Computer Applications</h4>
                <p className="text-purple-300">M.M.E.S. Women's Arts and Science College</p>
                <p className="text-gray-400">CGPA: 8.75 | Sep 2021 – Apr 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
