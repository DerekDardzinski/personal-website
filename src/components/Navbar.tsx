
import { Menu, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    const navLinks = [
        { name: 'About', id: 'about' },
        { name: 'Research', id: 'research' },
        { name: 'Experience', id: 'experience' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <nav className="fixed w-full z-50 top-0 px-4 py-3">
            <div className="navbar bg-white/70 backdrop-blur-md border border-white/20 shadow-sm rounded-2xl max-w-7xl mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <Menu className="h-5 w-5 text-charcoal" />
                        </div>
                        {isOpen && (
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white/90 backdrop-blur-lg rounded-box w-52"
                            >
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a onClick={() => scrollToSection(link.id)} className="text-charcoal font-medium">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <a className="btn btn-ghost text-xl font-bold text-sage">Dr. D. Dardzinski</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    onClick={() => scrollToSection(link.id)}
                                    className="text-charcoal hover:text-sage font-medium tracking-wide transition-colors"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="navbar-end gap-2">
                    <a href="https://github.com/dardzinski" target="_blank" className="btn btn-ghost btn-circle btn-sm">
                        <Github className="h-5 w-5 text-charcoal/80" />
                    </a>
                    <a href="https://linkedin.com/in/derek-dardzinski" target="_blank" className="btn btn-ghost btn-circle btn-sm">
                        <Linkedin className="h-5 w-5 text-charcoal/80" />
                    </a>
                    <a href="mailto:dardzinski.derek@gmail.com" className="btn btn-ghost btn-circle btn-sm">
                        <Mail className="h-5 w-5 text-charcoal/80" />
                    </a>
                </div>
            </div>
        </nav>
    );
};
