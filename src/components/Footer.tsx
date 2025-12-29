
import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
    return (
        <footer id="contact" className="py-12 border-t border-charcoal/5 bg-white/50 backdrop-blur-sm mt-10">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-charcoal mb-6">Let's Connect</h2>
                <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                    I'm always open to discussing new opportunities, collaborations, or discussing the intersection of Materials Science and AI.
                </p>

                <div className="flex justify-center gap-6 mb-8">
                    <a
                        href="https://github.com/dardzinski"
                        target="_blank"
                        className="p-3 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all text-charcoal hover:text-sage"
                    >
                        <Github className="w-6 h-6" />
                    </a>
                    <a
                        href="https://linkedin.com/in/derek-dardzinski"
                        target="_blank"
                        className="p-3 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all text-charcoal hover:text-blue-600"
                    >
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                        href="mailto:dardzinski.derek@gmail.com"
                        className="p-3 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all text-charcoal hover:text-red-500"
                    >
                        <Mail className="w-6 h-6" />
                    </a>
                </div>

                <p className="text-sm text-gray-400">
                    © {new Date().getFullYear()} Derek Dardzinski. Built with React, Vite & Tailwind.
                </p>
            </div>
        </footer>
    );
};
