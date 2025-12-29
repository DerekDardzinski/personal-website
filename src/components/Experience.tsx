
import { Building2, GraduationCap, Cpu, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

const experiences = [
    {
        id: 1,
        role: 'Applied Scientist',
        company: 'Amazon',
        period: 'Current',
        description: 'Working on Alexa+ within the smart home team. Specializing in agentic workflows and improving smart home systems using Large Language Models (LLMs).',
        icon: <BrainCircuit className="w-6 h-6 text-sage" />,
        skills: ['LLMs', 'Agentic Workflows', 'Smart Home', 'Generative AI'],
        color: 'bg-gradient-to-br from-white/40 to-white/5 border-t border-l border-white/50 shadow-xl'
    },
    {
        id: 2,
        role: 'Applied Scientist II',
        company: 'Microsoft',
        period: 'Jan 2024 - 2025',
        description: 'Led development of screen-based detection transformer (DETR) models for Windows Recall. optimized detection quality vs model size trade-offs for NPU devices.',
        icon: <Cpu className="w-6 h-6 text-sage" />,
        skills: ['Object Detection', 'PyTorch', 'Windows Recall', 'NPU Optimization'],
        color: 'bg-gradient-to-br from-white/40 to-white/5 border-t border-l border-white/50 shadow-xl'
    },
    {
        id: 3,
        role: 'Ph.D. in Materials Science',
        company: 'Carnegie Mellon University',
        period: 'June 2020 - Jan 2024',
        description: 'Computational design of heteroepitaxial interfaces using DFT and ML. Developed OgreInterface Python package for interface crystal structures.',
        icon: <GraduationCap className="w-6 h-6 text-sage" />,
        skills: ['Computational Materials Science', 'DFT', 'Machine Learning', 'Python'],
        color: 'bg-gradient-to-br from-white/40 to-white/5 border-t border-l border-white/50 shadow-xl',
        link: { url: 'https://scholar.google.com/citations?user=HQAnTgMAAAAJ&hl=en&oi=ao', label: 'Google Scholar' }
    },
    {
        id: 4,
        role: 'Data Science Intern',
        company: 'Microsoft',
        period: 'May 2023 - Aug 2023',
        description: 'Developed algorithms to optimize object detection on screenshots with extreme aspect ratios. Trained YOLOX models for text region detection.',
        icon: <Building2 className="w-6 h-6 text-sage" />,
        skills: ['Computer Vision', 'YOLOX', 'Data Science'],
        color: 'bg-gradient-to-br from-white/40 to-white/5 border-t border-l border-white/50 shadow-xl'
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-transparent">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-charcoal mb-4">Experience & Research</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        A timeline of my journey from Computational Materials Science to cutting-edge AI Agent development.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sage/30 to-transparent transform -translate-x-1/2"></div>

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`p-6 rounded-2xl backdrop-blur-2xl transition-all duration-300 ${exp.color} ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                                } md:w-[90%] z-10 box-border group hover:-translate-y-1`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-xl bg-white shadow-sm shrink-0`}>
                                    {exp.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-charcoal">{exp.role}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                        <span className="font-semibold">{exp.company}</span>
                                        <span>•</span>
                                        <span>{exp.period}</span>
                                    </div>
                                    <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                                        {exp.description}
                                    </p>

                                    {/* Google Scholar Link if present */}
                                    {exp.link && (
                                        <a
                                            href={exp.link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm font-medium text-sage hover:text-charcoal mb-3 transition-colors underline decoration-dotted underline-offset-4"
                                        >
                                            {exp.link.label}
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                        </a>
                                    )}

                                    <div className="flex flex-wrap gap-2">
                                        {exp.skills.map(skill => (
                                            <span key={skill} className="px-2 py-1 bg-white/40 border border-tan/20 rounded-md text-xs font-semibold text-charcoal/80">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
