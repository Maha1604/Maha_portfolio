import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-6">
      <div className="container mx-auto text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            MAHALAKSHMI VINAYAGA MOORTHY
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 mb-6 animate-fade-in-delay">
            Mobile Application Developer | Software Developer 
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 animate-fade-in-delay-2">
            Turning ideas into impactful digital experiences through clean code, creative problem-solving, and modern technology.
          </p>

          <div className="flex justify-center space-x-6 mb-8 animate-fade-in-delay-3">
            <a href="https://github.com/Maha1604" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-110">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/mahalakshmi-v-697569299/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-110">
              <Linkedin size={28} />
            </a>
            <a href="mailto:mahav1604@gmail.com" className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-110">
              <Mail size={28} />
            </a>
            <a href="tel:+919361485257" className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-110">
              <Phone size={28} />
            </a>
          </div>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 animate-pulse-slow"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
