import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-slate-900/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Let's Connect
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {/* <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3> */}

            <div className="flex items-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300">
              <Mail className="text-purple-400" size={24} />
              <a href="mailto:mahav1604@gmail.com">mahav1604@gmail.com</a>
            </div>

            <div className="flex items-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300">
              <Phone className="text-purple-400" size={24} />
              <a href="tel:+919361485257">+91 9361485257</a>
            </div>

            <div className="flex items-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300">
              <Linkedin className="text-purple-400" size={24} />
              <a href="https://www.linkedin.com/in/mahalakshmi-v-697569299/" target="_blank" rel="noopener noreferrer">
                linkedin.com/Mahalakshmi-v
              </a>
            </div>

            <div className="flex items-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300">
              <Github className="text-purple-400" size={24} />
              <a href="https://github.com/Maha1604" target="_blank" rel="noopener noreferrer">
                github.com/MahalakshmiV
              </a>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
            <form className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-slate-700/50 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 bg-slate-700/50 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-700/50 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                  placeholder="Your message..."
                ></textarea>
                </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Send size={20} className="mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
