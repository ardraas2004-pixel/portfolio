
import { useState } from 'react'
import { motion } from 'motion/react'

import {
    Send,
    Mail,
    MapPin,
    Sparkles,
    ArrowUpRight,
} from 'lucide-react'

import {
    FaGithub,
    FaLinkedinIn,
} from 'react-icons/fa6'

// Add your professional email address here later
const CONTACT_EMAIL = 'ardraas2004@gamil.com'

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [notice, setNotice] = useState('')

    // Contact information
    const contactLinks = [
        {
            title: 'Email',
            subtitle: CONTACT_EMAIL || 'Add your email address',
            icon: Mail,
            link: CONTACT_EMAIL
                ? `mailto:${CONTACT_EMAIL}`
                : null,
            accent: '#C8A2FF',
        },
        {
            title: 'LinkedIn',
            subtitle: 'Connect professionally',
            icon: FaLinkedinIn,
            link: 'https://www.linkedin.com/in/ardraas2004/',
            accent: '#9B5DE5',
        },
        {
            title: 'GitHub',
            subtitle: 'Explore my projects',
            icon: FaGithub,
            link: 'https://github.com/ardraas2004-pixel',
            accent: '#F15BB5',
        },
    ]

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }))

        setNotice('')
    }

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault()

        if (!CONTACT_EMAIL) {
            setNotice(
                'Please add your professional email address in Contact.jsx before submitting.'
            )
            return
        }

        const subject = encodeURIComponent(form.subject)

        const body = encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
        )

        const mailtoLink =
            `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`

        window.location.href = mailtoLink

        setNotice(
            'Your default email application should open with your message prepared.'
        )
    }

    return (
        <section
            id="contact"
            className="relative isolate overflow-hidden bg-[#100D18] px-5 py-24 text-[#F8F4FC] md:px-8 lg:py-32"
        >

            {/* Cosmic background effects */}

            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#9B5DE5]/15 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#F15BB5]/10 blur-[120px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-[#2B1748]/30 blur-[100px]" />


            <div className="mx-auto max-w-6xl">

                {/* Section Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >

                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9B5DE5]/30 bg-[#2B1748]/40 px-5 py-2 text-sm text-[#C8A2FF]">
                        <Sparkles size={15} />
                        GET IN TOUCH
                    </span>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                        Let's Create Something{' '}
                        <span className="bg-gradient-to-r from-[#C8A2FF] via-[#9B5DE5] to-[#F15BB5] bg-clip-text text-transparent">
                            Amazing
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#C8BDD6] md:text-lg">
                        Have an opportunity, an idea or just want to connect?
                        I'd love to hear from you.
                    </p>

                </motion.div>


                {/* Main Contact Layout */}

                <div className="grid items-start gap-12 lg:grid-cols-2">

                    {/* LEFT SIDE */}

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >

                        <h3 className="text-2xl font-bold md:text-3xl">
                            Let's Connect!
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-8 text-[#C8BDD6] md:text-base">
                            I am interested in growing as a Full Stack Developer,
                            learning new technologies and exploring opportunities
                            in the software development field.
                        </p>


                        {/* Contact Cards */}

                        <div className="mt-9 space-y-4">

                            {contactLinks.map((item, index) => {
                                const Icon = item.icon

                                const cardContent = (
                                    <>
                                        <div
                                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                                            style={{
                                                color: item.accent,
                                                borderColor: `${item.accent}55`,
                                                backgroundColor: `${item.accent}15`,
                                            }}
                                        >
                                            <Icon size={22} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="font-semibold text-[#F8F4FC]">
                                                {item.title}
                                            </h4>

                                            <p className="mt-1 break-all text-sm text-[#C8BDD6]">
                                                {item.subtitle}
                                            </p>
                                        </div>

                                        <ArrowUpRight
                                            size={19}
                                            className="shrink-0 text-[#C8A2FF] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                        />
                                    </>
                                )

                                return item.link ? (
                                    <a
                                        key={item.title}
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${item.title}`}
                                        className="group flex items-center gap-4 rounded-2xl border border-[#49345F] bg-[#20162E]/75 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#9B5DE5] hover:shadow-[0_10px_35px_rgba(155,93,229,0.15)]"
                                    >
                                        {cardContent}
                                    </a>
                                ) : (
                                    <div
                                        key={item.title}
                                        className="flex items-center gap-4 rounded-2xl border border-[#49345F] bg-[#20162E]/75 p-5 backdrop-blur-xl"
                                    >
                                        {cardContent}
                                    </div>
                                )
                            })}

                        </div>


                        {/* Location */}

                        <div className="mt-8 flex items-center gap-3 text-sm text-[#C8BDD6]">
                            <MapPin size={20} className="text-[#C8A2FF]" />
                            Trivandrum, Kerala, India
                        </div>


                        {/* Floating Envelope */}

                        <div className="mt-12 flex justify-center lg:justify-start">

                            <motion.div
                                animate={{
                                    y: [0, -14, 0],
                                    rotate: [0, 3, 0, -3, 0],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                                className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[#9B5DE5]/40 bg-gradient-to-br from-[#2B1748] to-[#20162E] text-[#C8A2FF] shadow-[0_0_45px_rgba(155,93,229,0.25)]"
                            >
                                <div className="absolute inset-2 rounded-2xl border border-[#C8A2FF]/10" />

                                <Mail size={46} />

                                <Sparkles
                                    size={17}
                                    className="absolute -right-2 -top-2 text-[#F15BB5]"
                                />
                            </motion.div>

                        </div>

                    </motion.div>


                    {/* RIGHT SIDE – CONTACT FORM */}

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="rounded-3xl border border-[#49345F] bg-[#20162E]/80 p-6 shadow-[0_0_50px_rgba(155,93,229,0.10)] backdrop-blur-xl md:p-9"
                    >

                        <h3 className="text-2xl font-bold">
                            Send Me a Message
                        </h3>

                        <p className="mt-2 text-sm text-[#C8BDD6]">
                            I'd love to hear from you.
                        </p>


                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 space-y-5"
                        >

                            {/* Name */}

                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Your Name
                                </label>

                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-xl border border-[#49345F] bg-[#100D18] px-4 py-3 text-sm text-[#F8F4FC] outline-none transition placeholder:text-[#9B90A8] focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#9B5DE5]/20"
                                />
                            </div>


                            {/* Email */}

                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Your Email
                                </label>

                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-xl border border-[#49345F] bg-[#100D18] px-4 py-3 text-sm text-[#F8F4FC] outline-none transition placeholder:text-[#9B90A8] focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#9B5DE5]/20"
                                />
                            </div>


                            {/* Subject */}

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Subject
                                </label>

                                <input
                                    id="contact-subject"
                                    name="subject"
                                    type="text"
                                    value={form.subject}
                                    onChange={handleChange}
                                    placeholder="Message subject"
                                    required
                                    className="w-full rounded-xl border border-[#49345F] bg-[#100D18] px-4 py-3 text-sm text-[#F8F4FC] outline-none transition placeholder:text-[#9B90A8] focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#9B5DE5]/20"
                                />
                            </div>


                            {/* Message */}

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Your Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Write your message..."
                                    required
                                    className="w-full resize-y rounded-xl border border-[#49345F] bg-[#100D18] px-4 py-3 text-sm text-[#F8F4FC] outline-none transition placeholder:text-[#9B90A8] focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#9B5DE5]/20"
                                />
                            </div>


                            {/* Notice */}

                            {notice && (
                                <p
                                    role="status"
                                    aria-live="polite"
                                    className="text-sm leading-6 text-[#C8A2FF]"
                                >
                                    {notice}
                                </p>
                            )}


                            {/* Submit */}

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#7137A8] to-[#9B5DE5] px-6 py-4 font-semibold text-white shadow-[0_0_25px_rgba(155,93,229,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(155,93,229,0.4)] active:scale-[0.98]"
                            >
                                Prepare Message
                                <Send size={18} />
                            </button>


                            <p className="text-center text-xs leading-6 text-[#9B90A8]">
                                Your default email application will open after
                                your professional email address is configured.
                            </p>

                        </form>

                    </motion.div>

                </div>

            </div>

        </section>
    )
}

export default Contact
