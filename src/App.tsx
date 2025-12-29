import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-off-white text-charcoal font-sans selection:bg-sage selection:text-white">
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
