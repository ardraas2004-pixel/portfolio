
import { motion } from 'motion/react'
import { ArrowUp, Heart, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const links = [
        { label: 'Home', id: 'home' },
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Journey', id: 'journey' },
        { label: 'Certifications', id: 'certifications' },
        { label: 'Contact', id: 'contact' },
    ]

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }

    return (
        <footer className="relative overflow-hidden border-t border-[#49345F] bg-[#100D18] px-5 pt-16 pb-8 text-[#F8F4FC] md:px-8">

            {/* Cosmic glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full bg-[#9B5DE5]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-6xl">

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <h2 className="font-heading text-3xl font-bold tracking-widest">
                            ARDRA<span className="text-[#C8A2FF]">.</span>
                        </h2>

                        <p className="mt-4 max-w-xs text-sm leading-7 text-[#C8BDD6]">
                            Aspiring Full Stack Developer passionate about
                            building interactive and meaningful digital experiences.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <a
                                href="https://www.linkedin.com/in/ardraas2004/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="rounded-xl border border-[#49345F] bg-[#20162E] p-3 text-[#C8A2FF] transition hover:-translate-y-1 hover:border-[#9B5DE5] hover:shadow-[0_0_20px_rgba(155,93,229,0.3)]"
                            >
                                <FaLinkedinIn size={19} />
                            </a>

                            <a
                                href="https://github.com/ardraas2004-pixel"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="rounded-xl border border-[#49345F] bg-[#20162E] p-3 text-[#C8A2FF] transition hover:-translate-y-1 hover:border-[#9B5DE5] hover:shadow-[0_0_20px_rgba(155,93,229,0.3)]"
                            >
                                <FaGithub size={19} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-lg font-semibold">
                            Quick Links
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            {links.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className="text-sm text-[#C8BDD6] transition hover:text-[#C8A2FF] hover:translate-x-1"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Back to top */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold">
                            Keep Exploring
                        </h3>

                        <p className="text-sm leading-7 text-[#C8BDD6]">
                            Every project is a new opportunity to learn,
                            create and grow.
                        </p>

                        <motion.button
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={scrollToTop}
                            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#7137A8] to-[#9B5DE5] px-5 py-3 text-sm font-semibold shadow-[0_0_24px_rgba(155,93,229,0.2)]"
                        >
                            Back to Top
                            <ArrowUp size={17} />
                        </motion.button>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-14 border-t border-[#49345F] pt-7">

                    <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

                        <p className="text-xs text-[#9B90A8]">
                            © {currentYear} Ardra A S. All rights reserved.
                        </p>

                        <p className="flex items-center gap-2 text-xs text-[#C8BDD6]">
                            Made with
                            <Heart size={14} className="fill-[#F15BB5] text-[#F15BB5]" />
                            and React.js
                            <Sparkles size={14} className="text-[#C8A2FF]" />
                        </p>

                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer
