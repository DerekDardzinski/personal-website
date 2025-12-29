
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section id="about" className="min-h-[90vh] flex flex-col justify-center items-center text-center relative overflow-hidden">
            {/* Background Motifs - Crystal/Geometric Hints */}
            <div className="absolute inset-0 -z-10 pointer-events-none opacity-20">
                <div className="absolute top-20 left-10 w-64 h-64 bg-sage rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                <div className="absolute top-20 right-10 w-64 h-64 bg-tan rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-64 h-64 bg-slate-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>

                {/* Subtle Grid/Lattice Overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEgMWg1OHY1OEgxVjF6IiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMC41IiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl px-4"
            >
                <span className="inline-block py-1 px-3 rounded-full bg-sage/10 text-sage text-sm font-semibold tracking-wide mb-6 border border-sage/20">
                    Applied Scientist & Computational Researcher
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-6 leading-tight">
                    Bridging <span className="text-sage relative">
                        Nature's Structures
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-sage/30" viewBox="0 0 200 9" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7509 2.12604 73.2647 -2.48398 127 1.49995C179.916 5.42318 197.809 7.42069 198.001 7.99995C198.077 8.23078 197.854 8.4414 197.436 8.57724C193.18 9.94056 169.176 9.49996 128.5 7.49996C83.524 5.28859 27.2458 6.47647 3.00025 8.49996" /></svg>
                    </span> with
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-charcoal to-gray-600">
                        Computational Intelligence
                    </span>
                </h1>

                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Ph.D. in Computational Materials Science from CMU. Applied Scientist at Amazon & Microsoft.
                    Specializing in Object Detection, Agentic Workflows, and Generative AI.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#experience" className="btn btn-primary bg-sage hover:bg-sage/90 border-none text-white px-8 rounded-full shadow-lg hover:shadow-xl transition-all normal-case text-lg font-medium">
                        View Experience
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </a>
                    <a href="#contact" className="btn btn-outline border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-white rounded-full px-8 normal-case text-lg font-medium transition-all">
                        Get in Touch
                    </a>
                </div>
            </motion.div>
        </section>
    );
};
