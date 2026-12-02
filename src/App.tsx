import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Hero      />
        <About />
       <Skills />
        <Experience />
        <Projects />
      <Certificates />
      <Contact />
      <Footer />
      <Header/>
    </div>
  );
}

export default App;
