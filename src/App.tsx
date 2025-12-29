import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import bgImage from './assets/background.png';

function App() {
  return (
    <div
      className="min-h-screen text-charcoal font-sans selection:bg-sage selection:text-white bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Navbar />
      <main className="container mx-auto px-4 pt-20">
        <Hero />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
